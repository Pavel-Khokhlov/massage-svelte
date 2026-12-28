<script lang="ts">
  import { getDict, type Lang } from "#lib/i18n/common.ts";

  interface Props {
    /** Массив ссылок */
    lang?: Lang;
    /** Цвет текста ссылок */
    color?: string;
    /** Цвет hover-подчёркивания */
    accentColor?: string;
  }

  let { lang, color = "#444", accentColor = "#6366f1" }: Props = $props();

  let current = $derived(getDict(lang));
  let activeLinks = $derived(current.links);

</script>

<nav class="nav-desktop" style:--accent={accentColor}>
  {#each activeLinks as link}
    <a href={link.href} class="nav-link" style:color>
      {link.label}
    </a>
  {/each}
</nav>

<style lang="scss">
  .nav {
    &-desktop {
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    &-link {
      @include text-lg;
      position: relative;
      display: inline-block;
      padding: 0.5rem 0;
      color: var(--text);
      text-decoration: none;
      transition: color 0.2s ease;

      &::after {
        content: "";
        position: absolute;
        inset-inline: 0;
        bottom: 0;
        height: 2px;
        border-radius: 1px;
        background: $color-brand-dark;
        transform: scaleX(0);
        transform-origin: left center;
        transition: transform 0.5s ease;
      }

      &:hover {
        color: #111;

        &::after {
          transition: transform 0.5s ease;
          transform: scaleX(1);
        }
      }

      &:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 4px;
        border-radius: 2px;
      }
    }
  }

  @media (max-width: $is-pad) {
    .nav-desktop {
      display: none;
    }
  }
</style>
