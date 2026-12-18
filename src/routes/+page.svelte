<script lang="ts">
  import { resolve } from "$app/paths";
</script>

<main>
  <small class="note">jack of all trades, master of none</small>
  <p>
    welcome to my website! take a look at my <a href={resolve("/about")}>
      about
    </a>
    page for more info about myself, check out the
    <a href={resolve("/blog")}>blog</a>
    for things i felt were worth sharing, and check my
    <a href="https://pizzart.itch.io" target="_blank">game projects</a> for cool
    stuff
  </p>
</main>

<svelte:head>
  <title>home</title>
  <meta name="description" content="pizzart website home page" />
</svelte:head>
