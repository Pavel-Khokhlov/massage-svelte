<script lang="ts">
  import { getDict, type Lang } from "#lib/i18n/common.ts";
  import Contacts from "./Contacts.svelte";

  interface Props {
    lang: Lang;
    color?: string;
    accentColor?: string;
    /** Колбэк при клике (закрыть меню) */
    onNavigate?: () => void;
    /** Показать CTA-кнопку */
    cta?: { href: string; label: string } | null;
  }

  let {
    lang,
    accentColor = "#6366f1",
    onNavigate,
    cta = { href: "/contact", label: "Связаться" },
  }: Props = $props();
  let current = $derived(getDict(lang));
  let activeLinks = $derived(current.links);
</script>

<nav class="nav-mobile">
  {#each activeLinks as link}
    <a
      href={link.href}
      class="nav-mobile__link"
      style:--accent={accentColor}
      onclick={onNavigate}
    >
      {link.label}
    </a>
  {/each}

  <Contacts section="menu" />
</nav>

<style lang="scss">
  .nav-mobile {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 10lvh 20px 20px;
    gap: 2lvh;
    &__link {
      text-decoration: none;
      font-size: 20px;
      font-weight: 300;
      padding: 0.5rem 0;
      transition: color 0.2s;
      color: $color-brand-light;
      text-align: center;
      text-transform: uppercase;
    }
  }
</style>
