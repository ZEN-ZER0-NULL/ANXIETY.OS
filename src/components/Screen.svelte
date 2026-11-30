<script lang="ts">
  import type { Snippet } from 'svelte';
  import { onMount } from 'svelte';
  import { nav } from '../lib/nav.svelte';
  import { HIDE_HELP_LINK } from '../lib/routes';
  import { lines, t } from '../lib/content';
  import { settings } from '../lib/settings.svelte';
  import { COMPANION_URGENT, companionFor, talks } from '../lib/companion';
  import TreeLight from './TreeLight.svelte';

  let {
    title,
    lead,
    onback,
    showNav = true,
    hero = false,
    talk = true,
    echo,
    intro,
    hideTitle = false,
    children,
    actions,
  }: {
    title: string;
    lead?: string;
    /** Eigene Zurück-Logik (z. B. vorheriger Schritt einer Übung). */
    onback?: () => void;
    showNav?: boolean;
    /** Platz oben für die Szene (Start, Reise). */
    hero?: boolean;
    /** false: dieser Bildschirm zeigt das Licht selbst (z. B. im Atemkreis) und spricht nicht. */
    talk?: boolean;
    /** Nur im Gespräch: die eigene Antwort von eben, als Sprechblase rechts. */
    echo?: string;
    /** Nur im Gespräch: ein Satz des Lichts vor der Überschrift (z. B. das Anerkennen). */
    intro?: string;
    /** Überschrift nur für Screenreader (z. B. in der Reise, damit die Geschichte nicht unterbrochen wird). */
    hideTitle?: boolean;
    children?: Snippet;
    actions?: Snippet;
  } = $props();

  // Gespräch mit dem Baumlicht (Einstellung „Begleiter“). Aus: klassische Überschrift und Einleitung.
  const enabled = $derived(settings.value.companion === 'on');
  const talking = $derived(talk && talks(nav.screen, enabled));
  const cue = $derived(talking ? companionFor(nav.screen, enabled) : null);
  // Hilfe und Dunkel: nichts darf warten, alles steht sofort da.
  const urgent = $derived(COMPANION_URGENT.has(nav.screen));
  const leadLines = $derived(lead ? lines(lead) : []);
  const introLines = $derived(intro ? lines(intro) : []);

  let heading = $state<HTMLHeadingElement>();
  // Fokus auf die Überschrift, damit Screenreader den neuen Bildschirm ansagen.
  onMount(() => {
    heading?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  });
</script>

<section class="screen" class:talking class:urgent>
  <div class="topnav">
    {#if showNav}
      <button class="quiet" onclick={() => (onback ? onback() : nav.back())}>‹ {t('nav.back')}</button>
    {:else}
      <span></span>
    {/if}
    <div class="right">
      {#if !HIDE_HELP_LINK.has(nav.screen)}
        <button class="quiet help" onclick={() => nav.go('emergency')}>{t('nav.help')}</button>
      {/if}
      {#if showNav}
        <button class="quiet" onclick={() => nav.home()}>{t('nav.exit')}</button>
      {/if}
    </div>
  </div>
  {#if hero}<div class="hero-space"></div>{/if}
  {#if talking}
    <div class="talk" data-testid="companion">
      {#if echo}<p class="echo">{echo}</p>{/if}
      <div class="speaker" class:home={cue?.mode === 'home'}><TreeLight size="3.25rem" /></div>
      {#each introLines as l, k}<p class="bubble" style="--i:{k}">{l}</p>{/each}
      {#if hideTitle}
        <h1 class="sr-only" tabindex="-1" bind:this={heading}>{title}</h1>
      {:else}
        <div class="bubble" style="--i:{introLines.length}"><h1 tabindex="-1" bind:this={heading}>{title}</h1></div>
      {/if}
      {#each leadLines as l, k}<p class="bubble" style="--i:{introLines.length + 1 + k}">{l}</p>{/each}
      {#if cue}
        {#each lines(t(cue.text)) as l, k}
          <p class="bubble say" style="--i:{introLines.length + leadLines.length + 1 + k}">{l}</p>
        {/each}
      {/if}
    </div>
  {:else}
    {#if echo}<p class="muted small">{echo}</p>{/if}
    <h1 class:sr-only={hideTitle} tabindex="-1" bind:this={heading}>{title}</h1>
    {#each leadLines as l}<p class="lead">{l}</p>{/each}
  {/if}
  {#if children}<div class="body">{@render children()}</div>{/if}
  {#if actions}<div class="actions">{@render actions()}</div>{/if}
</section>

<style>
  .screen {
    display: flex;
    flex-direction: column;
    gap: var(--gap);
    min-height: 100%;
  }
  .topnav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 calc(-1 * var(--s2));
  }
  .right {
    display: flex;
    gap: var(--s1);
  }
  .help {
    color: var(--accent);
  }
  h1 {
    outline: none;
  }
  .hero-space {
    height: clamp(150px, 30vh, 280px);
    flex: none;
  }
  .body {
    display: flex;
    flex-direction: column;
    gap: var(--gap);
  }
  .actions {
    display: flex;
    flex-direction: column;
    gap: var(--s3);
    margin-top: auto;
    padding-top: var(--s4);
  }

  /* ---------- Gespräch mit dem Baumlicht ---------- */
  .talk {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--s2);
  }
  .speaker {
    margin: 0 0 var(--s1) var(--s3);
    animation: detach 1.2s ease-out both;
  }
  /* Sprechblasen des Lichts: links, Ecke oben links zum Licht hin */
  .talking :global(.bubble) {
    position: relative;
    max-width: min(100%, 30rem);
    margin: 0;
    padding: var(--s3) var(--s4);
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 4px var(--radius) var(--radius) var(--radius);
    line-height: 1.5;
    animation: say 0.7s ease-out both;
    animation-delay: calc(0.4s + var(--i, 0) * 0.55s);
  }
  .talk h1 {
    font-size: var(--fs-xl);
    line-height: 1.3;
    margin: 0;
  }
  /* Hilfe und Dunkel: keine Verzögerung, keine Einblendung */
  .urgent :global(.bubble),
  .urgent .speaker,
  .urgent :global(.body .option) {
    animation: none;
  }
  /* Die eigene Antwort von eben, rechts wie im Gespräch */
  .echo {
    align-self: flex-end;
    max-width: 88%;
    margin: 0;
    padding: var(--s3) var(--s4);
    background: var(--accent-soft);
    border-radius: var(--radius) var(--radius) 4px var(--radius);
  }
  .bubble.say {
    color: var(--muted);
  }
  /* Antworten: rechts, wie die eigene Seite eines Gesprächs */
  .talking :global(.body .option),
  .talking :global(.actions .primary),
  .talking :global(.actions .secondary) {
    align-self: flex-end;
    width: auto;
    max-width: 88%;
    min-width: 55%;
    border-radius: var(--radius) var(--radius) 4px var(--radius);
  }
  .talking :global(.body .options),
  .talking :global(.actions) {
    align-items: stretch;
  }
  .talking :global(.body .options > .option) {
    animation-delay: calc(1.6s + var(--o, 0) * 0.1s);
  }
  @keyframes say {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  @keyframes detach {
    from {
      opacity: 0;
      transform: translateY(-14px) scale(0.8);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  /* Kurzer Halt: Das Licht steigt zurück Richtung Baum und wird leiser. */
  .speaker.home {
    animation: home 2.4s ease-in-out 2.4s both;
  }
  @keyframes home {
    from {
      transform: none;
      opacity: 1;
    }
    to {
      transform: translateY(-16px);
      opacity: 0.5;
    }
  }
</style>
