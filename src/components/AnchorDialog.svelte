<script lang="ts">
  // Innerer Anker im kurzen Halt, als kleines Gespräch mit dem Baumlicht.
  // Der Anker hängt an einer eigenen Handlung (länger ausatmen), nicht am Licht als Beschützer.
  // Freiwillig, jederzeit abbrechbar, nichts wird gespeichert.
  import { lines, list, t } from '../lib/content';

  const steps = list('companion.anchor.steps');
  /** -2 Angebot · -1 abgelehnt · 0..n-1 Schritt · n Übergabe */
  let at = $state(-2);
  /** Bisheriger Verlauf: Sätze des Lichts und eigene Antworten, in Reihenfolge. */
  let log = $state<{ who: 'light' | 'me'; text: string }[]>([{ who: 'light', text: t('companion.anchor.offer') }]);

  function answer(text: string, next: number) {
    log.push({ who: 'me', text });
    at = next;
    if (next === -1) log.push({ who: 'light', text: t('companion.anchor.later') });
    else if (next < steps.length) log.push({ who: 'light', text: steps[next] });
    else log.push({ who: 'light', text: t('companion.anchor.handover') });
  }
</script>

<div class="anchor" role="log" aria-live="polite" data-testid="anchor">
  {#each log as m}
    {#if m.who === 'light'}
      {#each lines(m.text) as l}<p class="bubble">{l}</p>{/each}
    {:else}
      <p class="me">{m.text}</p>
    {/if}
  {/each}
  {#if at === -2}
    <div class="replies">
      <button class="option" onclick={() => answer(t('companion.anchor.yes'), 0)}>{t('companion.anchor.yes')}</button>
      <button class="option" onclick={() => answer(t('companion.anchor.no'), -1)}>{t('companion.anchor.no')}</button>
    </div>
  {:else if at >= 0 && at < steps.length}
    {@const last = at === steps.length - 1}
    <div class="replies">
      <button class="option" onclick={() => answer(t(last ? 'companion.anchor.did' : 'companion.anchor.next'), at + 1)}
        >{t(last ? 'companion.anchor.did' : 'companion.anchor.next')}</button
      >
    </div>
  {/if}
</div>

<style>
  .anchor {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--s2);
  }
  .anchor .bubble {
    --i: 0;
  }
  .me {
    align-self: flex-end;
    max-width: 88%;
    margin: 0;
    padding: var(--s3) var(--s4);
    background: var(--accent-soft);
    border-radius: var(--radius) var(--radius) 4px var(--radius);
  }
  .replies {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    gap: var(--s2);
  }
  .replies .option {
    align-self: flex-end;
    min-width: 55%;
    max-width: 88%;
    border-radius: var(--radius) var(--radius) 4px var(--radius);
  }
</style>
