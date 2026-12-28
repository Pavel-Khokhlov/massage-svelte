<script lang="ts">
  import Button from "./Button.svelte";

  interface Props {
    item: any;
  }

  let { item }: Props = $props();

  function handleSave(value: string) {
    console.log("Clicked", value);
  }
</script>

<li class={["tariff-card", item.isPopular && "tariff-card__popular"]}>
  {#if item.isPopular}
    <span class="tariff-card__badge">Популярный</span>
  {/if}

  <article class="tariff-card__body">
    <div class="tariff-card__gradient"></div>
    <div class="tariff-card__header">
      <h4 class="tariff-card__title">{item.title}</h4>
      <div class="tariff-card__price">
        <h3 class="tariff-card__value">{item.price}</h3>
      </div>
    </div>

    <Button
      title="Записаться"
      background={`var(--color-brand`}
      onClick={() => handleSave(item.title)}
    />

    <p class="tariff-card__description">{item.description}</p>

    {#if item.additional?.length}
      <ul class="tariff-card__features">
        {#each item.additional as a}
          <li class="tariff-card__additional">
            <span class="tariff-card__check" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 6L9 17l-5-5"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            {a}
          </li>
        {/each}
      </ul>
    {/if}
  </article>
</li>

<style lang="scss">
  .tariff-card {
    position: relative;
    list-style: none;
    width: 100%;
    min-height: 300px;
    background: $color-white;
    border: 0.5px solid $color-white;
    border-radius: 24px;
    padding: 32px 28px;
    box-sizing: border-box;
    display: flex;
    transition:
      transform 0.25s ease,
      box-shadow 0.25s ease,
      border-color 0.25s ease;
    box-shadow: $box-shadow;
    overflow: hidden;

    &:hover {
      transform: translateY(-4px);
      box-shadow: $box-shadow-hover;
    }

    /* ── Популярный тариф ── */
    &__popular {
      border: 0.5px solid $color-cta;
      background: $color-white;
      box-shadow: $box-shadow-popular;

      &:hover {
        transform: translateY(-6px);
        box-shadow: $box-shadow-popular-hover;
      }
    }

    /* Бейдж "Популярный" */
    &__badge {
      position: absolute;
      z-index: 2;
      top: 12px;
      right: 12px;
      padding: 0 12px;
      font-size: 12px;
      font-weight: 400;
      line-height: 1.8;
      letter-spacing: 0.02em;
      text-transform: capitalize;
      color: $color-white;
      background: $color-cta;
      border-radius: 999px;
      box-shadow: $box-shadow-badge;
      white-space: nowrap;
    }

    &__body {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 16px;
      width: 100%;
      min-height: 0;
      z-index: 1;
    }

    /* Эффект mesh-градиента (туман) */
    &__gradient {
      position: absolute;
      top: -50px;
      left: -50px;
      right: -50px;
      height: 280px;
      z-index: -1;
      pointer-events: none;
      /* Смешиваем несколько цветовых пятен */
      background: radial-gradient(
          circle at 20% 20%,
          rgba(147, 197, 253, 0.8) 0%,
          transparent 50%
        ),
        radial-gradient(
          circle at 80% 30%,
          rgba(253, 230, 138, 0.9) 0%,
          transparent 50%
        ),
        radial-gradient(
          circle at 50% 80%,
          rgba(251, 146, 60, 0.7) 0%,
          transparent 60%
        );
      filter: blur(32px);
      opacity: 0.55;
      /* Плавное затухание вниз */
      mask-image: linear-gradient(to bottom, black 40%, transparent 100%);
      -webkit-mask-image: linear-gradient(
        to bottom,
        black 40%,
        transparent 100%
      );
    }

    &__header {
      display: flex;
      flex-direction: column;
      gap: 8px;
      position: relative;
    }

    &__title {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      line-height: 1.3;
      color: $color-text-primary;
      letter-spacing: -0.01em;
    }

    &__price {
      display: flex;
      align-items: baseline;
      gap: 4px;
    }

    &__value {
      @include heading-3;
      margin: 0;
      color: $color-text-primary;
      letter-spacing: -0.02em;
    }

    &__description {
      margin: 0;
      font-size: 14px;
      line-height: 1.55;
      color: $color-text-secondary;
    }

    &__features {
      margin: auto 0 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    &__additional {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 14px;
      line-height: 1.5;
      color: $color-text-primary;
    }

    &__check {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      margin-top: 1px;
      border-radius: 50%;
      background: $color-brand-light;
      color: $color-brand-dark;
    }
  }

  @media (max-width: $is-mobile) {
    .tariff-card {
      padding: 24px 20px;
      &__header {
        padding-right: 80px;
      }
      &__value {
        font-size: 28px;
      }
      &__badge {
        font-size: 11px;
        padding: 0 10px;
      }
    }
  }
</style>
