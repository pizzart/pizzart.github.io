<script lang="ts">
  import discord from "#lib/assets/contacts/discord.svg?raw";
  import itch from "#lib/assets/contacts/itch.svg?raw";
  import github from "#lib/assets/contacts/github.svg?raw";
  import soundcloud from "#lib/assets/contacts/soundcloud.svg?raw";
  import youtube from "#lib/assets/contacts/youtube.svg?raw";
  import twitch from "#lib/assets/contacts/twitch.svg?raw";
</script>

<main>
  <h1>about me</h1>
  <p>
    i'm passionate about programming, game development, art, modeling, and
    music. mostly just programming and gamedev, though!
  </p>
  <hr />
  <h2>my socials</h2>
  <div id="contacts">
    <a
      target="_blank"
      href="https://discord.com/users/533988695167074314"
      title="discord"
    >
      <!-- <img id="discord" style:height="70%" src={discord} alt="discord" /> -->
      {@html discord}
    </a>
    <a target="_blank" href="https://pizzart.itch.io" title="itch.io">
      <!-- <img id="itch" style:height="70%" src={itch} alt="itch" /> -->
      {@html itch}
    </a>
    <a target="_blank" href="https://github.com/pizzart" title="github">
      <!-- <img id="gh" style:height="70%" src={github} alt="github" /> -->
      {@html github}
    </a>
    <a
      target="_blank"
      href="https://soundcloud.com/pizzarte"
      title="soundcloud"
    >
      <!-- <img -->
      <!--   id="soundcloud" -->
      <!--   style:height="90%" -->
      <!--   src={soundcloud} -->
      <!--   alt="soundcloud" -->
      <!-- /> -->
      {@html soundcloud}
    </a>
    <a
      target="_blank"
      href="https://www.youtube.com/channel/UCym7biiTFdXS3-PLmeYWOvQ"
      title="youtube"
    >
      <!-- <img id="yt" style:height="75%" src={youtube} alt="youtube" /> -->
      {@html youtube}
    </a>
    <a target="_blank" href="https://twitch.tv/pizzart" title="twitch">
      <!-- <img id="twitch" style:height="68%" src={twitch} alt="twitch" /> -->
      {@html twitch}
    </a>
  </div>
</main>

<svelte:head>
  <title>about</title>
  <meta name="description" content="about pizzart" />
</svelte:head>

<style>
  #contacts {
    display: inline-flex;
    flex-wrap: wrap;
    width: 100%;
    /* min-height: 3.2rem; */
    gap: 0.3rem;
    justify-content: space-evenly;
    align-items: center;
  }

  #contacts a {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    margin: 0;
    text-align: center;
    font-weight: normal;
    /* vertical-align: middle; */
    cursor: pointer;
    border-radius: 20%;
    border: 0.1rem solid var(--border);
    height: 3.2rem;
    width: 3.2rem;
    aspect-ratio: 1;
    /* padding: 0.3rem; */
    box-shadow: var(--shadow-drop);

    /* background-color: var(--bg-dark-light1); */
    background: linear-gradient(
      to bottom right,
      var(--bg-light3),
      var(--bg-dark2)
    );
    transition: background var(--t-hover);
  }

  #contacts a:hover,
  #contacts a:focus {
    background: var(--highlight);
    transition: background var(--t-hover);
  }

  #contacts a:active {
    box-shadow: none;
    background: linear-gradient(
      to bottom right,
      var(--bg-dark2),
      var(--bg-light3)
    );
  }

  #contacts :global {
    svg {
      /* aspect-ratio: 1; */
      max-height: 74%;
      max-width: 80%;
      filter: drop-shadow(0.1rem 0.1rem 0.1rem rgba(0, 0, 0, 0.8));
      /* height: auto; */
    }
    * {
      fill: var(--text) !important;
    }
  }
  /* #contacts img { */
  /*   aspect-ratio: 1; */
  /*   fill: var(--text); */
  /* } */
</style>
