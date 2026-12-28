<script lang="ts">
  import type { Snippet } from "svelte";
  interface Props {
    id: string;
    title?: string;
    subtitle?: string;
    children: Snippet;
  }
  let { id, title, subtitle, children }: Props = $props();
</script>

<section class="section" {id}>
  {#if title || subtitle}
    <div class="section__head">
      {#if title}
        <h3 class="section__title">{title}</h3>
      {/if}
      {#if subtitle}
        <h4 class="section__subtitle">{subtitle}</h4>
      {/if}
    </div>
  {/if}
  {@render children()}
</section>

<style lang="scss">
  .section {
    @include section;
    &__title {
      @include section-title;
    }
    &__subtitle {
      @include section-subtitle;
      border-top: 1px solid $color-brand-dark;
      border-bottom: 1px solid $color-brand-dark;
      padding: 8px 0;
    }
  }
</style>
