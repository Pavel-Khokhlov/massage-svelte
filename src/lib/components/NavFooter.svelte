<script lang="ts">
  interface Props {
    title: string;
    links?: { href: string; label: string }[];
  }

  let { title, links }: Props = $props();

  const visibleLinks = $derived(
    links?.filter((link) => !link.href.includes("contact")),
  );
</script>

<div class="footer-nav__wrapper">
  <h5 class="footer-nav__title">{title}</h5>
  <nav class="footer-nav__list">
    {#each visibleLinks as link}
      <a href={link.href}>{link.label}</a>
    {/each}
  </nav>
</div>

<style lang="scss">
  .footer-nav {
    &__title {
      color: $color-brand-light;
      opacity: 1;
    }
    &__list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      a {
        text-decoration: none;
        font-size: 0.9rem;
        transition: all 0.2s ease;
        color: $color-brand-light;
        opacity: 0.3;
        &:hover {
          transition: all 0.2s ease;
          color: $color-brand-light;
          opacity: 1;
        }
      }
    }
  }
</style>
