<script lang="ts">
  import type { Component } from "svelte";
  // import ButtonLink from "./ButtonLink.svelte";
  // import tgIcon from "../../assets/icons/telegram1.svg";

  interface FeedbackSlide {
    id: number;
    avatar: string;
    name: string;
    feedback: string;
    contact: string;
    data: string;
  }

  interface Props {
    slides: FeedbackSlide[];
    buttonComponent?: Component<any>;
    telegramIcon?: { src: string };
  }

  let {
    slides,
    buttonComponent: Button,
    // telegramIcon = tgIcon,
  }: Props = $props();

  let images: Record<string, ImageData> = $state({});

  let currentSlide = $state(0);
  let track = $state<HTMLDivElement | null>(null);

  function getAvatarImage(avatarKey: string): ImageData | null {
    return images[avatarKey] ?? null;
  }

  function getProfile(contact: string) {
    return contact.replace("@", "");
  }

  function scrollToCenter(index: number) {
    if (!track) return;
    const items = track.querySelectorAll<HTMLElement>(".carousel__item");
    const item = items[index];
    if (!item) return;

    const itemLeft = item.offsetLeft;
    const containerWidth = track.offsetWidth;
    const itemWidth = item.offsetWidth;

    const scrollPosition = itemLeft - (containerWidth - itemWidth) / 2;

    track.scrollTo({ left: scrollPosition, behavior: "smooth" });
    currentSlide = index;
  }

  $effect(() => {
    if (!track) return;
    const items = track.querySelectorAll<HTMLElement>(".carousel__item");
    if (!items.length) return;

    const observer = new IntersectionObserver(
      () => {
        let mostVisibleIndex = 0;
        let maxVisibility = 0;

        items.forEach((item, index) => {
          const rect = item.getBoundingClientRect();
          const trackRect = track!.getBoundingClientRect();
          const visibleWidth =
            Math.min(rect.right, trackRect.right) -
            Math.max(rect.left, trackRect.left);
          const visibleRatio = visibleWidth / rect.width;

          if (visibleRatio > maxVisibility) {
            maxVisibility = visibleRatio;
            mostVisibleIndex = index;
          }
        });

        currentSlide = mostVisibleIndex;
      },
      { root: track, threshold: [0.1, 0.5, 0.9] },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  });

  function handleKeydown(e: KeyboardEvent, index: number) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      scrollToCenter(index);
    }
  }
</script>

<div class="carousel">
  <div class="carousel__track" bind:this={track}>
    {#each slides as slide, index (slide.id)}
      {@const avatarImage = getAvatarImage(slide.avatar)}
      <div
        class="carousel__item"
        class:_active={index === currentSlide}
        class:_edge={Math.abs(index - currentSlide) === 1}
        data-index={index}
        role="button"
        tabindex="0"
        onclick={() => scrollToCenter(index)}
        onkeydown={(e) => handleKeydown(e, index)}
      >
        {#if avatarImage}
          <!-- <img
            alt={`Аватар ${slide.name}`}
            class="carousel__avatar"
            src={avatarImage.src}
            loading="lazy"
          /> -->
        {:else}
          <div class="carousel__avatar-placeholder">
            {slide.name.charAt(0)}
          </div>
        {/if}

        <h3 class="carousel__title">{slide.name}</h3>
        <p class="carousel__text">{slide.feedback}</p>

        <div class="carousel__footer">
          <p class="carousel__data">{slide.data}</p>
          {#if slide.contact && Button}
            <Button
              anchor={`tg://resolve?domain=${getProfile(slide.contact)}`}
              type="feedback"
              name="telegram"
            />
          {/if}
        </div>
      </div>
    {/each}
  </div>

  <div class="carousel__indicators">
    {#each slides as _, index (index)}
      <button
        class="carousel__dot"
        class:_active={currentSlide === index}
        data-index={index}
        aria-label={`Перейти к слайду ${index + 1}`}
        onclick={() => scrollToCenter(index)}
      ></button>
    {/each}
  </div>
</div>

<style lang="scss">
  .carousel {
    position: relative;
    max-width: 100vw;

    /* CSS-переменные для расчёта ширины слайда */
    --gap: 25px;
    --edge: 30px; /* сколько px соседнего слайда выглядывает с края */

    &__track {
      display: flex;
      gap: var(--gap);
      overflow-x: auto;
      scroll-behavior: smooth;
      scroll-snap-type: x mandatory;
      padding: 20px 0;
      scrollbar-width: none;
      height: auto;
      align-items: stretch;

      &::-webkit-scrollbar {
        display: none;
      }
    }

    &__item {
      /*
       * Desktop: 3 полных слайда + 2 хвоста по 30px.
       * Ширина = (100% - 2*edge - 2*gap) / 3
       * gap учитываем между слайдами: 4 промежутка для 5 видимых частей,
       * но т.к. хвосты — это части соседних слайдов, между ними тоже gap.
       * Итого: 3 полных + 2 хвоста + 4 gap = 100%
       */
      flex: 0 0 calc((100% - 2 * var(--edge) - 4 * var(--gap)) / 3);
      height: auto;
      border-radius: min(16px, 2vw);
      scroll-snap-align: center;
      position: relative;
      cursor: pointer;
      background: var(--color-white-disable);
      backdrop-filter: blur(10px);
      border: 1px solid var(--color-white-light);
      // box-shadow: 2px 2px 11px rgba(0, 0, 0, 0.4);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: min(25px, 3vw);
      padding: min(15px, 3vw) min(30px, 5vw);
      transition: opacity 0.4s ease;
      opacity: 0.35;

      &._active {
        opacity: 1;
      }

      &._edge {
        opacity: 0.35;
      }
    }

    &__avatar-placeholder {
      width: min(100px, 15vw);
      height: min(100px, 15vw);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--color-white-disable);
      color: var(--color-white);
      font-size: min(40px, 7vw);
    }

    &__title {
      font-weight: 400;
      line-height: 1.3;
      text-align: start;
      font-size: min(32px, 6vw);
      color: var(--color-white);
      margin: 0;
    }

    &__text {
      font-weight: 300;
      line-height: 1.3;
      text-align: start;
      font-size: min(18px, 3.5vw);
      color: var(--color-white);
      margin: 0;
    }

    &__footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: auto 0 0;
      width: 100%;
    }

    &__data {
      font-size: min(12px, 2.5vw);
      color: var(--color-white);
    }

    &__indicators {
      display: flex;
      gap: 10px;
      justify-content: center;
      margin-top: min(50px, 5vw);
    }

    &__dot {
      border: none;
      background: var(--color-white-disable);
      width: 8px;
      height: 8px;
      border-radius: 4px;
      padding: 0;
      transition: all 0.5s ease;
      cursor: pointer;

      &._active {
        background: var(--color-white);
        transition: all 0.5s ease;
      }
    }
  }

  /* Tablet: 2 полных слайда + 2 хвоста по 30px */
  @media (max-width: 1024px) {
    .carousel__item {
      /* 2 полных + 2 хвоста + 3 gap = 100% */
      flex: 0 0 calc((100% - 2 * var(--edge) - 3 * var(--gap)) / 2);
    }
  }

  /* Mobile: 1 полный слайд + 2 хвоста по 30px */
  @media (max-width: 640px) {
    .carousel {
      --gap: 15px;
    }

    .carousel__item {
      /* 1 полный + 2 хвоста + 2 gap = 100% */
      flex: 0 0 calc(100% - 2 * var(--edge) - 2 * var(--gap));
    }

    /* На мобилке один слайд в центре, хвосты тоже затемнены */
    .carousel__item._active {
      opacity: 1;
    }

    .carousel__item._edge {
      opacity: 0.35;
    }

    .carousel__indicators {
      gap: 8px;
    }
  }
</style>
