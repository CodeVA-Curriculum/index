<script lang='ts'>
  let { prompt="Select...",  children } = $props()
</script>

{#snippet item(name)}
  <li>
    <label>
      <input type='checkbox' name={item}>
    </label>
  </li>
{/snippet}

<details class="dropdown">
  <summary>
    {prompt}
  </summary>
  <ul>
    <li></li>
  </ul>
</details>
