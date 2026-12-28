<script lang="ts">
  interface Props {
    isOpen: boolean;
    onClick?: () => void;
  }

  let { isOpen, onClick }: Props = $props();
</script>

<button
  class="burger {isOpen ? 'open' : ''}"
  onclick={onClick}
  aria-label="burger"
>
  <span></span>
  <span></span>
  <span></span>
</button>

<style lang="scss">
  .burger {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 40px;
    height: 40px;
    padding: 8px;
    background: transparent;
    border: none;
    cursor: pointer;
    z-index: 110;
  }
  .burger span {
    display: block;
    width: 100%;
    height: 1px;
    background: $color-brand-light;
    border-radius: 1px;
    transition:
      transform 0.3s ease,
      opacity 0.2s ease;
    transform-origin: center;
  }
  .burger.open span:nth-child(1) {
    transform: translateY(6px) rotate(45deg);
  }
  .burger.open span:nth-child(2) {
    opacity: 0;
  }
  .burger.open span:nth-child(3) {
    transform: translateY(-6px) rotate(-45deg);
  }
</style>
