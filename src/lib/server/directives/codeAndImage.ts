
import * as fs from 'fs'
import { visit } from "unist-util-visit"
import { h } from 'hastscript'

export function codeAndImage(tree, path) {
    let index = 0;
    visit(tree, function (node:any) {
        if(node.tagName == 'code-and-image') {
            let tabTitles:string[] = []
            for(let i=0;i<node.children.length;i++) {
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
                    child.properties.className = ['code-and-image']
                    if(title != 'none_'+index) {
                        child.properties.className.push('has-tabs')
                    }
                    if (title != 'undefined') {
                        // Cast first letter as uppercase
                        tabTitles = [...tabTitles, title] //.charAt(0).toUpperCase() + title.slice(1)]
                    }
                    index += 1
                }
            }
            node.properties.tabs = JSON.stringify(tabTitles)
            let temp = path.substring("static/trail-guides/".length)
            const guideTitle = temp.substring(0, temp.indexOf("/"))
            if(node.properties.src) {
                node.properties.src = buildImageFromGuidePath(node.properties.src, path)
                // node.properties.src = "/images/"+guideTitle+"/"+node.properties.src
            }
        }
    })
}
function findInstanceN(str, char, n) {
  let index = -1;

  for (let i = 0; i < n; i++) {
    index = str.indexOf(char, index + 1);
    // If any instance is missing, stop early and return -1
    if (index === -1) break; 
  }
  return index;
}
function buildImageFromGuidePath(src, path) {
    if(!src.charAt(0) == '/') { throw new Error(`Image at ${path} must begin with a "/"`)}
    const sourcePath = path.substring(0, findInstanceN(path, '/', 3)) + src
    const buildPath = `static/build/${sourcePath.replaceAll('/', '_')}`
    fs.copyFile(sourcePath, buildPath, (err) => {
        if(err ) { console.log(`Failed to copy image from ${sourcePath} to ${buildPath}`); 
            // throw new Error(err) 
        } else {
            console.log("Wrote image to", buildPath)
        }
    })
    return buildPath.replace('static/', '/')
}

export const getComponent = (title:string, tabTitles:string[]) => {
    let tabs = [];
    for(let i=0;i<tabTitles.length;i++) {
        tabs.push(h('li'))
    }
    const component = h('article.code-and-image.card',[
        h('header.card-header.code-example.pl-5.pt-2.pb-0', h('h4.title', title)),
        h('section.card-content', [
            h('div.columns.is-tablet', [
                h('div.code.column.m-0', tabs)
            ])
        ])
    ])
} 
