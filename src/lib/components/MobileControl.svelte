<script lang="ts">
  import Burger from "./Burger.svelte";
  import Contacts from "./Contacts.svelte";

  interface Props {

    isOpen: boolean;
    visible: boolean;
    onClick?: () => void;
  }

  let { isOpen, visible, onClick }: Props = $props();
</script>

<div class={["control", visible && "_visible"]}>
  <Burger {isOpen} {onClick} />
  <Contacts section="control" />
</div>

<style lang="scss">
  .control {
    @include display-center;
    position: fixed;
    bottom: -100px;
    left: 50%;
    transform: translateX(-50%);
    padding: 1px 10px;
    background-color: $color-brand-dark;
    border-radius: 99px;
    z-index: 100;
    transition: bottom 0.5s ease;
    &._visible {
      transition: bottom 0.5s ease;
      bottom: 30px;
    }
    @media (min-width: $is-mobile) {
      display: none;
    }
  }
</style>
