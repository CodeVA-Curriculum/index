import { loadNodesForGuide } from '$lib/server/db'
import { getLocked } from '$lib/server/productsKey'
import type {PageLoad} from './$types'
import { getProjectRelations } from '$lib/server/db'
import { Project } from '$lib/components/guide/Project.svelte.ts'
import { fail } from '@sveltejs/kit'
import { db } from '$lib/server/db/index'
import type { Guide } from '$lib/server/db/schema'
import * as schema from '$lib/server/db/schema'
import { eq, or } from 'drizzle-orm'
import { error } from '@sveltejs/kit'
import { getGuideFromParam } from '$lib/server/db/utils'

export const load:PageLoad = async ({ params, locals }) => {
  // console.log('Loading [guide]/+page.server.ts')
  console.log("Loading guide for", locals.user)
  const result:Guide = await getGuideFromParam(params.guide)

  const projects = await db.query.project.findMany({
    with: getProjectRelations(locals.user?.id),
    where: { guide: result.id }
  })
  const nodes = await loadNodesForGuide(db, result.id, locals.user)
  const edges = await db.query.edge.findMany({
    with: {
      toNode: true,
      fromNode: true
    },
    where: {
      guide: result.id
    }
  })

  const startNodes = nodes.filter((obj) => obj.recommended == true )
  if(startNodes.length == 0) { throw new Error("no start node! ")}

  // await applyPermissions(nodes)
  await applyPermissions(nodes, locals.accessCode)
  return {
    guide: {
      ...result,
      pathTitle: params.guide,
      nodes: nodes,
      edges: edges,
      projects: projects,
      start: startNodes[0]
    }
  }
}

async function applyPermissions(nodes, accessCode) {
  // apply default scopes
  // for(const el of projects) {
  //   el.locked = getLocked(el.path, accessCode)
  //   let projectNodes = []
  //   for(const g of el.nodeGroups) {
  //     projectNodes = [...projectNodes, ...g.nodes]
  //   }
  //   for(let i=0;i<projectNodes.length;i++) {
  //     projectNodes[i] = projectNodes[i].path
  //   }
  //   for(const node of nodes) {
  //     node.locked = !projectNodes.includes(node.path)
  //   }
  // }
  for(const n of nodes) {
    const locked = getLocked(n.path, accessCode)
    console.log(`Node ${n.path} locked: ${locked}`)
    n.locked = locked
  }
}

