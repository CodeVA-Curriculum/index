<script lang='ts'>
  import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
  import {  faCircleCheck} from '@fortawesome/free-solid-svg-icons'
  import Fa from 'svelte-fa'
  let { project, open=false } = $props()
  const { nodes, groups } = project.getGroupNodeCount()
</script>
    <details {open}>
      <summary>
        <Fa icon={faLocationDot}/>
        <span>Browse all {nodes} tutorials across {groups} group(s)</span>
      </summary>
      {#each project.nodeGroups as group}
      <div class='group'>
        {#if project.nodeGroups.length > 1}
        <p>{group.title.substring(1)}</p>
        {/if}
        <ol>
          {#each group.nodes as node, i}
          <li>
            <a href="?view={node.db.path}">
              <span class='{node.db.status.length > 0 ? "visible" : "invisible"} check'>
                <Fa icon={faCircleCheck} />
              </span>
              {node.db.title}
            </a>
              <span class='optional {group.optionalNodes.has(node.db.id) ? "visible" : "invisible"}'>
                optional
              </span>
          </li>
          {/each}
        </ol>
      </div>
      {/each}
    </details>
<style lang='scss'>
  .invisible {
    visibility: hidden;
  }
  .visible {
    visibility: visible;
  }
  .optional {
    background-color: whitesmoke;
    padding: 4px 8px;
    color: slate;
    font-style: italic;
    text-decoration: none;
  }
</style>
