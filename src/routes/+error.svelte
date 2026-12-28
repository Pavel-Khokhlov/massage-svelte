<!-- src/routes/+error.svelte -->
<script lang="ts">
  import { page } from "$app/state";
</script>

<svelte:head>
  <title>{page.status} — {page.error?.message ?? "Error"}</title>
</svelte:head>

<main class="section">
  <h1>{page.status}</h1>
  <p>{page.error?.message ?? "Страница не найдена"}</p>
  <a href="http://localhost:5173">На главную</a>
</main>
