<script lang='ts'>
  import License from '$lib/components/License.svelte'
  import PDF from '$lib/components/PDF.svelte'
  import { faPrint } from '@fortawesome/free-solid-svg-icons'
  import Fa from 'svelte-fa'
  import Download from '$lib/components/Download.svelte'
  import Supporter from '$lib/components/Supporter.svelte'
  import OutlineNote from '$lib/components/OutlineNote.svelte'
  import LessonHeader from '$lib/components/LessonHeader.svelte'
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

<div class='buttons'>
  <button onclick={window.print()}><span><Fa icon={faPrint} /></span>Print</button>
</div>
<div class='doc'>
  <LessonHeader element={obj} />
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
  @use "$lib/styles/layout.scss";
  $PAGE_MARGIN: 3rem;
  $MAX_WIDTH: 1028px;
  .materials {
    width: $MAX_WIDTH;
    margin: 0 auto;
    
  }
  .doc {
    max-width: $MAX_WIDTH;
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
  .markdown-lesson :global(.headingWrapper blockquote) {
    background-color: whitesmoke;
    padding: 0.5rem 1rem;
    padding-top: 0.75rem;
  }
  .markdown-lesson :global(.headingWrapper.h3Wrapper blockquote) {
    padding: 8px 16px;
    background-color: theme.$gold;
    margin: 0;
  }
  .markdown-lesson :global(.headingWrapper blockquote *) {
    margin: 8px 0;
  }
  .markdown-lesson :global(.headingWrapper.h3Wrapper p) {
    margin: 0;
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
  .markdown-lesson :global(section.h0Wrapper) {
    margin-top: 2rem;
  }
  .markdown-lesson :global(.h2Wrapper) {
    break-before: page;
    break-after: always;
  }
  .markdown-lesson :global(h2) {
    padding-bottom: 0.75rem;
    border-bottom: 4px solid whitesmoke;
    margin-top: 2rem;
    font-size: 20pt;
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
    position: relative;
    left: -4px;
  }
  .markdown-lesson :global(.h3Wrapper.headingWrapper) {
    display: grid;
    grid-template-columns: 1fr auto;
    margin-bottom: 2rem;
    gap: 8px;
    margin-left: 4px;
  }
  .markdown-lesson :global(.h3Wrapper *) {
    grid-column: 1;
  }
  .markdown-lesson :global(.h3Wrapper .note) {
    grid-column: 2;
    padding: 8px 16px;
    min-width: 10rem;
    background-color: theme.$light-green;
    border-radius: 8px;
    margin-right: 4px;
  }
  .markdown-lesson :global(.h3Wrapper .note *) {
    margin: 0;
  }
  
  
  .doc-wrap {
    width: 100%;
    margin: 0;
    // height: 128vh;
    aspect-ratio: 8.5 / 11;
  }
  object, embed {
    margin: 0 0;
    width: 100%;
    z-index: -99;
    aspect-ratio: 8.5 / 11;
  }
  .buttons {
    max-width: $MAX_WIDTH;
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    margin: 0 auto;
    gap: 12px;
     button {
       @include layout.icon;
      flex: 0 1;
      background-color: transparent;
      border: 1px solid theme.$text;
      color: theme.$text;
      font-size: 14pt;
      padding: 6px 12px;
      padding-top: 8px;
      margin: 12px 0;
      &:hover {
        background-color: white;
      }
    }
  }
  @media print {
  /* 1. Target the body and any major container wrappers */
    html, body, .doc, .doc-wrap {
      height: auto !important;
      min-height: 100% !important;
      overflow-y: visible !important;
      position: static !important;
      width: 8.5in;
    }
    .doc-wrap {
      margin: 0;
      padding: 0;
      break-before: page;
    }

    .doc {
      display: block !important;
      margin: 0;
    }
    .buttons { display: none; }

  }
</style>
