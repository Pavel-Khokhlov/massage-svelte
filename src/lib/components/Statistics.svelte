<script lang="ts">
  import { getDict } from "#lib/i18n/common.ts";

  interface Props {
    /** Текущий язык */
    lang?: string;
  }

  let thisYear = new Date().getFullYear();

  let { lang = "ru" }: Props = $props();

  let current = $derived(getDict(lang));
  let statistics = $derived(current.statistics);

  const getValue = (v: string | number) => {
    if (typeof v === "string") {
      return v;
    } else {
      return thisYear - v + "+";
    }
  };
</script>

<ul class="statistics__list">
  {#each statistics as item (item.id)}
    <li class="statistics__item">
      <span class="statistics__value">{getValue(item.value)}</span>
      <span class="statistics__label">{item.label}</span>
    </li>
  {/each}
</ul>

<style lang="scss">
  .statistics {
    &__list {
      width: min(800px, 100%);
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin: 0 auto;
      padding: 0;
      list-style: none;
    }

    &__item {
      @include filter-blur(4px);
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 10px 18px;
      border-radius: 16px;
      background: rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.2);
      transition:
        background 0.25s ease,
        border-color 0.25s ease,
        transform 0.25s ease;

      &:hover {
        background: rgba(255, 255, 255, 0.12);
      }
    }

    &__value {
      @include heading-4;
      letter-spacing: -0.02em;
    }

    &__label {
      @include text-xs;
    }
  }
</style>
