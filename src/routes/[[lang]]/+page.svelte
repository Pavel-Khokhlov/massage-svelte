<script lang="ts">
  import { getDict, type Lang } from "#lib/i18n/common";
  // import Hero from "#lib/sections/Hero.svelte";
  import New from "#lib/sections/Feedback.svelte";
  import Tariffs from "#lib/sections/Tariffs.svelte";
  import Process from "#lib/sections/Process.svelte";
  import HeroNew from "#lib/sections/HeroNew.svelte";
  import Experience from "#lib/sections/Experience.svelte";

  interface Props {
    lang: Lang;
  }

  let { data }: { data: Props } = $props();
  let current = $derived(getDict(data.lang));
</script>

<svelte:head>
  <title>{current.head.title}</title>
  <meta name="description" content={current.head.description} />
</svelte:head>

<HeroNew {data} />
<!-- <Hero {data} /> -->
<Tariffs {data} />
<Experience {data} />
<New {data} />
<Process {data} />
