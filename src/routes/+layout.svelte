<script lang="ts">
  import favicon from "#lib/assets/favicon.svg";
  import Dropdown from "#lib/Dropdown.svelte";
  import { animations, darkMode } from "#lib/state.svelte.ts";
  import Toggle from "#lib/Toggle.svelte";
  import { onNavigate } from "$app/navigation";
  import { resolve } from "$app/paths";
  import { page } from "$app/state";
  import { onMount } from "svelte";

  import "#lib/styles/shared.css";
  import "#lib/styles/colors-shared.css";
  import darkCss from "#lib/styles/colors-dark.css?url";
  import lightCss from "#lib/styles/colors-light.css?url";
  import animsCss from "#lib/styles/animations.css?url";
  import noscriptCss from "#lib/styles/noscript.css?url";

  let mounted = $state(false);

  onNavigate((navigation) => {
    if (!document.startViewTransition || !animations.value) return;

    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });

  onMount(() => {
    mounted = true;
  });

  let { children } = $props();
</script>

<svelte:head>
  <noscript><link rel="stylesheet" href={noscriptCss} /></noscript>

  <link rel="icon" href={favicon} />
  {#if mounted}
    {#if animations.value}
      <link rel="stylesheet" href={animsCss} />
    {/if}
    <link rel="stylesheet" href={darkMode.value ? darkCss : lightCss} />
  {:else}
    <link rel="stylesheet" href={darkCss} />
  {/if}
</svelte:head>

<nav>
  <div class="left"><a href={resolve("/")} class="homelink">pizzart</a></div>
  <div class="right">
    <!-- <a href="/">home</a> -->
    <div class="links">
      <a href={resolve("/about")}>
        {#if page.url.pathname.endsWith("/about")}>{/if}about me
      </a>
      <a href={resolve("/blog")}>
        {#if page.url.pathname.includes("/blog")}>{/if}blog
      </a>
      <!-- TODO: create an actual projects page -->
      <a href="https://pizzart.itch.io" target="_blank">
        {#if page.url.pathname.endsWith("/projects")}>{/if}projects
      </a>
    </div>
    <Dropdown innerHtml="≡">
      <Toggle bind:checked={darkMode.value}>dark mode</Toggle>
      <Toggle bind:checked={animations.value}>animations</Toggle>
    </Dropdown>
  </div>
</nav>

{@render children()}

<footer><small class="note">made with &lt;3 and svelte</small></footer>

<style lang="scss">
  @use "@lib/styles/variables";

  nav {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 1.2rem;
    margin-bottom: 1rem;
    background-color: var(--bg-light2);
    border-radius: 0.4rem;
    box-shadow:
      // var(--shadow-inset-in-quad),
      var(--shadow-size) var(--shadow-size) var(--blur-size) 0
        var(--shadow-color),
      calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1)
        var(--blur-size) 0 var(--shadow-color-light);
  }

  nav :global(.dropdown-btn) {
    width: 1.5rem;
    height: 1.5rem;
    font-size: 1.2rem;
    line-height: 0;
  }

  nav .left,
  nav .right,
  nav .links {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
  }

  nav .right {
    gap: 1rem;
  }

  .homelink {
    font-weight: 600;
    color: var(--accent);
    transition: text-shadow var(--cubic-out) 0.3s;
  }

  .homelink:hover {
    @include variables.diagonal-text-shadow(
      0.07em,
      6,
      color-mix(var(--accent), var(--bg) 60%)
    );
  }
</style>
