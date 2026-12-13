<script lang='ts'>
  import License from '$lib/components/License.svelte'
  import PDF from '$lib/components/PDF.svelte'
  import Download from '$lib/components/Download.svelte'
  import Supporter from '$lib/components/Supporter.svelte'
  import OutlineNote from '$lib/components/OutlineNote.svelte'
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
    max-width: 1028px;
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
  .markdown-lesson :global(section .headingWrapper) {
    margin: 0;
    padding: 0;
  }
  .markdown-lesson :global(.outline blockquote) {
    background-color: theme.$gold;
    padding: 8px;
  }
  .markdown-lesson :global(.outline-note) {
    background-color: theme.$light-green;
    padding: 8px;
    min-width: 142px;
    max-width: 40%;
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
  .markdown-lesson :global(h2) {
    padding-bottom: 0.75rem;
    border-bottom: 4px solid whitesmoke;
  }
  .markdown-lesson :global(.h3Wrapper h3) {
    font-size: 16pt;
    border-radius: 8px;
    background-color: whitesmoke;
    grid-column: span 2;
    padding: 4px 8px;
    font-weight: bolder;
    font-family: Calibri;
    margin-bottom: 12px;
  }
  .markdown-lesson :global(.h3Wrapper.headingWrapper) {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-auto-flow: dense;
    margin-bottom: 2rem;
    gap: 8px;
  }
  .markdown-lesson :global(.h3Wrapper *) {
    grid-column: 1;
  }
  .markdown-lesson :global(.h3Wrapper .note) {
    grid-column: 2;
    padding: 12px;
    min-width: 10rem;
    background-color: theme.$light-green;
    border-radius: 8px;
  }
  .markdown-lesson :global(.h3Wrapper .note *) {
    margin: 0;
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
