<script lang='ts'>
  import { Node } from '$lib/components/guide/Node.svelte'
  import { Project } from '$lib/components/guide/Project.svelte'
  import ProjectView from '$lib/components/guide/ProjectView.svelte'
  import NodeView from '$lib/components/guide/NodeView.svelte'
 import { onMount } from 'svelte'
 import * as components from '$lib/components/guide/directives' // This is what enables custom elements in tutorial bodies
  import { Map } from '$lib/components/guide/Map.svelte'

  let { data } = $props()
  let nodeObj:Node = data.node ?  new Node(data.node) : null
  // let mapObj:Map = data.map ? new Map(data.map) : null

</script>
<div class='element'>
  {#if data.project}
  <ProjectView project={data.project} map={data.map} user={data.user} session={data.session} />
  {:else}
  <div class='container'>
    <NodeView obj={nodeObj} />
  </div>
  {/if}
</div>

