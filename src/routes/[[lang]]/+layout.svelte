<script lang="ts">
  import "../../app.css";
  import { onMount } from "svelte";
  import { type Lang } from "#lib/i18n/common";

  import favicon from "#lib/assets/favicon.ico";
  import Header from "#lib/components/Header.svelte";
  import Footer from "#lib/components/Footer.svelte";

  import MobileControl from "#lib/components/MobileControl.svelte";
  import MobileMenu from "#lib/components/MobileMenu.svelte";
  let { data, children } = $props();

  let visible = $state(false);
  let isMenuOpened = $state(false);

  function toggleMenu() {
    isMenuOpened = !isMenuOpened;
  }

  function handleClickBurger() {
    toggleMenu();
  }

  function handleCloseMenu() {
    isMenuOpened = false;
  }

  // Блокировка скролла при открытом меню
  $effect(() => {
    if (isMenuOpened) {
      // сохраняем позицию скролла, чтобы не было "прыжка"
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";

      return () => {
        // разблокировка и восстановление позиции
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.left = "";
        document.body.style.right = "";
        document.body.style.width = "";
        window.scrollTo(0, scrollY);
      };
    }
  });

  onMount(() => {
    const footer = document.querySelector("footer");
    let reachedFooter = false;
    const onScroll = () => {
      const scrolledEnough = window.scrollY > window.innerHeight / 3;
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        reachedFooter = footerTop <= window.innerHeight;
      }
      visible = scrolledEnough && !reachedFooter;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  });

  let isWinter = $state(false);

  let snowContainer: HTMLDivElement;

  // --- Определение зимы (возвращена логика) ---
  interface CacheEntry {
    value: boolean;
    timestamp: number;
    expires: number;
  }
  interface GlobalCache {
    [key: string]: CacheEntry;
  }

  const CACHE_KEY = "seasonData";
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;
  const globalCache = globalThis as any as { seasonCache?: GlobalCache };

  if (!globalCache.seasonCache) {
    globalCache.seasonCache = {};
  }

  function detectWinter(): boolean {
    const cached = globalCache.seasonCache![CACHE_KEY];
    const now = Date.now();

    if (cached && now - cached.timestamp < ONE_DAY_MS) {
      return cached.value;
    }

    const currentMonth = new Date().getMonth();
    const winter = [0, 1, 11].includes(currentMonth);

    globalCache.seasonCache![CACHE_KEY] = {
      value: winter,
      timestamp: now,
      expires: now + ONE_DAY_MS,
    };

    return winter;
  }

  // --- Снег ---
  onMount(async () => {
    isWinter = detectWinter();
    if (!isWinter) return;

    try {
      await import(/* @vite-ignore */ "https://unpkg.com/@wojcieh/snow-drift");

      // ждём, пока контейнер появится в DOM (на случай, если isWinter стал true после рендера)
      await tick();
      if (!snowContainer) return;

      const snow = document.createElement("snow-drift");
      snow.setAttribute("flake-style", "crystals"); // форма снежинок
      snow.setAttribute("mode", "light"); // обычная интенсивность
      snow.setAttribute("floor", "true"); // снежный покров внизу
      snow.setAttribute("bury", "off"); // не засыпать страницу
      snow.setAttribute("max-floor-height", "80px"); // ограничить высоту снежного покрова
      snowContainer.appendChild(snow);
    } catch (e) {
      console.error("Snow effect failed to load:", e);
    }
  });

  import { tick } from "svelte";
</script>

<!-- svelte-ignore element_invalid_self_closing_tag -->
<svelte:head>
  <link rel="icon" href={favicon} type="image/svg+xml" />
</svelte:head>

<Header lang={data.lang as Lang} />

<main>
  {@render children()}
</main>

<Footer lang={data.lang as Lang} />

<!-- Mobile Control Block -->
<MobileControl isOpen={isMenuOpened} {visible} onClick={handleClickBurger} />

<!-- Глобальные модалки -->
<MobileMenu
  open={isMenuOpened}
  lang={data.lang as Lang}
  onNavigate={toggleMenu}
  onClick={handleCloseMenu}
/>

<div bind:this={snowContainer}></div>

<style lang="scss">
  :global(:target) {
    scroll-margin-top: 1rem;
  }

  :global(html) {
    scroll-behavior: smooth;
  }
  :global(body) {
    margin: 0 20px 0;
    padding: 0;
    background: $color-brand-light;
    background-position: center;
    background-repeat: no-repeat;
  }
  :global(.section) {
    width: min(1200px, 100%);
    margin: 0 auto;
  }
</style>
