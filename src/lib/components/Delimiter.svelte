<!-- delimiter.svelte -->
<script lang="ts">
  interface Props {
    color?: string;
  }
  let { color = "#ffffff" }: Props = $props();

  const style = $derived(
    `background: linear-gradient(to right, transparent, ${color}, transparent)`,
  );
</script>

<div class="delimiter" {style}></div>

<style lang="scss">
  .delimiter {
    width: 100%;
    height: 1px;
    box-sizing: border-box;
    opacity: 0.8;
  }
</style>
