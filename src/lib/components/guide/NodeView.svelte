<script lang='ts'>
  import LockedElementCTAModal from '$lib/components/LockedElementCTAModal.svelte'
  import { Project } from '$lib/components/guide/Project.svelte'
  import QuickTake from '$lib/components/guide/QuickTake.svelte'
  import DetailsIcons from '$lib/components/guide/DetailsIcons.svelte'
  import { ElementType } from '$lib/components/guide/DetailsIcons.svelte'
  import PracticeQuestion from '$lib/components/guide/PracticeQuestion.svelte'
  import Video from '$lib/components/Video.svelte'
 import CodeAndImage from '$lib/components/guide/CodeAndImage.svelte'
 import CodeAndTerminal from '$lib/components/CodeAndTerminal.svelte'
  let { obj, eltype=1, user, session } = $props()
</script>
<div class='nodeview'>
    <header>
      {#if obj.db.video && session}
      <div class='video-wrap'>
        <Video id={obj.db.video} />
      </div>
      {/if}
      <div class='info'>
        <h1>{obj.db.title}</h1>
        <DetailsIcons eltype={obj instanceof Project ? 0 : 1} obj={obj} />
        <p>{obj.db.long}</p>
      </div>
    </header>
    {#if obj.db.quickTake && obj.db.quickTake.length > 0 && session}
    <QuickTake boxed content={obj.db.quickTake} />
    {/if}
    <hr>
    <LockedElementCTAModal obj={obj.db} user={user} session={session}>
    <main>
      <section>
        {@html obj.db.content}
      </section>
    </main>
  </LockedElementCTAModal>
</div>
<style lang='scss'>
  main {
    margin-top: 4rem;
    max-width: 786px;
  }
  :global(main > section blockquote > p) {
    padding: 12px;
    margin: 0;
  }
  :global(main > section blockquote) {
    padding: 0 1rem;
    background-color: #f5f5f5;
  }
  .info > p {
    margin-top: 1rem;
  }
  .nodeview{
    margin: 0 auto;
    margin-left: 0;
  }
  .nodeview > header {
    margin-top: 3rem;
    display: flex;
    gap: 3rem;
    flex-direction: row;
    & > * {
      flex: 1;
    }
  }
  .video-wrap {
    display: flex;
    padding: 0;
    flex: 1;
    height: 12rem;
  }
</style>
