<script lang='ts'>
  import { drawPin } from '$lib/components/guide/Project.svelte'
  import Legend from '$lib/components/guide/Legend.svelte'
  import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
  import { makeShadow, getCompleteImage } from '$lib/components/guide/Node.svelte.ts'
  import { untrack } from 'svelte'
  import P5 from './P5.svelte'
  import { goto } from '$app/navigation'
  import { page} from '$app/state'
  import type { Node } from './Node.svelte'
  import type { Project } from './Project.svelte'
  import { Cursor } from './Cursor.svelte'
  import { Camera } from './Camera.svelte'

  let {  legend=false,startPath,  hoverList = $bindable([]), selected = $bindable([]), elementsByPath, nodes, edges, projects, interact, width=0, height=0, map } = $props()
  let instance = $state()
  let tick = 0
  let oldList = $state([])
  let project = $derived(map.projects[0])
  let view = $derived(page.url.searchParams.get('view'))

  let cursor:Cursor
  let camera:Camera 
  let startImage:any
  let font:any
  const HIGHLIGHT_COLOR = "#22A5E6"
  let locationDot;

  let sketch = (p5:any) => {
    p5.setup = async () => {
      locationDot = await p5.loadImage('/images/location.png')
      p5.createCanvas(width, height)
      // selectOffset = -p5.displayWidth/12
      // p5.imageMode(p5.CENTER)
      camera = new Camera(p5, 1)
      camera.setCenter(0.5)
      cursor = new Cursor()
      map.setup(camera)
      project.setup(p5)
      // font = await p5.loadFont('/fonts/calibri-regular.ttf')
      const completeImage = getCompleteImage(p5, 200, 200)      
      // startImage = p5.createGraphics(200, sh)
      // startImage.textSize(28)
      // startImage.textWrap('WORD')
      // startImage.textAlign(p5.CENTER, p5.CENTER)


      for(const node of nodes) {
        node.setup(p5)
        node.completeImage = completeImage
      }

      // console.log(`Map center is at ${map.centerX}, ${map.centerY}`)
      // if(!view) {
      //   // camera.zoom({x: camera.ix, y: camera.iy}, 1, true)
      // } else if(map.elementsByPath[view]){
      //   const el = map.elementsByPath[view]
      //   const loc = camera.getScreenCoords(map.elementsByPath[view])
      //   camera.moveCenterTo(el.x, el.y)
      //   let z = map.elementsByPath[view].nodeGroups ? 0.25 : 1
      //   camera.zoom({x: camera.ix, y: camera.iy}, z, true)
      // }

      camera.moveCenterTo(project.x+width*0.25, project.y-height)
      // find zoom factor to show entire project
      const scaleY = Math.abs(height/(project.height*1.75))
      const scaleX = Math.abs(width/(project.width*2))
      const zoomScale = scaleX < scaleY ? scaleX : scaleY

      camera.zoom({x: camera.ix, y: camera.iy}, zoomScale, true)
      for(const edge of edges) {
        edge.setup(p5)
      }
      // for(const project of projects) {
      project.setup(p5)
      // project.setSelect(true)
      // }
      p5.textSize(28)
      p5.textWrap('WORD')
      p5.textAlign(p5.CENTER, p5.CENTER)
    }
    p5.draw = () => {
      tick++
      p5.background(255);
      camera.display(p5, () => {
        // project.draw(p5)
        const pins = project.getPins()

        p5.imageMode(p5.CENTER)
        p5.push()
        for(const edge of edges) {
          edge.projectDraw(p5, false, project.getEdgeOptional(edge), false)
        }
        p5.pop()
        p5.push()
        p5.strokeWeight(24)
        for(const node of nodes) {
          const hovering = cursor.over(node)
          const radius = view == node.db.path ? 256: node.radius.get() / 1.5
          const fill = view == node.db.path || hovering ? '#cfedff' : 255
          p5.stroke(HIGHLIGHT_COLOR)
          p5.fill(fill)
          p5.stroke(view == node.db.path ? HIGHLIGHT_COLOR : 0)
          p5.circle(node.x, node.y, radius)
          if(view == node.db.path) {
            // draw location dot
            p5.image(locationDot, node.x, node.y-240, 300, 300)
            p5.strokeWeight(40)
            p5.stroke(255)
            p5.fill(0)
            p5.textSize(100)
            p5.text("You are here", node.x, node.y)
          }
        }
        p5.pop()
        cursor.update(p5, camera.matrix)
        // for(const node of nodes) {
        //   // turn off orphaned selected nodes
        //   if(selected.length > 0 && view != node.db.path) { node.setSelect(false) }
        //   const hovering = cursor.over(node)
        //   node.setHover(hovering)
        //   node.draw(p5)
        //   if(startPath == node.db.path) {
        //     startNode = node
        //   }
        //   if(node.db.path == startPath && !node.complete) {
        //     let offsetY = Math.abs((tick/3) % 30 - 15)
        //   }
        // }
        // cursor.update(p5, camera.matrix)
        if(pins.length > 0) {
          for(const node of pins) {
            if(view != node.db.path) {
              drawPin(p5, node)
            }
          }
        }
      })
      // if(startNode && !startNode.complete && pins.length == 0 && selected.length == 0) {
      //   const {x,y}= camera.getScreenCoords({x: startNode.x, y: startNode.y-startNode.radius.get()/2}, 0)
      //   const size = camera.transform.scale < 1 ? 30 : camera.transform.scale * 30
      //   let offsetY = 0
      //   if(startNode.db.path == startPath && !startNode.complete) {
      //     offsetY = Math.abs((tick/3) % 30 - 15)
      //   }
      //   p5.push()
      //   p5.fill("#000")
      //   p5.stroke(0)
      //   p5.strokeWeight(5)
      //   p5.triangle(x-size,y-size*2+offsetY, x+size,y-size*2+offsetY, x, y+offsetY)
      //   p5.circle(x, y-size*2+offsetY, size*2.2)
      //   p5.strokeWeight(0)
      //   p5.fill(255)
      //   p5.textSize(size*0.65)
      //   p5.text("Start Here", x-(size*2.2)/2, y-size*2 + offsetY, size*2.2)
      //   p5.pop()
      // }
      const offsetCoords = cursor.getDrag(p5)
      if(interact) { 
        camera.offsetTransform(offsetCoords)
      }
    }
    p5.mouseClicked = () => {
      if(!interact || !camera || !cursor) { return }
      console.log(`Camera Location: ${camera.ix}, ${camera.iy}`)
      // console.log("Click!")
      const hoveredNodes = cursor.getHovered()
      if(hoveredNodes.length > 0) {
        const {status,obj}= hoveredNodes[0].toggleSelect()
        selected = []
        if(status) {
          // Write to url
          goto("?view="+obj.db.path)
        } else {
          // zoom out & deselect
          // camera.zoom({x:camera.ix, y:camera.iy}, 0.5, true)
          // Write to url
          goto('?')
        }
      }
    }
  }
</script>
<div class='map-wrap'>
  <P5 bind:this={instance} sketch={sketch} />
</div>
