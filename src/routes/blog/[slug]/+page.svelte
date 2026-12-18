<script lang="ts">
  let { data } = $props();
</script>

<main>
  <article>
    <span class="note">{new Intl.DateTimeFormat().format(data.date)}</span>
    {@html data.body}
  </article>
</main>

<style>
  article {
    max-width: calc(70ch + 5cqw);
    margin: 0.5em auto;
    font-family: Georgia, "Times New Roman", Times, serif;
  }

  :global {
    h1,
    h2,
    h3,
    h4,
    h5 {
      text-wrap: balance;
    }

    p {
      margin: 1em 0.5em;
    }

    table {
      border-collapse: collapse;
    }

    table,
    th,
    td {
      border: 1px solid var(--bg-dark2);
    }

    th,
    td {
      padding: 0.2rem;
    }

    pre:has(code) {
      padding: 0.5rem;
      border-radius: 0.4rem;
      background-color: var(--bg-dark2);
      box-shadow: var(--shadow-drop);
    }

    img {
      max-width: 100%;
    }
  }
</style>
