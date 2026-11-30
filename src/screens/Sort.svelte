<script lang="ts">
  import Screen from '../components/Screen.svelte';
  import { session } from '../lib/nav.svelte';
  import { startExercise } from '../lib/start-exercise';
  import { EXERCISE_ORDER, NEXT_STEPS } from '../lib/routes';
  import { t } from '../lib/content';
  import { settings } from '../lib/settings.svelte';
  import { talks } from '../lib/companion';

  // Anerkennen, was da ist – dann zwei kleine nächste Schritte zur Auswahl.
  const f = session.feeling ?? 'unknown';
  const steps = NEXT_STEPS[f];
  let showAll = $state(false);
  // Im Gespräch: eigene Antwort rechts, das Licht erkennt an und fragt nach dem nächsten Schritt.
  const talking = talks('sort', settings.value.companion === 'on');
</script>

{#snippet next()}
  <div class="options">
    {#each steps as ex}
      <button class="option" onclick={() => startExercise(ex)}>{t(`choose.ex.${ex}`)}</button>
    {/each}
    {#if !showAll}
      <button class="quiet" onclick={() => (showAll = true)}>{t('sort.all')}</button>
    {/if}
  </div>
  {#if showAll}
    <h2>{t('sort.all.title')}</h2>
    <div class="chips">
      {#each EXERCISE_ORDER.filter((e) => !steps.includes(e)) as ex}
        <button class="chip" onclick={() => startExercise(ex)}>{t(`choose.ex.${ex}`)}</button>
      {/each}
    </div>
  {/if}
{/snippet}

{#if talking}
  <Screen title={t('sort.next')} echo={t(`sort.${f}.label`)} intro={t(`sort.${f}.ack`)}>
    {@render next()}
  </Screen>
{:else}
  <Screen title={t(`sort.${f}.label`)}>
    <p class="ack">{t(`sort.${f}.ack`)}</p>
    <h2>{t('sort.next')}</h2>
    {@render next()}
  </Screen>
{/if}

<style>
  .ack {
    font-size: var(--fs-l);
    line-height: 1.5;
  }
  h2 {
    margin: var(--s2) 0 0;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s2);
  }
</style>
