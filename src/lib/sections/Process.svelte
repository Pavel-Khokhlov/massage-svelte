<script lang="ts">
  import Reveal from "#lib/components/Reveal.svelte";
  import Section from "#lib/components/Section.svelte";
  import { getDict, type Lang } from "#lib/i18n/common.ts";
  import { processSteps } from "#lib/i18n/process.ts";

  interface Props {
    lang: Lang;
  }

  let { data }: { data: Props } = $props();

  const getCurrent = () => getDict(data.lang);

  let currentSteps = $derived(
    processSteps.map((s) => ({
      n: s.n,
      title: s.title[data.lang],
      text: s.text[data.lang],
    })),
  );
</script>

<Section
  id="session"
  title={getCurrent().title.process}
  subtitle={getCurrent().subtitle.process}
>
  <ul class="process__list">
    {#each currentSteps as step (step.n)}
      <Reveal>
        <li class="process__item">
          <div class="process__number">{step.n}</div>
          <h3 class="process__title">{step.title}</h3>
          <p class="process__text">{step.text}</p>
        </li>
      </Reveal>
    {/each}
  </ul>
</Section>

<style lang="scss">
  .process {
    &__list {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      align-items: stretch;
      gap: min(20px, 2vw);
      list-style: none;
      padding: 0;

      @media (max-width: $is-pad) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (max-width: $is-mobile) {
        grid-template-columns: 1fr;
      }
    }
    &__item {
      height: 100%;
      // border: 0.5px solid $color-brand-dark;
      box-shadow: $box-shadow;
      border-radius: 22px;
      background-color: $color-white;
      position: relative;
      padding: 15px 20px;
      box-sizing: border-box;
      transition:
        transform 0.25s ease,
        box-shadow 0.25s ease,
        border-color 0.25s ease;
      &:hover {
        transform: translateY(-4px);
        box-shadow: $box-shadow-hover;
      }
    }
    &__number {
      font-size: 2.6rem;
      font-weight: 700;
      color: $color-cta;
      opacity: 0.15;
    }
    &__title {
      @include section-subtitle;
      font-weight: 700;
    }
  }
</style>
