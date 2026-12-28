<script lang="ts">
  import Button from "#lib/components/Button.svelte";
  import Statistics from "#lib/components/Statistics.svelte";
  import { getDict, type Lang } from "#lib/i18n/common";
  import maxSvg from "#lib/assets/icons/max.svg?raw";
  import Contacts from "#lib/components/Contacts.svelte";

  interface Props {
    lang: Lang;
  }

  let { data }: { data: Props } = $props();

  const getCurrent = () => getDict(data.lang);

  let ctaText = "Записаться на сеанс";
  let secondaryText = "Узнать больше";
  let secondaryHref = "#about";

  function handleClick() {
    console.log("CLICKED");
  }
</script>

<section class="hero">
  <div class="hero__overlay"></div>

  <div class="hero__content">
    <span class="hero__badge">
      <span class="hero__badge-dot"></span>
      {getCurrent().text.heroBadge}
    </span>

    <h1 class="hero__title">
      {getCurrent().title.hero}
    </h1>

    <h3 class="hero__subtitle">
      {getCurrent().subtitle.hero}
    </h3>

    <div class="hero__stats">
      <Statistics lang={data.lang} />
    </div>

    <div class="hero__actions">
      <a
        href={"/"}
        target="_blank"
        rel="noopener noreferrer"
        class="hero__cta"
        aria-label="max"
      >
        <span class="hero__icon">{@html maxSvg}</span>
        <span>{getCurrent().buttons.booking} MAX</span>
      </a>
      <!-- <a class="hero__secondary" href={secondaryHref}>{secondaryText}</a> -->
    </div>
  </div>
</section>

<style lang="scss">
  $color-black: #000000;
  $color-success-light: #05eb59;

  .hero {
    position: relative;
    width: 100vw;
    height: calc(100lvh - $header-mobile);
    overflow: hidden;
    margin: 0 -20px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    box-sizing: border-box;

    display: flex;
    align-items: flex-start;
    // padding-bottom: 8vh;
    padding-top: 2vh;

    background-image: image-set(
      url("#lib/assets/images/heroV-16-9.webp") 1x,
      url("#lib/assets/images/heroV-16-9.webp") 2x
    );

    @media (min-width: $is-mobile) {
      background-image: image-set(
        url("#lib/assets/images/heroV-tab.webp") 1x,
        url("#lib/assets/images/heroV-tab.webp") 2x
      );
    }

    @media (min-width: $is-pad) {
      background-image: image-set(
        url("#lib/assets/images/heroH-desktop.webp") 1x,
        url("#lib/assets/images/heroH-desktop.webp") 2x
      );
    }

    &__overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.1);
    }

    &__content {
      position: relative;
      z-index: 1;
      max-width: 720px;
      padding: 0 clamp(15px, 4vw, 96px);
      color: $color-white;

      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 40px;

      animation: hero-fade 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    &__badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 999px;
      font-size: 0.875rem;
      font-weight: 500;
      letter-spacing: 0.01em;
      color: rgba(255, 255, 255, 1);
      background: rgba(0, 0, 0, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.5);
      backdrop-filter: blur(12px);
      margin-bottom: 25vh;
    }

    &__badge-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: $color-success-light;
      box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.959);
      animation: hero-pulse 2s ease-in-out infinite;
    }

    &__title {
      margin: 0;
      font-size: clamp(2.5rem, 6vw, 4.5rem);
      font-weight: 400;
      line-height: 1;
      letter-spacing: -0.03em;
    }

    /*     &__title-accent {
      display: inline-block;
      font-weight: 500;
      background: -webkit-linear-gradient(90deg, #2feaa8, #028cf3);
      background: linear-gradient(135deg, #ff9d00, #ffb923 40%, #ff356e);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    } */

    &__subtitle {
      @include section-subtitle;
      margin: 0;
      max-width: 540px;
      color: rgba(255, 255, 255, 0.75);
      text-shadow: 0.5px 0.5px rgba(0, 0, 0, 0.2);
    }

    &__stats {
      display: flex;
      flex-wrap: wrap;
      width: 100%;
      gap: 12px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    &__actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: min(50px, 6vw);
    }

    &__icon {
      display: block;
      width: min(30px, 6vw);
      height: min(30px, 6vw);
      color: $color-white;
    }

    &__cta {
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      gap: 10px;
      padding: min(12px, 2.5vw) min(20px, 3.5vw);
      border: none;
      border-radius: 999px;
      font-size: 1rem;
      font-weight: 600;
      color: $color-white;
      cursor: pointer;
      background: linear-gradient(135deg, rgb(0, 113, 255), rgb(139, 0, 255));
      box-shadow: 0 4px 8px rgba($color-black, 0.2);
      transition:
        transform 0.2s ease,
        box-shadow 0.2s ease,
        filter 0.2s ease;

      &:hover {
        box-shadow: 0 6px 16px rgba($color-black, 0.3);
        filter: brightness(1.1);
      }

      &:active {
        transform: translateY(0);
      }
    }

    /* &__secondary {
      padding: min(16px, 2vw) min(26px, 2vw);
      font-size: 1rem;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      border-bottom: 1px solid rgba(255, 255, 255, 0.3);
      transition:
        color 0.2s ease,
        border-color 0.2s ease;

      &:hover {
        color: #fff;
        border-color: #fff;
      }
    } */
  }

  @keyframes hero-fade {
    from {
      opacity: 0;
      transform: translateY(24px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes hero-pulse {
    0%,
    100% {
      box-shadow: 0 0 0 4px rgba($color-success-light, 0.2);
    }
    50% {
      box-shadow: 0 0 0 8px rgba($color-success-light, 0.05);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .hero__content,
    .hero__badge-dot {
      animation: none;
    }
  }
</style>
