<script lang="ts">
  import Logo from "./Logo.svelte";
  import NavDesktop from "./NavDesktop.svelte";
  import { type Lang } from "#lib/i18n/common.ts";
  import Contacts from "./Contacts.svelte";

  interface Props {
    /** Текущий язык */
    lang: Lang;
  }

  let { lang }: Props = $props();
</script>

<header class="header">
  <div class="header__container">
    <Logo size={146} />

    <NavDesktop {lang} />

    <Contacts {lang} section="header" />
  </div>
</header>

<style lang="scss">
  .header {
    background: $color-brand-light;

    &__container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0;
      height: max-content;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      @media (min-width: $is-mobile) {
        gap: 1rem;
        height: $header-mobile;
      }
    }
  }
</style>
