<script lang='ts'>
  import { dashboardURL } from '$lib'
  let { data, children } = $props()
</script>
<div class='account'>
{#if data.user && data.session}
<aside>
  <nav>
    <p>Account Settings</p>
    <hr>
    <ul>
      <li><a href='/account'>Manage Library Access</a></li>
      {#if data.user.email}
      <li><a href="https://portal.codevirginia.org/auth/login" target="_blank">Manage Your PD Account</a></li>
      {/if}
      <li>
        <form method="POST" action='/account?/logout'>
          <button>Sign Out</button>
        </form>
      </li>
    </ul>
  </nav>
</aside>
{/if}
<div class='container'>
  {@render children() }
</div>
</div>
<style lang='scss'>
.account {
  display: grid;
  grid-template-columns: auto auto auto;
}
  aside {
    margin-right: 3rem;
    height: 100%;
    border-right: 4px solid whitesmoke;
    overflow-y: hidden;
    max-width: 18rem;
    padding: 2rem;
    gap: 1rem;
  }
</style>
