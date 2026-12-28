<script lang="ts">
  import RunStrings from "#lib/components/RunStrings.svelte";
  import Statistics from "#lib/components/Statistics.svelte";
  import type { Lang } from "#lib/i18n/common.ts";

  interface Props {
    lang: Lang;
  }

  let { data }: {data: Props} = $props();
</script>

<section class="section">
  <p>Текущий язык: {data.lang}</p>
  <Statistics lang={data.lang} />
  <RunStrings />
</section>

<style lang="scss">
  .section {
    @include section;
  }
</style>
