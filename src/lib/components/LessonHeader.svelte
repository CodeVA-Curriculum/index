<script lang='ts'>
  let { element } = $props()
  const subjString = getString(element.subjects)
  const gradeString = getString(element.grades)

  function getString(input) {
    let out = ""
    for(const o of input) {
      out += o.title + ", "
    }
    return out.substring(0, out.length-2)
  }
</script>

<header class='lesson-header'>
  <h1>{element.title}</h1>
  <div class='watermark'>
    <img src='/images/icon.png'>
  </div>
  <p class='subtitle'>{element.short}</p>
  <div class='stats'>
    <p>Duration: {element.duration ? element.duration + ' mins': 'Variable'}</p>
    <p>Grades: {element.gradesAbbr}</p>
    <p>Subject/Topic: {subjString}</p>
  </div>
</header>

<style lang='scss'>
  .lesson-header {
    position: relative;
    font-size: 90%;
  }
  h1 {
    max-width: calc(100% - 80px);
  }
  .stats {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    gap: 1rem;
    & > * {
      margin: 0;
      margin-right: auto;
      font-weight: bolder;
    }
    background-color: #f5f5f5;
    border-radius: 8px;
    padding: 4px 8px;
  }
  img {
    position: absolute;
    top: -44px;
    right: -44px;
    width: 120px;
    // filter: grayscale(100%);
    // opacity: 0.45;
  }
</style>
