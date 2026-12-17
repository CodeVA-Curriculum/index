import type { PageServerLoad } from './$types';
import { getProjectRelations, getNodeRelations } from '$lib/server/db'
import { db } from '$lib/server/db/index'
import { eq, and, inArray } from 'drizzle-orm'
import * as schema from '$lib/server/db/schema'
import { error } from 'svelte'
import { getGuideFromParam } from '$lib/server/db/utils'
// Construct the map and load it in
export const load: PageServerLoad= async ({ locals, params, parent, url }) => {
  const { guide } = await parent();
  let searchPath = url.toString().substring(url.toString().indexOf("/learn/")+"/learn/".length)
  // searchPath = searchPath.substring(0, searchPath.indexOf("?") ? searchPath.indexOf("?") : searchPath.length)
  if(url.searchParams.get("view")) {
    searchPath = searchPath.substring(0, searchPath.indexOf("?"))
  }
  let results = []
  let elType:string
  if(params.path.includes("projects") && params.path.includes('index.md')) {
    // search for a project
    // results = await db.select().from(schema.project).where(and(
    //   eq(schema.project.guide, guide.id),
    //   eq(schema.project.path, searchPath)
    // ))
    results = await db.query.project.findMany({
      with: await getProjectRelations(locals.user?.id),
      where: { guide: guide.id, path: searchPath }
    })
    elType = "project"
  } else {
    // search for a Node
    // results = await db.select().from(schema.node).where(and(
    //   eq(schema.node.guide, guide.id),
    //   eq(schema.node.path, searchPath)
    // ))
    results = await db.query.node.findMany({
       with: getNodeRelations(locals.user?.id),
       where: {
         guide: guide.id,
         path: searchPath
       }   
    })
    elType = "node"
  }
  if(results.length == 0) {
    throw new Error(404, "File not found!")
  }
  const element:Node|Project = results[0]
  // Do project stuff if needed
  if(elType == "project") {
    const project = await db.query.project.findFirst({
      with: getProjectRelations(locals.user?.id),
      where: {
        id: element.id
      }
    })

    // this needs to return enough stuff to make a map, and a project.

    // Get edges based on nodes for this route
    let res = await db.select().from(schema.nodeToNodeGroup).leftJoin(schema.node, eq(schema.node.id, schema.nodeToNodeGroup.nodeId)).leftJoin(schema.nodeGroup, eq(schema.nodeGroup.id, schema.nodeToNodeGroup.groupId)).where(eq(project.id, schema.nodeToNodeGroup.projectId))
    console.log(`Found ${res.length} res in project ${project.path}`)


    // use this info to put the nodes in the right order
    for(const group of project.nodeGroups) {
      group.nodes.sort((a,b) => {
        const [ aObj ] = res.filter((o) => o.node.id == a.id )
        const [ bObj ] = res.filter((o) => o.node.id == b.id)
        return aObj.node_to_group.index - bObj.node_to_group.index
      })
    }
    
    let nodes = []
    for(const r of res) {
      nodes.push(r.node.id)
    }
    nodes = await db.query.node.findMany({
      with: getNodeRelations(locals.user?.id),
      where: {
        id: { in: nodes }
      }
    })
    let edges = await db.query.edge.findMany({
      with: {
        toNode: { projects: true },
        fromNode: { projects: true }
      },
      where: {
       AND:[ { toNode: { projects: { id: project.id }}}, { fromNode: { projects: { id: project.id } } }]
      }
    })
    
    // build edges between nodeGroups

    for(let i=1;i<project.nodeGroups.length;i ++) {
      const previousGroupNodes = project.nodeGroups[i-1].nodes
      const node0 = previousGroupNodes[previousGroupNodes.length-1]
      const node1 = project.nodeGroups[i].nodes[0]
      let [newEdge] = await db.query.edge.findMany({
        with: { toNode: true, fromNode: true},
        where: {
          OR: [ { from: node0.id , to: node1.id}, { from: node1.id, to: node0.id} ]
        }
      })
      if(!newEdge) { console.log(`Could not make edge between ${node0.path} and ${node1.path}`)} else {
      edges.push(newEdge)
      }
    } 
    return {
      map: {
        edges: [...edges],
        nodes: [...nodes],
        projects: [ project ]
      },
      project: project,
      type: "project"
    }
  }

  // node page
	return {
	  node: results[0],
	  type: elType
	};
};
