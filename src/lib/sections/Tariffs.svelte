<script lang="ts">
  import Section from "#lib/components/Section.svelte";
  import TariffCard from "#lib/components/TariffCard.svelte";
  import { getDict, type Lang } from "#lib/i18n/common.ts";
  import { tariffs } from "#lib/i18n/tariffs.ts";

  interface Props {
    lang: Lang;
  }

  let { data }: { data: Props } = $props();

  const getCurrent = () => getDict(data.lang);

  let currentTariffs = $derived(
    tariffs.map((t) => ({
      title: t.title[data.lang],
      price: t.price[data.lang],
      description: t.description[data.lang],
      isPopular: t.isPopular,
      additional: t.additional[data.lang],
    })),
  );
</script>

<Section
  id="tariffs"
  title={getCurrent().title.tariffs}
  subtitle={getCurrent().subtitle.tariffs}
>
  <ul class="tariff__list">
    {#each currentTariffs as item}
      <TariffCard {item} />
    {/each}
  </ul>
</Section>

<style lang="scss">
  .tariff {
    &__list {
      list-style: none;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 28px;
      margin: 0;
      @media (max-width: $is-pad) {
        grid-template-columns: repeat(1, 1fr);
      }
    }
  }
</style>
