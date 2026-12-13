
<script lang='ts'>

    let { children, name } = $props()
    // export let name:string, src:string;
    // export let alt = "The output of the code above";
    // export let tabs:string[] = [];
</script>

<svelte:options customElement='code-and-terminal' />

<article data-theme="light">
    {#if name}
    <header>
        <p>{name}</p>
    </header>
    {/if}
    <main class='card-content'>
        <div class='code'>
          <slot />
        </div>
    </main>
</article>

<style lang='scss'>
  @use "$lib/styles/index.scss";
  article { font-size: 1rem; margin: 2rem 0; }
  header, header *  { padding: 0; margin: 0; }
  main {
    display: flex;
    flex-direction:row;
    gap: 1rem;
  }  
  .code {
    flex: 1 1;
    display: grid;
    gap: 12px;
    grid-template-columns: 1fr fit-content(50%);
  }
</style>

