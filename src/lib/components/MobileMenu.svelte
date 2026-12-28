<script lang="ts">
  import type { Lang } from "#lib/i18n/common.ts";
  import Logo from "./Logo.svelte";
  import NavMobile from "./NavMobile.svelte";
  import CloseIcon from "#lib/assets/icons/close.svg?raw";
  import Delimiter from "./Delimiter.svelte";

  interface Props {
    lang: Lang;
    open?: boolean;
    links?: { href: string; label: string }[];
    onNavigate?: () => void;
    onClick?: () => void;
  }

  let { lang, open = false, onNavigate, onClick }: Props = $props();
</script>

<div class={["mobile-menu", { open }]}>
  <div class="mobile-menu__top">
    <Logo type="black" size={150} />
    <button type="button" class="mobile-menu__close" onclick={onClick}>
      <span class={`mobile-menu__close-icon`}>{@html CloseIcon}</span>
    </button>
  </div>
  <Delimiter color="var(--color-brand-light)" />
  <NavMobile {lang} {onNavigate} />
</div>

<style lang="scss">
  .mobile-menu {
    @include filter-blur(4);
    display: none;
    flex-direction: column;
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100lvh;
    overflow: hidden;
    transition: max-height 0.35s ease;
    background: $color-brand-dark;
    z-index: 10001;
    &.open {
      display: flex;
    }
    &__top {
      display: flex;
      justify-content: space-between;
      width: 100%;
      padding: 20px 20px 20px;
      box-sizing: border-box;
    }
    &__close {
      border: none;
      padding: 0 0 40px 40px;
      background: transparent;
      color: $color-brand-light;
      height: min-content;
      &-icon {
        display: block;
        width: 30px;
        height: 30px;
        color: $color-brand-light;
      }
    }
  }
</style>
