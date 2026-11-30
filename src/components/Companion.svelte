<script lang="ts">
  // Der Begleiter auf einem Bildschirm: das Baumlicht und höchstens ein kurzer Satz.
  // Der Satz ist normaler Text (keine aria-live-Region), damit nichts unerwartet vorgelesen wird.
  import TreeLight from './TreeLight.svelte';
  import { nav } from '../lib/nav.svelte';
  import { settings } from '../lib/settings.svelte';
  import { companionFor } from '../lib/companion';
  import { t } from '../lib/content';

  const cue = $derived(companionFor(nav.screen, settings.value.companion === 'on'));
</script>

{#if cue}
  <p class="companion" class:home={cue.mode === 'home'} data-testid="companion">
    <TreeLight />
    <span class="say">{t(cue.text)}</span>
  </p>
{/if}

<style>
  .companion {
    display: flex;
    align-items: center;
    gap: var(--s3);
    margin: 0;
    color: var(--muted);
    font-style: italic;
    animation: detach 1.2s ease-out 0.6s both;
  }
  .say {
    min-width: 0;
  }
  /* Löst sich langsam aus der Baumkrone (oben) und kommt beim Satz an */
  @keyframes detach {
    from {
      opacity: 0;
      transform: translateY(-12px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  /* Kurzer Halt: Das Licht steigt zurück Richtung Baum und wird leiser; der Satz bleibt stehen. */
  .home :global(.light) {
    animation: home 2.4s ease-in-out 1.2s both;
  }
  @keyframes home {
    from {
      transform: none;
      opacity: 1;
    }
    to {
      transform: translateY(-10px);
      opacity: 0.55;
    }
  }
</style>
