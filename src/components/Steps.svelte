<script lang="ts">
  // Zeigt eine Liste von Anweisungen – genau eine pro Bildschirm.
  import Screen from './Screen.svelte';
  import { lines, t } from '../lib/content';

  let {
    title,
    steps,
    badge,
    echo,
    onfinish,
    onexitstart,
  }: {
    title: string;
    steps: string[];
    badge?: string;
    /** Die eigene Wahl von eben (z. B. „Ich zähle rückwärts“), im Gespräch als Antwort rechts. */
    echo?: string;
    onfinish: () => void;
    /** Zurück auf dem ersten Schritt. */
    onexitstart: () => void;
  } = $props();

  let i = $state(0);
  const last = $derived(i === steps.length - 1);
</script>

{#key i}
  <Screen {title} echo={i === 0 ? echo : undefined} onback={() => (i > 0 ? i-- : onexitstart())}>
    {#if badge && i === 0}<p class="badge">{badge}</p>{/if}
    <div class="progress" role="img" aria-label={t('a11y.step', { n: i + 1, total: steps.length })}>
      {#each steps as _, k}<span class:on={k <= i}></span>{/each}
    </div>
    {#each lines(steps[i]) as l, k}<p class="instruction bubble" style="--i:{k + 1}">{l}</p>{/each}
    {#snippet actions()}
      <button class="primary" onclick={() => (last ? onfinish() : i++)}>
        {last ? t('nav.done') : t('nav.next')}
      </button>
    {/snippet}
  </Screen>
{/key}

<style>
  .instruction {
    font-size: var(--fs-xl);
    line-height: 1.4;
    margin: var(--s4) 0;
  }
  .progress {
    display: flex;
    gap: 6px;
    margin: 0;
  }
  .progress span {
    flex: 1;
    height: 4px;
    border-radius: 2px;
    background: var(--line);
  }
  .progress span.on {
    background: var(--accent);
  }
</style>
