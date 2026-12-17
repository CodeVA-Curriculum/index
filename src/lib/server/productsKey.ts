import path from 'path'
import { db } from '$lib/server/db'
import * as schema from '$lib/server/db/schema'

const skus = {
  "TRL-001": 'twine/**/*'
}

export async function getScope(products:object[]):string {
  let scope = []
  let elementPaths = await db.select({ path: schema.element.path }).from(schema.element)
  let nodePaths = await db.select({path: schema.node.path}).from(schema.node)
  let allPaths = [ ...elementPaths, ...nodePaths ]

  for(const p of products) {
    if(skus[p.hs_sku]) {
      const wildcard = skus[p.hs_sku]
      let scoped = allPaths.filter((o) => path.matchesGlob(o.path, wildcard))
      for(const s of scoped) {
        scope.push(s.path)
      }
    }
  }
  return JSON.stringify(scope)
}

export function getLocked(path, accessCode) {
  return !accessCode.scope.includes(path)
}
