<script lang='ts'>
  import Fa from 'svelte-fa'
  import LogInButton from '$lib/components/LogInButton.svelte'
  import { faBoltLightning } from '@fortawesome/free-solid-svg-icons'
  let { obj, user=null, session=null, children, close } = $props()
  let va = false

</script>

{#snippet requiresPurchase()}
  <header>
    <h1><span class='picon'><Fa icon={faBoltLightning} size="1x" /></span>Purchase Access to this Resource!</h1>
  </header>
  <p><i><a href="/teach/library/browse/{obj.path}">{obj.title}</a></i> is available to paid subscribers{va ? " and Virginia educators" : ""}. If you'd like more information about this lesson or our other resources before purchasing access, please contact us so we can help!</p>
  <p>We have many resources available for free. <a href="/teach/library/search">Click this link to browse them!</p>
  <footer>
    <a href="TODO" class='pbutton' role="button">Purchase Access</a>
    <a href="/account/login" class='secondary' role="button">Log In</a>
    <a href="https://codevirginia.org" class="secondary" role="button">Contact Us</a>
  </footer>
{/snippet}

{#snippet requiresSignIn()}
  <header>
    <h1>Sign In to View this Resource!</h1>
  </header>
  <p><i><a href="/teach/library/browse/{obj.path}">{obj.title}</a></i> is available to signed-in users. To make a free account, <a href="https://portal.codevirginia.org/">visit the CodeVA Professional Learning Portal</a>. If you already have an account or have been given an access code, click the button below to log in:</p>
  <LogInButton user={user} session={session}/>
{/snippet}

<article>
  {#if obj.locked}
    {@render requiresPurchase()}
  {:else if !session}
    {@render requiresSignIn()}
  {:else}
    {@render children?.()}
  {/if}
</article>

<style lang='scss'>
  @use "$lib/styles/theme.scss";
  h1 {
    font-size: 18pt;
    margin: 0;
  }
  .picon {
    margin-right: 12px;
    color: theme.$premium-light;
  }
  .pbutton {
    background-color: theme.$premium-light;
    border-color: transparent;
  }
</style>
