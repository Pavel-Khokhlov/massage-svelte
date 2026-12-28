<script lang="ts">
  import logoLight from "#lib/assets/logo/logo_light.webp";
  import logoBlack from "#lib/assets/logo/logo_black.webp";
  interface Props {
    type?: "light" | "black";
    /** Ссылка */
    href?: string;
    /** Размер иконки */
    size?: number;
  }

  let { type = "light", href = "/", size }: Props = $props();

  const getPath = (string: string) => {
    if (string === "light") {
      return logoLight;
    }
    return logoBlack;
  };
</script>

<a {href}>
  <img src={getPath(type)} alt={"logo"} height={size} />
</a>
