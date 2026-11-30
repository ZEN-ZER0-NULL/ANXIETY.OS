<script lang="ts">
  import Screen from '../components/Screen.svelte';
  import { nav } from '../lib/nav.svelte';
  import { lines, t } from '../lib/content';
  import { settings } from '../lib/settings.svelte';
  import AnchorDialog from '../components/AnchorDialog.svelte';

  let worse = $state(false);
</script>

<Screen title={t('quickend.title')}>
  {#each lines(t('quickend.text')) as l, k}<p class="bubble" style="--i:{k + 1}">{l}</p>{/each}
  {#if worse}
    <div class="card warn" role="status">
      {#each lines(t('quickend.worse.text')) as l}<p>{l}</p>{/each}
      <button class="secondary strong" onclick={() => nav.go('emergency')}>{t('nav.help.page')}</button>
    </div>
  {/if}
  {#if !worse && settings.value.companion === 'on'}<AnchorDialog />{/if}
  <p class="muted">{t('quickend.followup')}</p>
  {#snippet actions()}
    <button class="primary" onclick={() => nav.home()}>{t('quickend.again')}</button>
    {#if !worse}
      <button class="quiet" onclick={() => (worse = true)}>{t('quickend.worse')}</button>
    {/if}
  {/snippet}
</Screen>

<style>
  .warn {
    border-color: var(--line-strong);
    display: flex;
    flex-direction: column;
    gap: var(--s3);
  }
</style>
