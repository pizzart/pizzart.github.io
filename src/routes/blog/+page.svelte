<script lang="ts">
  import type { PostData } from "#lib/types.ts";
  import { resolve } from "$app/paths";

  let { data }: { data: { posts: PostData[] } } = $props();
  const tags = new Set(
    data.posts.flatMap((post) => {
      return post.tags;
    }),
  );
  let searchQuery = $state("");

  const regex = new RegExp("[,\\.]", "g");
  let filterTags = $derived.by(() => {
    const split = searchQuery
      .replaceAll("#", "")
      .replaceAll(regex, " ")
      .split(" ");
    let valid: string[] = [];
    for (const s of split) {
      if (tags.has(s) && !valid.includes(s)) {
        valid.push(s);
      }
    }
    return valid;
  });
  let filteredPosts = $derived(
    data.posts.filter((post) => {
      return filterTags.every((tag) => {
        return post.tags.includes(tag);
      });
    }),
  );
  let visiblePosts = $derived(
    filterTags.length > 0 ? filteredPosts : data.posts,
  );

  function addFilterTag(tag: string) {
    if (!searchQuery.includes(tag)) {
      if (searchQuery.length > 0) {
        searchQuery += " ";
      }
      searchQuery += "#" + tag;
    }
    // filterTags.add(tag);
  }
</script>

<main>
  <h1 style:margin="0">blog</h1>
  <div style:margin="0" class="search-area js">
    <input
      class="tag-search"
      type="text"
      list="tags"
      placeholder="filter posts by tags..."
      bind:value={searchQuery}
    />
    <datalist id="tags">
      {#each tags as tag}
        <option value="#{tag}">#{tag}</option>
      {/each}
    </datalist>
  </div>
  <hr />
  <div class="posts">
    {#each visiblePosts as post}
      <span>
        <a href={resolve("/blog/[slug]", { slug: post.name })}>
          {post.title}
        </a><span class="note">
          &nbsp; - {new Intl.DateTimeFormat().format(post.date)} ({#each post.tags as tag, i}
            <button class="tag" onclick={() => addFilterTag(tag)}>
              #{tag}
            </button>{#if i < post.tags.length - 1},{/if}
          {/each})
        </span>
      </span>
    {/each}
  </div>
</main>

<svelte:head>
  <title>blog</title>
  <meta name="description" content="pizzart website blog page" />
</svelte:head>

<style>
  .tag {
    padding: 0.1em 0.2em;
  }

  .posts {
    display: flex;
    flex-direction: column;
  }

  input[type="text"] {
    /* padding: 0; */
    padding: 0.3em;
    margin: 0;
    /* height: 2em; */
    /* text-align: center; */
    /* font-weight: normal; */
    /* cursor: pointer; */
    border-radius: 0.25rem;
    border: 0.1rem solid var(--border);

    color: var(--text);

    box-shadow: var(--shadow-inset-in);

    background-color: var(--bg-light1);
    transition: background-color var(--t-hover);
  }
  input[type="text"]:hover {
    background-color: var(--highlight);
  }
  input::placeholder {
    color: var(--text-light);
  }

  .search-area {
    display: flex;
    flex-direction: column;
  }
  .tag-search {
    align-self: self-end;
  }
</style>
