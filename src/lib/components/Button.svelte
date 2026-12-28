<!-- src/lib/components/Button.svelte -->
<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";

  interface Props extends HTMLButtonAttributes {
    /** Текст или контент кнопки */
    title?: string;
    /** Размер кнопки */
    size?: "sm" | "md" | "lg";
    /** Цвет текста (CSS-значение или токен) */
    textColor?: string;
    /** Фон (CSS-значение или токен) */
    background?: string;
    /** Иконка справа (сниппет) */
    iconRight?: Snippet;
    /** Иконка слева (сниппет) */
    iconLeft?: Snippet;
    /** Заблокирована ли кнопка */
    isDisabled?: boolean;
    /** Обработчик клика */
    onClick?: (e: MouseEvent) => void;
    /** Тип кнопки */
    type?: "button" | "submit" | "reset";
  }

  let {
    title,
    size = "md",
    textColor,
    background,
    iconRight,
    iconLeft,
    isDisabled = false,
    onClick,
    type = "button",
    class: className = "",
    children,
    ...rest
  }: Props = $props();

  const sizeClass = $derived(
    ({ sm: "btn--sm", md: "btn--md", lg: "btn--lg" } as const)[size],
  );

  function handleClick(e: MouseEvent) {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  }

  const style = $derived(
    [
      textColor && `--btn-color: ${textColor}`,
      background && `--btn-bg: ${background}`,
    ]
      .filter(Boolean)
      .join("; "),
  );
</script>

<button
  {type}
  class="btn {sizeClass} {className}"
  {style}
  disabled={isDisabled}
  aria-disabled={isDisabled}
  onclick={handleClick}
  {...rest}
>
  {#if iconLeft}
    <span class="btn__icon btn__icon--left" aria-hidden="true">
      {@render iconLeft()}
    </span>
  {/if}

  {#if title}
    <span class="btn__title">{title}</span>
  {/if}
  {@render children?.()}

  {#if iconRight}
    <span class="btn__icon btn__icon--right" aria-hidden="true">
      {@render iconRight()}
    </span>
  {/if}
</button>

<style lang="scss">
  @mixin btn-size($height, $font-size, $padding-x: 16px) {
    height: $height;
    font-size: $font-size;
    --btn-padding-x: #{$padding-x};
  }
  .btn {
    @include heading-4;
    /* CSS-переменные для темизации, с дефолтами */
    --btn-color: var(--btn-default-color, #fff);
    --btn-bg: var(--btn-default-bg, #2563eb);
    --btn-radius: 8px;
    --btn-padding-x: 16px;

    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: none;
    border-radius: var(--btn-radius);
    padding: 0 var(--btn-padding-x);
    color: var(--btn-color);
    background: var(--btn-bg);
    transition:
      filter 0.15s ease,
      opacity 0.15s ease;
    user-select: none;
    white-space: nowrap;
    cursor: pointer;

    &:hover:not(:disabled) {
      filter: brightness(0.92);
    }

    &:focus-visible {
      outline: 2px solid var(--btn-bg);
      outline-offset: 2px;
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* Размеры — через миксин, чтобы не дублировать */
    &--sm {
      @include btn-size(32px, 13px, 12px);
    }
    &--md {
      @include btn-size(40px, 14px);
    }
    &--lg {
      @include btn-size(48px, 16px, 20px);
    }

    &__icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1em;
      height: 1em;
    }

    &__title {
      display: inline-block;
    }
  }
</style>
