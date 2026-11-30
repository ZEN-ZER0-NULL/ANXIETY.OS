<script lang="ts">
  // Das Baumlicht selbst: ein Kristallsplitter mit weichem Lichthof. Kein Gesicht, keine Augen.
  // Rein dekorativ (aria-hidden); Bewegung nur über transform/opacity, nie schneller als 1 s.
  // Bei reduzierter Bewegung steht es still (globale Regel in app.css).
  let { size = '1.75em', breathe = false }: { size?: string; breathe?: boolean } = $props();
</script>

<span class="light" class:breathe style:--size={size} aria-hidden="true">
  <span class="halo"></span>
  <svg viewBox="0 0 40 40" focusable="false">
    <polygon points="20,4 30,14 26,32 20,37 14,32 10,14" fill="var(--accent)" />
    <polygon points="20,4 30,14 20,20" fill="#f5e0dc" opacity="0.55" />
    <polygon points="20,20 26,32 20,37" fill="#89b4fa" opacity="0.55" />
  </svg>
</span>

<style>
  .light {
    position: relative;
    display: inline-block;
    flex: none;
    width: var(--size);
    height: var(--size);
    pointer-events: none;
  }
  .halo {
    position: absolute;
    inset: -45%;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(203, 166, 247, 0.5) 0%, rgba(137, 180, 250, 0.16) 45%, transparent 70%);
    animation: rest 8s ease-in-out infinite;
  }
  svg {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 0 4px rgba(203, 166, 247, 0.7));
  }
  @keyframes rest {
    0%,
    100% {
      opacity: 0.7;
      transform: scale(0.92);
    }
    50% {
      opacity: 1;
      transform: scale(1.05);
    }
  }
  /* In der Atemhilfe folgt der Lichthof nicht dem 8-s-Ruhetakt; der Kreis gibt den Takt vor. */
  .breathe .halo {
    animation: none;
    opacity: 0.9;
  }
</style>
