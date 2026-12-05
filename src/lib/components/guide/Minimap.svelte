<script lang='ts'>
  import InteractiveMap from './InteractiveMap.svelte'
  import ProjectMap from './ProjectMap.svelte'
  import { onMount } from 'svelte'
  let { map, view, selected = $bindable([]) } = $props()
  let interact = $state(false)
// <InteractiveMap bind:selected legend={false} interact={interact} view={view} {...map} map={map} height={248} width={434}/>
</script>
<div class='minimap' onmouseenter={() => interact = true} onmouseleave={() => interact=false}>
  <ProjectMap {...map} map={map} width={512} height={248} interact={interact} />
</div>
<dialog>
  <article>
    <header>
      <button aria-label="Close" rel="prev"></button>
    </header>
  </article>
</dialog>

<style lang='scss'>
  .minimap {
    // background-color: black;
    margin-bottom: 1rem;
    width: 100%;
    height: 248px;
    overflow-x: hidden;
    overflow-y: hidden;
    border: 1px solid black;
  }
</style>
