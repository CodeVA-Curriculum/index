<script lang='ts'>
  import License from '$lib/components/License.svelte'
  import MarkdownLesson from '$lib/components/MarkdownLesson.svelte'
  import GDoc from '$lib/components/GDoc.svelte'
  import PDF from '$lib/components/PDF.svelte'
  import ElementTable from '../../components/ElementTable.svelte'
  import PremiumCallout from '$lib/components/PremiumCallout.svelte'
  import { faChevronLeft, faChevronRight, faInfo, faX, faBoltLightning, faUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
  import { pushState, goto } from "$app/navigation"
  import Fa from 'svelte-fa'
  import { page } from '$app/state'
  import Breadcrumb from '$lib/components/Breadcrumb.svelte'
  import Pill from '$lib/components/Pill.svelte'
  import { getGradeStyle } from "$lib" 
  import LockedElementCTAModal from '$lib/components/LockedElementCTAModal.svelte'
  import Standard from '$lib/components/Standard.svelte'

  let { data } = $props()
  const locked = data.element.locked
  const styles = '<style type="text/css">'+data.styles+'</style>'
  let s = "background-color: red;"

  function getRelatedCount() {
    return "X"
  }
  const materials = JSON.parse(data.element.materials)
  const showThumbnail = false

  let view = $state(data.element)
  let panelOpen = $derived.by(() => {
   let p = page.url.searchParams.get('info')
    return p == 'true' || !p
  })

  $effect(() => {
    let p = page.url.searchParams.get('view')
    if(p && p.length > 0) {
      let [res] = data.children.filter((o) => o.path == p)
      if(res) { view = res } else { view = data.element }
    } else {
      view = data.element
    }
  })
</script>


{#snippet document(obj)}
{#if obj.locked || (!data.session) }
  <div class='doc'>
      <div class='modal-wrap'>
        <LockedElementCTAModal obj={obj} user={data.user} session={data.session} />
      </div>
  </div>
{:else}
    {#if obj.link}
      <GDoc url={obj.link} />
    {:else if obj.file}
      <div class='file'>
        <PDF url={obj.file} />
        <div class='lisc-wrap'>
        <License element={obj} />
        </div>
      </div>
    {:else}
    <div class='doc'>
      <MarkdownLesson obj={obj} />
      {#if data.children?.length > 0 && (obj.locked || !page.url.searchParams.get('view')) }
      <section class='children'>
        <h3>Search Items in This Group</h3>
        <ElementTable navTo={(path) => "/teach/library/browse/"+data.element.path+'?view='+path} elements={data.children} filters={{...data.filters, text: true}} user={data.user} session={data.session}
         />
      </section>
      {/if}
    </div>
    {/if}
{/if}
{/snippet}

  
<div class='element-view'>
  <aside class='info {panelOpen ? "open" : "closed"}' >
    <div class='panel-content'>
    <header>
      <div>
        {#if showThumbnail}
        <img class='thumbnail' src={data.element.image} />
        {/if}
        <div class='title'>
          <h1>{data.element.title}</h1>
        </div>
        <p class='subtitle'>by {data.element.authors}</p>
        <div class='stats'>
          <div><span>Grades:</span><Pill style={getGradeStyle(data.element) + " medium"}>{data.element.gradesAbbr}</Pill></div>
          <div><span>Subjects:</span><div class='tags'>{#each data.element.subjects as subj, i}<span class='tag'>{subj.abbr}</span>{/each}</div></div>
        </div>
      </div>
    </header>
    {#if data.element.children?.length > 0}
    <section>
      <details open>
        <summary>
          <h3>Associated Materials</h3>
        </summary>
          <table class='related'>
            <thead>
              <tr>
                <th class='title' scope="col">Title</th>
                <th scope="col">Grades</th>
                <th scope='col'></th>
                <th scope='col'></th>
              </tr>
            </thead>
            <tbody class='child-rows'>
              {#each data.element.children as row,i}
                <tr class='child {row.path == view.path ? "selected" : "deselected"}'>
                  <td class='grow-cell'><a href="/teach/library/browse/{data.element.path}?view={row.path}">{#if row.locked}<span class='premium'><Fa icon={faBoltLightning} /></span>{/if}{row.title}</a></td>
                  <td class='centered'><Pill style={getGradeStyle(row)}>{row.gradesAbbr}</Pill></td>
                  <td><a class='open' href='/teach/library/browse/{row.path}'><Fa icon={faUpRightFromSquare} /></a></td>
                  <td><a class='close' href='/teach/library/browse/{data.element.path}'><Fa icon={faX} /></a></td>
                </tr>
              {/each}
            </tbody>
          </table>
        </details>
    </section>
    {/if}
    <section>
      <details open>
        <summary>
          <h3>Subjects & Standards</h3>
        </summary>
        <table>
          <colgroup>
            <col class='narrow'>
            <col>
          </colgroup>
          <thead>
            <tr>
              <td scop="col">Subject</td>
              <td scop="col">SOLs</td>
            </tr>
          </thead>
          <tbody>
            {#each data.element.subjects as subj}
              <tr>
                <td>{subj.title}</td>
                <td>
                  <div class='tags'>
                  {#if data.element.standards.filter((o) => o.subjectId == subj.id).length == 0}
                    <p>None explicitly referenced</p>
                  {/if}
                  {#each data.element.standards.filter((o) => o.subjectId == subj.id) as sol}
                    <Standard obj={sol} />
                  {/each}
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </details>
    </section>
    </div>
    <div class='info-button'>
      <a class='' href="?info={!panelOpen}"><Fa icon={panelOpen ? faChevronLeft : faChevronRight} /></a>
    </div>
  </aside>
  {@render document(view)}

</div>

<style lang='scss'>
  @use "$lib/styles/theme.scss";
  @use "$lib/styles/layout.scss";
  @media print {
    aside {
      display: none;
    }
    .element-view {
      overflow-y: scroll;
    }
    html, body, .doc, .doc-wrap, object, embed {
      height: auto !important;
      min-height: 100% !important;
      max-height: none !important;
      overflow: visible !important;
      overflow-y: visible !important;
      position: static !important;
    }

    .doc, .doc-wrap {
      display: block !important;
      margin: 0 !important;
      padding: 0 !important;
    }
  }
  .instructions {
    margin: 4rem auto;
    width: 38rem;
    a { width: 100%; }
  }

  .element-view {
    overflow-y: hidden;
    display: flex;
    flex-direction: row;
    align-items: stretch;
    height: 100%;
    & > * {
      flex: 1;
    }
  }
  .info {
    // @include layout.collapse;
    position: relative;
    overflow-y: scroll;
    &.open {
      min-width: 400px;
    }
    &.closed {
      max-width: 2rem;
      overflow: hidden;
    }
    section,header {
      margin: 0 2rem;
      margin-top: 2rem;
      margin-right: 4rem;
    }
  }
  .file {
    flex: 2 1;
    overflow-y: scroll;
    height: calc(100vh - 4rem);
  }
  .doc {
    background-color: whitesmoke;
    padding: 4rem;
    padding-top: 2rem;
    overflow-y: scroll;
    // height: calc(100vh - 4rem);
    flex: 2 1;
  }
  object, embed {
    margin: 0 0;
    width: 100%;
    height: 86vh;
    z-index: -99;

  }
  .stats {
    display: flex;
    flex-direction: row;
    font-size: 14pt;
    justify-content: flex-start;
    gap: 12px;
    * {
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      gap: 8px;
    }
  }
  .description {
    font-size: 14pt;
  }
  header {
    min-height: 7rem;
    padding-bottom: 1rem;
  }
  table {
    font-size: 12pt;
  }
  table.related {
    @import "$lib/styles/table";
    @include hoverable;
    margin-top: 1rem;
  }
  // tr:hover {
    // .open { visibility: visible; }
  // }
  .thumbnail {
    float: left;
    height: 7rem;
    margin: 0;
    margin-right: 2rem;
  }
  span.premium { color: theme.$premium-light; }
  .tags {
    p {
      font-style: italic;
    }
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    flex-wrap: wrap;
    gap: 4px;
  }
  a.close, a.open {
    visibility: hidden;
    padding: 0;
    whitespace: no-wrap;
  }
  .selected {
    background-color: whitesmoke;
    border: 4px solid theme.$highlight-blue;
    .close, .open { visibility: visible }
  }
  h3 {
    font-size: 18pt;
    font-weight: normal;
  }
  .lisc-wrap {
    margin-bottom: 3rem;
    margin-right: 3rem;
  }
  header .title {
    display: flex;
    flex-direction: row;
    gap: 8px;
    span, button {
      flex: 0 1;
    }
    button, [role='button'] {
      @include layout.null-button;
      color: lightgray;
      flex: 0 1;
      height: 1.5rem;
      position: relative;
      top: 4px;
    }
    h1 {
      font-size: 28pt;
      flex: 1;
    }
  }
  header {
    border-bottom: 4px solid #f5f5f5;
  }
  .description {
    margin-top: 2rem;
  }
  .subtitle {
    font-size: 14pt;
  }
  .info-button {
    // min-width: 586px;
    height: 100%;
    position: absolute;
    right: 0;
    top: 0;
    width: 2rem;
    background-color: white;
    font-size: 24px;
    & > a {
      position: fixed;
      display: flex;
      justify-content: center;
      align-items: center;
      top: 10%;
      color: lightgray;
      height: 90%;
      width: 2rem;
      border-left: 2px solid whitesmoke;
    }
  }
  .panel {
    position: relative;
    background-color: pink;
  }
  .child-rows td {
    padding: 12px 0;
    &.centered {
      text-align: center;
    }
    &.grow-cell {
      padding-left: 8px;
    }
  }
  details {
    @include layout.details;
    summary { padding-left: 1rem; }::after {
      left: -1rem;
    }
  }
  section.children {
    max-width: 1028px;
    margin-right: auto;
    margin-left: auto;
  }
</style>
