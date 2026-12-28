<script>
  const words = [
    "Эвелин",
    "WorldClass",
    "Термы Наутико",
    "Vertex",
    "Гретта",
    "IronFitness",
    "Ohana",
  ];

  // сколько раз повторить, чтобы точно перекрыть контейнер
  const REPEAT = 3;
  const group = Array(REPEAT).fill(words).flat();
</script>

<div class="marquee">
  <div class="track">
    <!-- группа 1 -->
    <div class="group">
      {#each group as word}
        <span class="word">{word}</span>
      {/each}
    </div>
    <!-- группа 2 (дубль) -->
    <div class="group" aria-hidden="true">
      {#each group as word}
        <span class="word">{word}</span>
      {/each}
    </div>
  </div>
</div>

<style lang="scss">
  .marquee {
    overflow: hidden;
    white-space: nowrap;
    width: 100%;
    background: #1e1e1e;
    padding: 12px 0;
  }

  .track {
    display: inline-flex;
    /* анимация сдвигает ровно на ширину одной группы */
    animation: scroll 50s linear infinite;
  }

  .group {
    display: inline-flex;
    gap: 40px;
    padding-right: 40px; /* gap между группами — тот же, что внутри */
    flex-shrink: 0;
  }

  .word {
    color: #fff;
    font-size: 20px;
    font-weight: 600;
  }

  @keyframes scroll {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
</style>
