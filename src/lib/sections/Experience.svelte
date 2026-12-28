<!-- Jobs.svelte -->
<script lang="ts">
  import Section from "#lib/components/Section.svelte";
  import { getDict, type Lang } from "#lib/i18n/common.ts";

  interface Props {
    lang: Lang;
  }

  let { data }: { data: Props } = $props();

  const getCurrent = () => getDict(data.lang);

  const jobs = [
    {
      id: 42012,
      time: "06.2026",
      place: "Эвелин",
    },
    {
      id: 42042,
      time: "11.2024 - 10.2025",
      place: "WorldClass",
    },
    {
      id: 42022,
      time: "04.2022 - 06.2024",
      place: "Термы",
    },
    {
      id: 82021,
      time: "08.2021 - 03.2023",
      place: "Vertex",
    },
    {
      id: 22020,
      time: "02.2020 - 06.2021",
      place: "IronFitness",
    },
    {
      id: 82019,
      time: "08.2019 - 03.2020",
      place: "Ohana",
    },
    {
      id: 22019,
      time: "02.2019 - 05.2021",
      place: "Gretta",
    },
    {
      id: 102016,
      time: "10.2016 - 05.2018",
      place: "Возрождение",
    },
  ];
</script>

<Section
  id="experience"
  title={getCurrent().title.experience}
  subtitle={getCurrent().subtitle.experience}
>
  <ul class="job__list">
    {#each jobs as job, i (job.id)}
      <li class="job__item" class:zig__item--right={i % 2 === 1}>
        <div class="job__body">
          <p class="job__time">{job.time}</p>
          <h3 class="job__place">{job.place}</h3>
        </div>
      </li>
    {/each}
  </ul>
</Section>

<style lang="scss">
  .job {
    &__list {
      list-style: none;
      margin: 0 auto;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      justify-content: center; // центрирует строки
      gap: 20px;
      padding: 30px 0;
      width: 100%; // ограничивает ширину, чтобы был перенос
      position: relative;
      z-index: 1;
      height: 230px;
      overflow: auto;
      background: -webkit-linear-gradient(90deg, #134e65, #1e6a88, #2a90b3);
      background: linear-gradient(90deg, #134e65, #1e6a88, #2a90b3);
    }

    &__item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 10px;
      border-radius: 18px;
      background-color: $color-white;
      box-sizing: $box-shadow-popular;
      flex: 0 0 auto; // не растягивать
      width: calc((100% - 200px) / 4); // 4 в ряд, 3 промежутка

      @media (max-width: $is-pad) {
        width: calc((100% - 150px) / 3); // 3 в ряд
      }
      @media (max-width: $is-mobile) {
        width: calc((100%) / 1.5); // 2 в ряд
      }
    }
    &__time {
      width: 100%;
      text-align: center;
      font-size: min(18px, 2.8vw);
      margin: 0 0 10px;
    }
    &__place {
      width: 100%;
      font-size: min(26px, 4vw);
      font-weight: 500;
      text-align: center;
      margin: 0;
    }
  }
</style>
