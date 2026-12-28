<script lang="ts">
  import Logo from "./Logo.svelte";
  import { getDict, type Lang } from "#lib/i18n/common.ts";
  import pkg from "../../../package.json";
  import NavFooter from "./NavFooter.svelte";
  import Contacts from "./Contacts.svelte";

  interface Props {
    lang: Lang;
    links?: { href: string; label: string }[];
    year?: number;
  }

  let { lang, links, year = 2016 }: Props = $props();

  let thisYear = new Date().getFullYear();

  let current = $derived(getDict(lang));
  let activeLinks = $derived(links ?? current.links);
  let titleNav = $derived(current.title.navigation);
  let titleContacts = $derived(current.title.contacts);
</script>

<footer class="footer">
  <div class="container">
    <div class="footer-top">
      <Logo type="black" size={150} />
      <NavFooter links={activeLinks} title={titleNav} />
      <Contacts title={titleContacts} section="footer" />
    </div>

    <div class="footer-bottom">
      <p>
        © {year} - {thisYear}
        {current.brandName}
        {current.footer.rights}
      </p>
      <p>
        Version: {pkg.version}
      </p>
    </div>
  </div>
</footer>

<style lang="scss">
  .footer {
    background: $color-brand-dark;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
    margin: 0 -20px;
    padding: 3rem 0 1.5rem;
  }
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }
  .footer-top {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
  }

  .footer-bottom {
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, 0.5);
    p {
      @include text-sm;
      margin: 0;
      padding: 0;
      color: $color-brand-light;
      opacity: 0.5;
    }
  }

  @media (min-width: $is-mobile) {
    .footer-top {
      flex-direction: row;
      justify-content: space-between;
    }
  }
</style>
