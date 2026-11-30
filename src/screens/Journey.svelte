<script lang="ts">
  // Die Reise als kleine Geschichte: Das Baumlicht nimmt dich mit über die Insel.
  // Jedes Kapitel: ein paar Sätze, auf Wunsch mehr davon, und eine freiwillige kleine Übung.
  // Die Szene im Hintergrund rückt mit jedem Kapitel näher (stageFor in routes.ts).
  // Nichts wird gespeichert: Was im Buch auf der Brücke steht, ist beim Verlassen weg.
  import { onDestroy } from 'svelte';
  import Screen from '../components/Screen.svelte';
  import { nav, session } from '../lib/nav.svelte';
  import { t, list, lines } from '../lib/content';
  import { JOURNEY_CHAPTERS, JOURNEY_MORE, JOURNEY_PRACTICE, JOURNEY_STATIONS } from '../lib/routes';

  type View = { k: 'story'; more: boolean } | { k: 'practice'; i: number } | { k: 'after' };

  session.journeyStep = 0;
  const step = $derived(session.journeyStep);
  const ch = $derived(JOURNEY_CHAPTERS[step]);
  const last = $derived(step === JOURNEY_STATIONS - 1);
  const practice = $derived(JOURNEY_PRACTICE.has(ch));
  const steps = $derived(practice ? list(`journey.${ch}.steps`) : []);

  let view = $state<View>({ k: 'story', more: false });
  // Das Buch auf der Brücke: nur im Arbeitsspeicher, nie gespeichert.
  let book = $state('');

  const key = $derived(`${step}-${view.k}-${view.k === 'practice' ? view.i : ''}`);
  const echo = $derived(
    view.k === 'practice' && view.i === 0
      ? t(`journey.${ch}.try`)
      : view.k === 'after'
        ? t('journey.practice.done')
        : undefined,
  );

  function chapter(n: number) {
    session.journeyStep = n;
    view = { k: 'story', more: false };
  }
  function next() {
    if (!last) chapter(step + 1);
  }
  function practiceNext() {
    if (view.k !== 'practice') return;
    if (view.i + 1 < steps.length) view = { k: 'practice', i: view.i + 1 };
    else view = { k: 'after' };
  }
  function back() {
    if (view.k === 'practice' && view.i > 0) view = { k: 'practice', i: view.i - 1 };
    else if (view.k === 'practice') view = { k: 'story', more: false };
    else if (view.k === 'after') view = { k: 'practice', i: steps.length - 1 };
    else if (step > 0) chapter(step - 1);
    else nav.back();
  }
  onDestroy(() => {
    if (nav.screen !== 'journey') session.journeyStep = 0;
    book = '';
  });
</script>

{#key key}
  <Screen title={t('journey.title')} hideTitle hero onback={back} {echo}>
    <div class="station" data-chapter={ch}>
      {#if view.k === 'story'}
        {#each lines(t(`journey.${ch}.text`)) as l, k}<p class="line bubble" style="--i:{k + 1}">{l}</p>{/each}
        {#if view.more}
          {#each lines(t(`journey.${ch}.more`)) as l, k}<p class="line bubble more" style="--i:{k + 1}">{l}</p>{/each}
        {/if}
        {#if practice}
          {#each lines(t(`journey.${ch}.offer`)) as l, k}<p class="hint bubble" style="--i:{k + 5}">{l}</p>{/each}
        {/if}
      {:else if view.k === 'practice'}
        {#each lines(steps[view.i]) as l, k}<p class="line bubble" style="--i:{k + 1}">{l}</p>{/each}
        {#if ch === 'bruecke'}
          <label class="field">
            <span class="muted small">{t('journey.bruecke.field')} · {t('input.private')}</span>
            <textarea rows="4" bind:value={book}></textarea>
          </label>
        {/if}
      {:else}
        {#each lines(t(`journey.${ch}.after`)) as l, k}<p class="line bubble" style="--i:{k + 1}">{l}</p>{/each}
      {/if}
    </div>
    <div class="dots" role="img" aria-label={t('a11y.step', { n: step + 1, total: JOURNEY_STATIONS })}>
      {#each JOURNEY_CHAPTERS as _, i}<span class:on={i <= step}></span>{/each}
    </div>
    {#snippet actions()}
      {#if view.k === 'practice'}
        <button class="primary" onclick={practiceNext}>
          {view.i + 1 < steps.length ? t('journey.practice.next') : t('journey.practice.done')}
        </button>
      {:else if last}
        <button class="primary" onclick={() => nav.go('ask')}>{t('journey.end.ask')}</button>
        <button class="secondary" onclick={() => nav.go('quickEnd')}>{t('journey.end.done')}</button>
      {:else}
        <button class="primary" onclick={next}>{t('journey.next')}</button>
        {#if view.k === 'story' && practice}
          <button class="secondary" onclick={() => (view = { k: 'practice', i: 0 })}>{t(`journey.${ch}.try`)}</button>
        {/if}
        {#if view.k === 'story' && !view.more && JOURNEY_MORE.has(ch)}
          <button class="quiet" onclick={() => (view = { k: 'story', more: true })}>{t('journey.more')}</button>
        {/if}
        <button class="quiet" onclick={() => nav.go('ask')}>{t('journey.skip')}</button>
      {/if}
    {/snippet}
  </Screen>
{/key}

<style>
  .station {
    display: flex;
    flex-direction: column;
    gap: var(--s4);
  }
  .line {
    font-size: 1.3rem;
    line-height: 1.55;
    animation: appear 1.4s ease-out both;
  }
  .hint {
    animation: appear 1.4s ease-out 1.2s both;
  }
  @keyframes appear {
    from {
      opacity: 0;
      transform: translateY(8px);
      filter: blur(2px);
    }
    to {
      opacity: 1;
      transform: none;
      filter: none;
    }
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: var(--s2);
  }
  .dots {
    display: flex;
    gap: var(--s2);
  }
  .dots span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--line-strong);
    transition: background-color 1s ease;
  }
  .dots span.on {
    background: var(--accent);
  }
</style>
