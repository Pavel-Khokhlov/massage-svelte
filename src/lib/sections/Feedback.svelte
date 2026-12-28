<script lang="ts">
  import Section from "#lib/components/Section.svelte";
  import { getDict, type Lang } from "#lib/i18n/common.ts";
  import feedbacks from "#lib/data/dataFeedbacks.js";
  import FeedbackCard from "#lib/components/FeedbackCard.svelte";
  import { onMount } from "svelte";

  interface Props {
    lang: Lang;
  }

  let GAP = $state(10);
  let WIDTH_NULL = $state(20);

  onMount(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) {
        GAP = 10;
        WIDTH_NULL = 20;
      } else if (w < 1024) {
        GAP = 20;
        WIDTH_NULL = 40;
      } else {
        GAP = 40;
        WIDTH_NULL = 60;
      }
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  });

  let { data }: { data: Props } = $props();

  const getCurrent = () => getDict(data.lang);
  let div: any;
  let width = $state(0);

  const cardWidth = $derived(width - GAP * 2 - WIDTH_NULL * 2);
  const step = $derived(cardWidth + GAP); // шаг между карточками
  const feedbacksLength = feedbacks.length;

  // позиции снапа: левый край каждой карточки относительно контейнера
  // первая карточка идёт после null-блока + gap
  const snapOffsets = $derived.by(() => {
    const first = WIDTH_NULL + GAP;
    const offsets: number[] = [];
    // 3 карточки в примере; в реальном коде — по количеству карточек
    for (let i = 0; i < feedbacksLength; i++) {
      offsets.push(first + i * step - WIDTH_NULL - GAP);
    }
    return offsets;
  });

  $effect(() => {
    if (!div) return;
    const ro = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
    });
    ro.observe(div);
    return () => ro.disconnect();
  });

  // --- подскролл после ручного скролла ---
  let scrollTimer: ReturnType<typeof setTimeout> | undefined;
  let programmatic = false; // чтобы не реагировать на собственный smooth-скролл

  function onScroll() {
    if (programmatic) return;

    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      snapToNearest();
    }, 200); // пауза после остановки скролла
  }

  function snapToNearest() {
    const max = div.scrollWidth - div.clientWidth;
    const current = div.scrollLeft;

    // ищем ближайший снап-офсет (с учётом того, что скролл не может уйти дальше max)
    let nearest = snapOffsets[0];
    let best = Infinity;
    for (const offset of snapOffsets) {
      const target = Math.min(offset, max);
      const d = Math.abs(target - current);
      if (d < best) {
        best = d;
        nearest = target;
      }
    }

    if (Math.abs(nearest - current) > 1) {
      programmatic = true;
      div.scrollTo({ left: nearest, behavior: "smooth" });

      // снимаем флаг после завершения анимации
      const clear = () => {
        programmatic = false;
        div.removeEventListener("scrollend", clear);
      };
      div.addEventListener("scrollend", clear);
      // fallback, если scrollend не поддерживается
      setTimeout(() => {
        programmatic = false;
      }, 500);
    }
  }

  function onCardClick(e: MouseEvent) {
    const card = e.currentTarget as HTMLElement;
    if (card.classList.contains("null")) return;

    const containerRect = div.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    if (cardRect.left < containerRect.left) {
      div.scrollBy({ left: -step, behavior: "smooth" });
    } else if (cardRect.right > containerRect.right) {
      div.scrollBy({ left: step, behavior: "smooth" });
    }
  }
</script>

<Section
  id="feedbacks"
  title={getCurrent().title.feedbacks}
  subtitle={getCurrent().subtitle.feedbacks}
>
  <div bind:this={div} class="feedbacks" onscroll={onScroll}>
    <div style="gap: {GAP}px" class="feedbacks__container">
      <div style="width: {WIDTH_NULL}px" class="feedbacks__item null"></div>
      {#each feedbacks as fb (fb.id + fb.name)}
        <FeedbackCard item={fb} width={cardWidth} onClick={onCardClick} />
      {/each}
      <div style="width: {WIDTH_NULL}px" class="feedbacks__item null"></div>
    </div>
  </div>
</Section>

<style lang="scss">
  .feedbacks {
    width: 100%;
    padding: 0;
    box-sizing: border-box;
    overflow-x: auto; // 🔑 горизонтальный скролл
    overflow-y: hidden;
    scrollbar-width: none; // Firefox
    -ms-overflow-style: none;
    background: url("/backgrounds/feedbackH.webp");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    margin: 0;
    @media (max-width: $is-mobile) {
      background: url("/backgrounds/feedbackV.webp");
      background-repeat: no-repeat;
      background-position: center;
      background-size: cover;
      width: 100vw;
      margin: 0 -20px;
    }
    &__container {
      height: 100%;
      padding: 60px 0;
      display: flex;
      width: max-content;
      min-width: 100%;
      box-sizing: border-box;
    }
  }
</style>
