<script>
  import { BlossomCarousel, BlossomPrev, BlossomNext, BlossomDots } from "@blossom-carousel/svelte";
  import "@blossom-carousel/svelte/style.css";

  const slides = [1, 2, 3, 4, 5];
</script>

<BlossomCarousel>
  {#each slides as slide (slide)}
    <div class="slide__item">Слайд {slide}</div>
  {/each}
</BlossomCarousel>

<!-- Элементы управления размещаются после карусели -->
<BlossomPrev forId="my-carousel" />
<BlossomDots forId="my-carousel" />
<BlossomNext forId="my-carousel" />

<style lang="scss">
  .slide__item {
    width: 800px;
    height: 400px;
    border: 1px solid blue;
  }
</style>
