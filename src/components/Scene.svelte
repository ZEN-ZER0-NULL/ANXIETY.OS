<script lang="ts">
  // Ein ruhiger Ort: gemaltes Szenenbild (Google Flow), ein Bild pro Station möglich
  // (src/lib/scene-images.ts). Solange nur stage0 existiert, gilt es für alle Stationen.
  // Nur Dekoration (aria-hidden). Alle Bewegungen langsam, weich, ohne Blinken;
  // bei reduzierter Bewegung steht die Szene still (globale Regel in app.css).
  import type { Stage } from '../lib/routes';
  import { ASPECT, distinctImages, imageFor } from '../lib/scene-images';

  let { stage = 0, hero = false }: { stage?: Stage; hero?: boolean } = $props();

  const images = distinctImages();
  const current = $derived(imageFor(stage));

  // Feste Pseudo-Zufallswerte: kleine Lichter, die vom Baum aufsteigen.
  function rand(seed: number) {
    const x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  }
  const motes = Array.from({ length: 10 }, (_, i) => ({
    x: 56 + rand(i + 501) * 8,
    y: 28 + rand(i + 601) * 4,
    r: 1.2 + rand(i + 901) * 1.6,
    d: 14 + rand(i + 701) * 10,
    delay: -rand(i + 801) * 24,
  }));
</script>

<div class="scene" class:hero data-stage={stage} aria-hidden="true">
  <div class="world" style="--aspect:{ASPECT}">
    <div class="float">
      {#each images as src}
        <img {src} alt="" class:on={src === current} decoding="async" />
      {/each}
      <div class="glow"></div>
      {#each motes as m}
        <span
          class="mote"
          style="left:{m.x}%;top:{m.y}%;width:{m.r * 2}px;height:{m.r * 2}px;animation-duration:{m.d}s;animation-delay:{m.delay}s"
        ></span>
      {/each}
    </div>
  </div>
</div>

<style>
  .scene {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
    opacity: 0.2;
    transition: opacity 1.6s ease;
    -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 45%, transparent 85%);
    mask-image: linear-gradient(to bottom, #000 0%, #000 45%, transparent 85%);
  }
  .scene.hero {
    opacity: 1;
    -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 40%, transparent 62%);
    mask-image: linear-gradient(to bottom, #000 0%, #000 40%, transparent 62%);
  }

  /* Bildfläche im Seitenverhältnis des Bildes, deckt den Bildschirm (wie object-fit: cover,
     oben ausgerichtet). So bleiben Glühen und Lichter auf dem Baum, egal wie breit das Gerät ist. */
  .world {
    position: absolute;
    left: 50%;
    top: 0;
    width: max(100vw, 100vh * var(--aspect));
    aspect-ratio: var(--aspect);
    transform-origin: 60% 30%;
    transition: transform 2.6s cubic-bezier(0.33, 0, 0.2, 1);
    transform: translateX(-50%) scale(1);
  }
  /* Der Ort rückt Station für Station näher – langsam, ohne Ruck */
  [data-stage='1'] .world {
    transform: translateX(-50%) scale(1.08);
  }
  [data-stage='2'] .world {
    transform: translateX(-50%) scale(1.16);
  }
  [data-stage='3'] .world,
  [data-stage='4'] .world {
    transform: translateX(-50%) scale(1.2);
  }

  .float {
    position: absolute;
    inset: 0;
    animation: bob 16s ease-in-out infinite alternate;
  }
  @keyframes bob {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(-12px);
    }
  }

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 2.4s ease;
  }
  img.on {
    opacity: 1;
  }

  /* Das Licht im Kristallbaum atmet; je näher, desto wärmer */
  .glow {
    position: absolute;
    left: 60%;
    top: 31%;
    width: 46%;
    aspect-ratio: 1;
    translate: -50% -50%;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(203, 166, 247, 0.45) 0%, rgba(180, 190, 254, 0.14) 45%, transparent 70%);
    mix-blend-mode: screen;
    opacity: calc(var(--peak, 0.45) * 0.75);
    transition: opacity 2.4s ease;
    animation: breathe 10s ease-in-out infinite;
  }
  [data-stage='2'] .glow {
    --peak: 0.6;
  }
  [data-stage='3'] .glow {
    --peak: 0.8;
  }
  [data-stage='4'] .glow {
    --peak: 1;
  }
  @keyframes breathe {
    0%,
    100% {
      opacity: calc(var(--peak, 0.45) * 0.5);
    }
    50% {
      opacity: var(--peak, 0.45);
    }
  }

  .mote {
    position: absolute;
    border-radius: 50%;
    background: #f5c2e7;
    box-shadow: 0 0 6px 1px rgba(245, 194, 231, 0.5);
    opacity: 0;
    animation: rise linear infinite;
  }
  @keyframes rise {
    0% {
      transform: translateY(0);
      opacity: 0;
    }
    20% {
      opacity: 0.7;
    }
    80% {
      opacity: 0.4;
    }
    100% {
      transform: translateY(-90px);
      opacity: 0;
    }
  }
</style>
