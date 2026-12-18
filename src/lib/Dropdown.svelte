<script lang="ts">
  import { on } from "svelte/events";

  let open = $state(false);
  let { children, innerHtml } = $props();

  function clickOutside(callback: () => void) {
    return (node: Node) => {
      return on(window, "click", (e) => {
        {
          const target = e.target as Node | null;
          if (target && !node.contains(target) && !e.defaultPrevented) {
            callback();
          }
        }
      });
    };
  }
</script>

<div
  class="dropdown js"
  {@attach clickOutside(() => {
    if (open) {
      open = false;
    }
  })}
>
  <button class="dropdown-btn" onclick={() => (open = !open)}>
    {@html innerHtml}
  </button>
  <div class={["dropdown-content", { open }]}>
    {@render children()}
  </div>
</div>

<style>
  .dropdown {
    position: relative;
    display: inline-block;
  }

  .dropdown-content {
    display: none;

    top: 1.5rem;
    right: -100%;
    position: absolute;
    min-width: 10rem;
    border-radius: 0.4rem;
    /* background-color: var(--bg-light2); */
    padding: 0.3rem;
    z-index: 1;

    box-shadow: var(--shadow-around);
    background: linear-gradient(
      to bottom right,
      var(--bg-dark1),
      var(--bg-light2)
    );

    flex-direction: column;
    gap: 0.25rem;
  }

  .dropdown-content.open {
    display: flex;
  }

  .dropdown-content > :global(*) {
    width: 10rem;
    height: 1.8rem;
  }
</style>
