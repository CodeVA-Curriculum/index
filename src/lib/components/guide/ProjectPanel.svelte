<script lang='ts'>
  import PremiumCallout from '$lib/components/PremiumCallout.svelte'
  import Fa from 'svelte-fa'
  import { faLocationDot, faCircleCheck} from '@fortawesome/free-solid-svg-icons'
  import Video from '../Video.svelte'
  import { Project } from './Project.svelte'
  let { project } = $props()
  let { nodes, groups } = project.getGroupNodeCount();
  let locked = project.locked

</script>

<div class='project-panel'>
  {#if project.db.video}
    <div class='video'>
      <Video id={project.db.video} />
    </div>
  {/if}
  <div class='description'>
    <p>{project.db.long}</p>
  </div>
  {#if locked}
  <PremiumCallout />
  {/if}
  <div class='nodeGroups'>
    <details open>
      <summary>
        <Fa icon={faLocationDot}/>
        <span>Browse {nodes} tutorials across {groups} group(s)</span>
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
  </div>
  <div class='buttons'>
    <a role="button" href="/learn/{project.db.path}">Begin Project</a>
    <a role="button" disabled  href="learn/{project.db.path}">Save Project</a>
  </div>
</div>
<style lang='scss'>
  @use "$lib/styles/theme.scss";
  .buttons {
    display: flex;
    gap: 1rem;
    & > * { flex: 1 1; }
  }
  .project-panel {
    padding: 1rem;
    & > * { margin-bottom: 2rem; }
  }
  .nodeGroups {
    margin-top:2rem;
  }
  .check {
    color: theme.$highlight-green;
    padding-right: 8px;
  }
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
