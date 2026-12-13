import * as fs from 'fs'
import { visit } from "unist-util-visit"
import { h } from 'hastscript'

export function codeAndTerminal(tree, path) {
    let index = 0;
    visit(tree, function (node:any) {
        if(node.tagName == 'code-and-terminal') {
            let tabTitles:string[] = []
            let foundTerminal = false
            for(let i=node.children.length-1;i>=0;i--) {
                const child = node.children[i]
                if(child.tagName == 'pre') {
                    // This assumes a lot:
                    // 1. That the second className is the "language" class (this is only true if the pre elements also have the hljs class, which is added by the rehype-highlight package in parse.ts)
                    // 2. That the language class is always `language-[lang]`
                    // 3. That if the language is not set, the class is `language-undefined`

                    // Get the tab titles
                    let title = 'none_'+index
                    if(child.children[0].properties.className && child.children[0].properties.className.length > 1) {
                        title= child.children[0].properties.className[1].substring('language-'.length)+"_"+String(index)
                    }
                    child.properties.name = title
                    child.properties.id = title
                    child.properties.className = ['code-and-terminal', 'hljs']
                    index += 1
                }
                if(child.tagName == 'pre' && !foundTerminal) {
                    child.properties.className.push('terminal')
                    foundTerminal = true
                }
            }
            let temp = path.substring("static/trail-guides/".length)
            const guideTitle = temp.substring(0, temp.indexOf("/"))
        }
    })
}
 
