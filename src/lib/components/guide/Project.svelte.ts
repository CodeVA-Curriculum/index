import type { Project as DbProject } from '$lib/server/db/schema'
import type { Map } from "./Map.svelte"
import type { Node } from './Node.svelte'
import { Edge, getEdgeBetween } from './Edge.svelte'
import { NodeInGroup } from './Node.svelte'

interface Input {
  nodeGroups:object,
  nodes:Node[], // global Map level so we can get responsive objects
  edges:any[]   // same. I guess to render a project we need a Map first
}

export class Project {
  db:DbProject
  groupsPathMap = {}
  title:string = "No title!"
  x:number; y:number
  short:string = "No description provided!"
  difficulty:integer = 0
  complete:boolean = $state(false)
  edges:Set = new Set() // this set references the memory locations of the edges from the global map 
  nodeMask:boolean[] = []
  nodeGroups:Group[] = []
  highlighted = $state(false)
  groups:number = -1
  groupPos = $state(0)
  nodePos = $state(0)
  selected = $state(false)
  icon = $state(false)
  nextNode = $state()
  lastNode = $state()
  width:number; height:number
  size = 0
  // need live nodes and edges before building reactive Project
  constructor(i:Input, elementsByPath:any, allEdges:Edge[]) {
    let optionalNodes = new Set()
    this.locked = i.locked
    this.db = i
    this.title = i.title
    this.short = i.short
    this.difficulty = i.difficulty
    this.complete = i.status?.length > 0 ? i.status[0].complete : false 


    // build node groups and edges
    for(const g of i.nodeGroups) {
      let group = new Group(g, i.pivot, elementsByPath)
      group.addEdges(allEdges, i.pivot, elementsByPath)
      optionalNodes = optionalNodes.union(group.optionalNodes)
      const paths = group.getPaths()
      this.size += paths.length
      this.nodeGroups.push(group)
      for(const path of paths) {
        this.groupsPathMap[path] = this.nodeGroups.length-1
      }
    }

    // build edges between node groups
    let ends = new Set()
    for(let i=0;i<this.nodeGroups.length;i++) {
      const res = this.nodeGroups[i].getEnds()
      for(const r of res) {
        ends.add(r)
      }
    }
    for(const node1 of ends) {
      for(const node2 of ends) {
        let e = getEdgeBetween(node1, node2, allEdges)
        let g = this.getGroupByPath(node1.db.path)
        if(e) {
          const edge = new Edge(e.db, elementsByPath)
          edge.optional = optionalNodes.has(edge.to.db.id) || optionalNodes.has(edge.from.db.id)
          g.edges.push(edge)
          console.log(`Added new edge between ${edge.to.db.path} and ${edge.from.db.path}. Optional: ${edge.optional}`)
        }
      }
    }
    
    // Find center
    let { x, y, width, height } = this.findCenter()
    this.x = x; this.y = y
    this.width = width; this.height = height
    // console.log(`Found center for ${this.db.path} at ${x}, ${y}`)
    console.log(this)

  }
  getEdgeOptional(edge:Edge):boolean {
    const node1 = edge.to
    const node2 = edge.from
    const toGroup = this.getGroupByPath(node1.db.path)
    const fromGroup = this.getGroupByPath(node2.db.path)
    return toGroup.optionalNodes.has(node1.db.id) || fromGroup.optionalNodes.has(node2.db.id)
  }
  getPins():Node[2] {
    return [ this.nextNode, this.lastNode ]
  }
  private findCenter() {
    let minX = 0; let minY = 0; let maxX = 0; let maxY = 0;
    for(const g of this.nodeGroups) {
      for(const node of g.nodes) {
        minX = node.x < minX ? node.x : minX
        minY = node.y < minY ? node.y : minY
        maxX = node.x > maxX ? node.x : maxX
        maxY = node.y > maxY ? node.y : maxY
      }
    }
    return {
      x: minX + (maxX - minX)/2,
      y: minY + (maxY - minY)/2,
      width: Math.abs(maxX) - Math.abs(minX),
      height: Math.abs(maxY)- Math.abs(minY),
      
    }
  }
  getCompletePercent() {
    let complete= 0
    const nodes = this.getNodes()
    for(const node of nodes) {
      complete += node.complete ? 1 : 0
    }
    return Math.round(complete / nodes.length * 100)
  }
  highlight() {
    this.highlighted = true
    for(const g of this.nodeGroups) {
      g.highlight()
    }
  }
  dehighlight() {
    this.highlighted = false
    for(const g of this.nodeGroups) {
      g.dehighlight()
    }
  }
  toggleComplete() { this.complete = !this.complete }
  markComplete() { this.complete = true }
  setup(p5) {
    // Find initial start/end pin locations
    this.nextNode = this.nodeGroups[0].nodes[0]
    this.lastNode = this.nodeGroups[this.nodeGroups.length-1].nodes[this.nodeGroups[this.nodeGroups.length-1].nodes.length-1]

    for(const g of this.nodeGroups) {
      g.setup(p5)
    }

      p5.loadImage('/trail-guides/'+this.db.path.replace('index.md', 'icon.png'))
        .catch((err) => {
          console.log("Could not load image for", this.db.path)
        }).then((img) => {
          this.icon = img
          console.log("Loaded project image", this.db.path)
          console.log(this.getNodes())
          for(const node of this.getNodes()) {
            if(node.db.type == 'cache') {
              console.log("Applying icon to", node.db.path)
              node.icon = img
            }
          }
        })

  }
  draw(p5){
    if(this.highlighted) {
      for(const g of this.nodeGroups) {
        g.draw(p5, this.locked)
      }
    }
  }
  getNodes() {
    let nodes = []
    for(const g of this.nodeGroups) {
      nodes = [...nodes, ...g.getNodes()]
    }
    return nodes
  }
  getNext(path = "default") {
    if(path == "default") { return [ ...this.nodeGroups[0].getNext(path) ] }
    const group = this.getGroupByPath(path)
    const res = group.getNext(path)
    if(res && res.length > 0) {
      return res
    } else {
      // the next node is in a subsequent group
      const otherGroups = this.nodeGroups.filter((g) => g.title != group.title)
      let nextNodes = []
      for(const g of otherGroups) {
        let n = g.getNext()
        nextNodes = [...nextNodes, ...n]
      }
      return nextNodes
    }
  }
  getPrevious(path="default") {
    if(path=="default") { return null}
    const group = this.getGroupByPath(path)
    const res = group.getPrevious(path)
    if(res) {
      return res
    } else {
      const groupIndex = this.nodeGroups.findIndex((g) => g.title == group.title) - 1
      const prevGroup = groupIndex >= 0 ? this.nodeGroups[groupIndex] : this.nodeGroups[0]
      const lastIndex = prevGroup.nodes.length - 1
      return groupIndex >= 0 ? prevGroup.nodes[lastIndex].db.path : null
    }
  }
  getGroupByPath(path:string) {
    return this.nodeGroups[this.groupsPathMap[path]]
  }
  getGroupNodeCount() {
    let groupsCount = this.nodeGroups.length
    let nodesCount = 0
    for(const g of this.nodeGroups) {
      nodesCount += g.nodes.length
    }
    return {
      groups: groupsCount,
      nodes: nodesCount
    }
  }
  toggleSelected() {
    this.selected = !this.selected
    this.setSelect(this.selected)
  }
  setSelect(status:boolean) {
    console.log(`Setting status of project ${this.db.title} to ${status}`)
    this.selected = status
    if(status) { this.highlight() } else { this.dehighlight() }
  }
}

class Group {
  title:string = "$none"
  nodes:Node[] = []
  nodeMask:boolean = []
  edges:Edge[] = []
  optionalNodes = new Set()
  x = 0; y = 0
  constructor(db:any, order:string[], elementsByPath:any) {
    this.title = db.alias
    const groupOrder = order.sort((a,b) => a.groupId == b.groupId ? a.index - b.index : a.groupId - b.groupId ).filter((o) => o.groupId == db.id)
    for(const c of groupOrder) {
      let node = (db.nodes.filter((o) => o.id == c.nodeId))[0]
      this.nodes.push(elementsByPath[node.path])
      if(c.optional) { this.optionalNodes.add(c.nodeId) }
    }
  }
  setup(p5, icon) {
    for(const e of this.edges) {
      e.setup(p5)
    }
  }
  draw(p5, locked=false) {
    for(let i=0;i<this.edges.length;i++) {
      const e = this.edges[i]
      e.projectDraw(p5, locked, e.optional, true)
    }
  }
  getNodes() {
    return this.nodes
  }
  getPaths() {
    let paths = []
    for(const n of this.nodes) {
      paths.push(n.db.path)
    }
    return paths
  }
  getEnds() {
    let res = []
    for(let i=0;i<this.nodes.length;i++) {
      res.push(this.nodes[i])
      if(this.optionalNodes.has(this.nodes[i].db.id)) {
        break  
      }
    }
    for(let i=this.nodes.length-1;i>-1;i--) {
      res.push(this.nodes[i])
      if(this.optionalNodes.has(this.nodes[i].db.id)) {
        break  
      }
    }
    return res
  }
  getNext(path = "default") {
    let s = []
    let searchPath = path
    if(searchPath == "default") {
        let result = [ {
        path: this.nodes[0].db.path,
        title: this.nodes[0].db.title,
        optional: this.optionalNodes.has(this.nodes[0].db.id)
      } ]
      if(result[0].optional) {
        for(let i=1;i<this.nodes.length;i++) {
          result.push({
            path: this.nodes[i].path,
            title: this.nodes[i].db.title,
            optional: this.optionalNodes.has(this.nodes[i].db.id)
          })
          if(this.optionalNodes.has(this.nodes[0].db.id)) {
            break
          }
        }
      }
      return result
    }
    let pos = this.nodes.findIndex((n) => n.db.path == path)
    for(let i=pos+1;i<this.nodes.length;i++) {
      const status = this.optionalNodes.has(this.nodes[i].db.id)
      s.push({
        path: this.nodes[i].db.path,
        title: this.nodes[i].db.title,
        optional: status
      })
      if(!status) {
        break
      }
    }
    return s
  }
  getPrevious(path = "default") {
    let s = []
    if(path == "default") { return null }
    let pos = this.nodes.findIndex((n) => n.db.path == path)
    if(pos > 0) { return this.nodes[pos-1].db.path } else {
      // the node is the first one in the group
      return null
    }
  }
  addEdges(edges:Edge[], order:object, elementsByPath:any) {
    // TODO: Find the edge between each consecutive node in `this.nodes` and add it to `this.edges`
    let ids:number[] = []
    for(const node of this.nodes) {
      ids.push(node.db.id)
    }
    const e = edges.filter((o) => ids.includes(o.to.db.id) && ids.includes(o.from.db.id) && Math.abs(ids.indexOf(o.from.db.id) - ids.indexOf(o.to.db.id)) == 1)
    // console.log(`Found ${e.length} edges for group ${this.title} in project ${parent.path}`)
    for(const edgeObj of e) {
      const o = new Edge(edgeObj.db, elementsByPath)
      o.optional = this.optionalNodes.has(o.to.db.id) || this.optionalNodes.has(o.from.db.id)
      this.edges.push(o)
    }
    // add edges between non-optional nodes
    let pairs = []
    let lastFalse:number = 0
    let inCut:boolean = false
    for(let i=0;i<this.nodes.length;i++) {
      const n = this.nodes[i]
      inCut = this.optionalNodes.has(n.db.id)
      if(!inCut && i-lastFalse > 1) {
        // console.log(`Need edge between ${i} and ${lastFalse}`)
        const e = getEdgeBetween(this.nodes[i], this.nodes[lastFalse], edges)
        // const e = edges.filter((o) => (o.to.db.id == this.nodes[i].db.id && o.from.db.id == this.nodes[lastFalse].db.id) || (o.from.db.id == this.nodes[lastFalse].db.id && o.to.db.id == this.nodes[i].db.id))[0]
        // console.log(`Found ${e.length} edges to base new Edge off of`)
        if(e) {
        const o = new Edge(e.db, elementsByPath)
        o.optional = false
        this.edges.push(o)
        } else {
          console.log("Failed to make edge between " + this.nodes[i].db.title+ " and " + this.nodes[lastFalse].db.title)
        }
      }
      if(!inCut) { lastFalse = i}
    }
  }
  highlight() {
    for(const n of this.nodes) {
      n.highlighted= true
    }
    for(const e of this.edges) {
      e.highlighted = true
    }
  }
  dehighlight() {
    for(const n of this.nodes) {
      n.highlighted = false
    }
    for(const e of this.edges) {
      e.highlighted = false
    }
  }
}

export function drawPin(p5, node ) {
  const pinLength = node.width
  const pinHeight = node.width
  const pinWidth = node.width/3 * 2
  p5.push()
  p5.applyMatrix(1, 0, 0, 1, node.x, node.y);
  p5.rotate(.25)
  p5.noStroke()
  p5.fill('gray')
  p5.rect(0-10, 0-pinLength, 20, 200)
  p5.fill("#75bc4a")
  p5.rect(0-node.width/2,0-pinLength,node.width, 50, 20)
  p5.rect(0-node.width/2,0-pinLength-pinHeight,node.width, 50, 20)
  p5.rect(-1-pinWidth/2,0-node.width*2,pinWidth, pinHeight+2)
  p5.pop()
}
