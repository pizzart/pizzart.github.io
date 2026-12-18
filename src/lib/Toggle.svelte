<script lang="ts">
  let { children, checked = $bindable(false), onchange = null } = $props();
</script>

<label class="toggle js">
  <span class="text">{@render children()}</span>
  <input type="checkbox" bind:checked {onchange} />
  <span class="switch"></span>
</label>

<style lang="scss">
  @use "@lib/styles/variables";

  .toggle {
    --text: 0.9em; /* text size */
    --scale: 0.7; /* switch scale, unitless: 1.5 = 150% */
    --sh: calc(var(--text) * 2 * var(--scale)); /* switch height */
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    justify-content: space-between;
    padding: 0 0.4rem;
    /* gap: 0.5em; */
    font-size: var(--text);
    border-radius: 0.4rem;
    cursor: pointer;
    position: relative;
    // box-shadow: var(--shadow-inset-in);

    background-color: inherit;
    animation: highlight-out 0.1s var(--cubic-in) forwards;
    /* transition: background-color var(--t-hover); */
    /* animation: highlight 0.2s var(--cubic-in) reverse; */
  }
  .toggle:hover {
    /* background-color: var(--highlight); */
    animation: highlight-in 0.1s var(--cubic-in) forwards;
  }
  .toggle input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;
    margin: 0;
  }

  .switch {
    position: relative;
    height: var(--sh);
    aspect-ratio: 1.7;
    flex-shrink: 0;
  }
  .switch:before {
    content: "";
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    border: calc(var(--sh) * 0.14) solid var(--border);
    border-radius: 100vmax;
    box-shadow: var(--shadow-inset-in);
    // box-shadow: variables.shadow-drop(0.15rem, 1, var(--bg));
  }
  .switch:after {
    content: "";
    position: absolute;
    width: calc(var(--sh) * 0.64);
    height: calc(var(--sh) * 0.64);
    left: calc(var(--sh) * 0.2);
    top: calc(var(--sh) * 0.18);
    // background: var(--border-light1);
    background: linear-gradient(
      to bottom right,
      var(--border-light1),
      var(--border-dark1)
    );
    border-radius: 50%;
    box-shadow: var(--shadow-drop);
    // box-shadow: variables.shadow-inset(0.1rem);
  }

  .toggle input:checked + .switch:before {
    border-color: var(--accent-desat);
  }
  .toggle input:checked + .switch:after {
    box-shadow: variables.shadow-inset(0.1rem);
    // background: var(--accent);
    background: linear-gradient(
      to bottom right,
      var(--accent-light1),
      var(--accent-dark1)
    );
    left: calc(var(--sh) * 0.88);
  }
  .toggle input:focus-visible + .switch {
    outline: 2px solid var(--accent-dark1);
    outline-offset: 2px;
    border-radius: 100vmax;
  }

  @keyframes highlight-in {
    from {
      background-color: inherit;
    }
    to {
      background-color: var(--highlight);
    }
  }
  @keyframes highlight-out {
    from {
      background-color: var(--highlight);
    }
    to {
      background-color: inherit;
    }
  }
</style>
