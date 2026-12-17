import type {PageServerLoad} from './$types'
import { getGuideFromParam } from '$lib/server/db/utils'
import { db, getProjectRelations, getNodeRelations } from '$lib/server/db/index'
import type { Guide } from '$lib/server/db/schema'
import { node, project } from '$lib/server/db/schema'

export const load:PageServerLoad = async ({ parent, params, locals}) => {
  // Pull projects from db
  let { guide } = await parent()
  const projects = await db.query.project.findMany({
    with: getProjectRelations(locals.user?.id),
    where: { guide: guide.id }
  })
  const edges = await db.query.edge.findMany({
    with: {
      toNode: true,
      fromNode: true
    }
  })
  // const nodes = await db.select().from(node).where(node.guide == guide.id)
  const nodeRelations = getNodeRelations(locals.user.id)
  nodeRelations.where = { guide: guide.id }
  const nodes = await db.query.node.findMany(nodeRelations)

  return {
    guide: {
      ...guide,
      nodes: nodes,
      edges: edges,
      projects: projects
    }
  }
}
