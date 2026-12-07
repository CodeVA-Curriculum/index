<script lang='ts'>
  import License from '$lib/components/License.svelte'
  import PDF from '$lib/components/PDF.svelte'
  import Download from '$lib/components/Download.svelte'
  import Supporter from '$lib/components/Supporter.svelte'
  let { obj } = $props()
  const materials = JSON.parse(obj.materials)
</script>

{#snippet document(url)}
  <div id="pdf" class='doc-wrap'>
    <object type="application/pdf" data="{url}">
      <embed src="{url}" type="application/pdf" >
    </object>
  </div>
{/snippet}

<div class='doc'>
  <div class='markdown-lesson'>
    {@html obj.content}
  </div>
  <License element={obj} />
</div>

<div class='materials'>
  {#each materials as material}
    <div id={material.substring(material.lastIndexOf('/')+1)}>
      {@render document(material)}
    </div>
  {/each}
</div>

<style lang='scss'>
  @use "$lib/styles/theme.scss";
  $PAGE_MARGIN: 3rem;
  .materials {
    width: 1028px;
    margin: 0 auto;
    
  }
  .doc {
    width: 1028px;
    margin: 0 auto;
    background-color: white;
    padding: $PAGE_MARGIN;
    box-shadow: 
    0 1px 3px rgba(0, 0, 0, 0.05),   /* Sharp edge shadow */
    0 4px 12px rgba(0, 0, 0, 0.05),  /* Soft mid-distance shadow */
    0 12px 24px rgba(0, 0, 0, 0.03); /* Deep ambient fade */

    border: 1px solid rgba(0, 0, 0, 0.13);
    
  }
  .markdown-lesson {
    font-size: 90%;
  }
  .markdown-lesson :global(.outline blockquote) {
    background-color: theme.$gold;
    padding: 8px;
  }
  .markdown-lesson :global(.outline tbody *) {
    vertical-align:top;
  }
  .markdown-lesson :global(.outline * div.note) {
      padding: 12px;
      background-color: theme.$light-green;
      line-height: 1.25rem;
  }
  .markdown-lesson :global(.outline * div.note > *) {
    margin-bottom: 10px;
  }
  .markdown-lesson :global(.outline td) {
    padding-bottom: 2rem;
  }
  .markdown-lesson :global(code) {
    font-size: 10pt;
    white-space: nowrap;
  }
  .markdown-lesson :global(ol), .markdown-lesson :global(ul) {
    margin: 0;
  }
  .markdown-lesson :global(blockquote) {
    padding: 0;
    padding-left: 1rem;
  }
  .doc-wrap {
    width: 100%;
    margin: 2rem 0;
    // height: 128vh;
    aspect-ratio: 8.5 / 11;
  }
  object, embed {
    margin: 0 0;
    width: 100%;
    z-index: -99;
    aspect-ratio: 8.5 / 11;
    // height: 128vh;
  }
</style>
