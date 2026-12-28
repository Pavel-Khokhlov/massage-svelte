<script lang="ts">
  import { onMount } from "svelte";

  let {
    children,
    threshold = 0.12,
    rootMargin = "0px 0px -40px 0px",
  } = $props();

  let el: HTMLDivElement | undefined = $state();
  let animate = $state(false);
  let inView = $state(true);

  onMount(() => {
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    if (el.getBoundingClientRect().top < window.innerHeight) return;

    animate = true;
    inView = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          inView = true;
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    io.observe(el);
    return () => io.disconnect();
  });
</script>

<div bind:this={el} class={['reveal', { animate }]}>
  {@render children()}
</div>
