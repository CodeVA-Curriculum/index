<script lang='ts'>
  import DetailsIcons from '$lib/components/guide/DetailsIcons.svelte'
  import { onMount } from 'svelte'
  import { getContext } from 'svelte'
  import { page } from '$app/stores'
  import CompactTutorialListItem from '$lib/components/guide/CompactTutorialListItem.svelte'
  import Fa from 'svelte-fa'
  import { faFire, faBoltLightning, faLocationDot, faCheck } from '@fortawesome/free-solid-svg-icons'
  import { ElementType } from './DetailsIcons.svelte'

  let { obj, map = false, close } = $props()
  let objType = $derived("nodeGroups" in obj ? ElementType.Project : ElementType.Tutorial)
  let noun = $derived(objType == ElementType.Project ? "Project":"Tutorial")

  let flexWidth = $derived($page.url.searchParams.get('view') ? 'full' : 'compact')

  function toggle() {}
  let param = $derived(obj.db.path)
  let size = $derived(obj.getNodes().length)
  let mapBase = $derived(`/learn/${obj.db.path.substring(0, obj.db.path.indexOf('/'))}`)
  let titleLink = $derived(map ? `${mapBase}?view=${param}` : `/learn/${obj.db.path}`)
</script>

<article class='card {flexWidth}'>
    <heading class='card-heading'>
      <a href={titleLink}>
        {#if obj.locked}
        <span class='premium'><Fa size=1.5x icon={faBoltLightning} /></span>
        {/if}
        <p>{obj.db.title}</p>
      </a>
      <div>
        <DetailsIcons eltype={objType} obj={obj} />
      </div>
    </heading>
    <p>{obj.db.short ? obj.db.short : "No short description provided!"}</p>
    {#if "nodeGroups" in obj}
    <details class='nomark'>
      <summary><Fa icon={faLocationDot} /> {size} tutorials</summary>
        <ol class='nodelist'>
          {#each obj.nodeGroups as group}
          {#each group.nodes as node, i}
          <li>
            <CompactTutorialListItem path={'?view=' + node.db.path} node={node} optional={group.nodeMask[i]} />
          </li>
          {/each}
          {/each}
        </ol>
    </details>
    {/if}
    <footer>
      {#if obj.locked}
      <a role="button" href='https://codevirginia.org' class='premium-button'>Purchase</a>
      {/if}
      {#if map }
      <a href={titleLink} class='select primary' role="button">Select</a>
      {/if}
      <a class="secondary" href="/learn/{obj.db.path}" role="button">Open</a>
      <a class="secondary" disabled role="button">Save</a>
      {@render close?.()}
    </footer>
</article>

<style lang='scss'>
  @import "$lib/styles/theme.scss";
  details.nomark > summary::after {
    display: none;
  }
  article {
    margin: 0 0;
    width: 100%;
  }
  article > p {
    margin-top: 1rem;
    font-size: 80%;
  }
  heading {
    & > span { margin-left: 1rem;}
    & p {
      font-family: Poppins;
      font-weight: bold;
      font-size: 14pt;
      margin: 0;
      color: $text;
      &:hover { text-decoration: underline; }
    }
    & a {
      padding: 0;
      color: $text;
      margin: 0;
      text-decoration: none;
    }
    margin-bottom: 0.5rem;
  }
  details {
    font-size: 14pt;
  }
  @import "$lib/styles/theme.scss";
  a {
    padding: 8px;
    font-size: 11pt;
  }
  .icons { position: absolute; top: 0; right: -6px;
    & > span {
    // border: 1px solid grey;
    border-radius: 24px;
    padding: 8px;
    padding-bottom: 6px;
    }
  }
  .number-pill {
    display: inline-flex;
    background-color: lightgray;
    width: 32px;
    height: 32px;
    justify-content: center;
    align-items: center;
    border-radius: 1rem;
    font-weight: bold;
    margin: 0 0.5rem;
  }
  .nodelist > li {
    list-style: arabic;
  }
  .premium { color: $premium-light; }
  .premium-button { color: white; background-color: $premium-light; border-color: transparent; }
  .card-heading > a {
    display: flex;
    flex-direction: row;
    gap: 4px;
  }
</style>
