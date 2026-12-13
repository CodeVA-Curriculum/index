import { visit, SKIP } from 'unist-util-visit'
import * as fs from 'fs'
import {toHtml} from 'hast-util-to-html'
import {remove} from 'unist-util-remove'
import {h} from 'hastscript'
import { heading } from 'hast-util-heading'
import { linear } from 'svelte/easing'

export function dbObjTitles(objs:any[]):string {
  let s = objs[0].title
  for(const o of objs) {
    s += ', ' + o.title
  }
  return s
}

export function getCompleted(objs) {
  let count = 0
  for(const o of objs) {
    count += o.status?.length > 0 && o.status[0].complete ? 1 : 0
  }
  return count
}
export class Lerp {
  private value = 0
  private previous = 0
  private target = 0
  private offset = 1
  private frames = 10
  
  constructor(v:number, frames:number=10) {
    this.value = v
    this.target = v
    this.previous = v
    this.frames = frames
  }
  update(p5:any) {
    if(this.offset < 1) {
      this.offset += 1/this.frames // 0.02
      this.value = p5.lerp(this.previous, this.target, this.offset)
    } else {
      // lerp has finished, clean up
      this.previous = this.target
      this.offset = 1
      this.value = this.target
    }
  }
  isBusy():boolean {
      return this.value == this.target
  }
  setTarget(t:number) {
    this.previous = this.target
    this.target = t 
    this.offset = 0
  }
  get():number {
    return this.value
  }
}
export interface Question {
    name:string,
    text:string,
    options:Option[],
    completed:boolean
}
export interface Prompt {
    title:string,
    text:string,
    response:string,
    completed:boolean
}
export interface Option {
    text:string,
    feedback?:string,
    correct:boolean
}

export interface Feedback {
    onCorrect?:string,
    onIncorrect?:string
}

// This directive takes the slotted content of the custom element and generates props to insert into the PracticeQuestion component
export function prompt(tree:any, path:string):object[] {
    let content:Prompt[] = []
    visit(tree, function (node:any) {
        let index = 0
        if(node.tagName == 'prompt' && node.children) {
            const obj:Prompt= { title: 'No title given', text: '', response: '', completed: false }
            console.log("Found prompt at", path)
            // generate hast tree for practice questions from children of practice element
            node.tagName = 'practice-prompt'
            if(node.properties.title) { obj.title= node.properties.title}
            for(let i=0;i<node.children.length;i++) {
                const child = node.children[i]
                obj.text += "\n"+toHtml(child)
            }
            content.push(obj)
            node.properties.title = obj.title
            node.properties.text = obj.text
            node.properties.prompt = JSON.stringify(obj)
            node.properties.path = path
            node.properties.index = index
            index++

            node.children = []
        }
    })
    return content
}
export function practice(tree:any, path:string):object[] {
    let content:Question[] = []
    visit(tree, function (node:any) {
        let index = 0
        if(node.tagName == 'practice-question' && node.children) {
            const obj:any = { text: '' }
            console.log("Found practice question at", path)
            // generate hast tree for practice questions from children of practice element
            node.tagName = 'practice-question'
            if(node.properties.title) { obj.title = node.properties.title}
            for(let i=0;i<node.children.length;i++) {
                const child = node.children[i]
                if(child.tagName == 'p') { // this is content that comes before the options
                    obj.text += toHtml(child)
                }
                if(child.tagName == 'ul' || child.tagName == 'ol') {
                    obj.options = getOptions(child)
                }
                // Feedback
                if(child.tagName == 'feedback') {
                    // console.log("Found feedback")
                    // console.log(child)
                }
            }
            obj.completed = false
            content.push(obj)
            node.properties.title = obj.title
            node.properties.text = obj.text
            node.properties.question = JSON.stringify(obj)
            node.properties.path = path
            node.properties.index = index
            index++

            node.children = []
            // remove(tree, (node:any) => node.tagName == 'practice-question')
        }
    })
    return content
}

function getOptions(node:any):Option[] {
    let options:Option[] = []
    for(let i=0;i<node.children.length;i++) {
        let opt:Option;
        if(node.children[i].tagName == 'li') {
            // Found a list item, time to parse its children/peers
            opt = getOption(node.children[i])
            options.push(opt)
        }
    }
    // console.log("#### Got options ####")
    // console.log(options)
    return options
}

// It's either something like this

// > li
//     > text
//     > text (the text I'm looking for)
//     > text

// ...or something like this:

// > li
//     > text
//     > p
//         > the content I'm looking for
//     > feedback
//     > text


function getOption(node:any):Option {
    let option:Option = { text: '', correct: false }
    let foundInput = false
    let feedback = ''
    // Each list item should include at least an input and a text child element
    const children = node.children.filter((obj:any) => {
        if(obj.tagName == 'input') {
            option.correct = obj.properties.checked? true : false
            foundInput = true
        }
        if(obj.tagName == 'feedback') {
            feedback += toHtml(obj.children)
        }
        return obj.tagName != 'feedback' && obj.tagName != 'input'
    })
    if(!foundInput) {
        // the input is in a paragraph tag in `children`
        const paragraph = children.filter((obj:any) => {
            return obj.tagName == 'p' && obj.children
        })
        // console.log("Found <p> with children:",paragraph[0].children.length)
        // console.log(paragraph[0].children[i])
        const text = paragraph[0].children.filter((obj:any) => {
            if(obj.tagName == 'input') {
                foundInput = true
                option.correct = obj.properties.checked? true : false
            }
            if(obj.tagName == 'feedback') {
                feedback += toHtml(obj.children)
            }
            return obj.tagName != 'input'
        })
        option.text += toHtml(text)
    } else {
        option.text += toHtml(children)
    }
    option.feedback = feedback
    // console.log('-------------------------------------------------')
    return option
}

function getFeedback(node:any):string {
    let fb:string = ''
    for(let i=0;i<node.children.length;i++) {
        const child = node.children[i]
        if(child.tagName == 'li') {
            fb += child.children[0]
        }
    }
    return fb;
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
export function quick_take(tree:any, path:string):string {
    let content:string = ''
    visit(tree, function (node:any) {
        if(node.tagName == 'quick-take' && node.children) {
            // const el = h('div', [
            //    , 
            // ])
            // el.properties.src = node.properties.src
            // console.log("found quick take!", node.properties.src)
            if(node.properties.src) {
                const sourcePath = path.substring(0, findInstanceN(path, '/', 3)) + node.properties.src
                let temp = path.substring("static/trail-guides/".length)
                const guideTitle = temp.substring(0, temp.indexOf("/"))
                let buildPath = `static/build/${sourcePath.replaceAll('/', '_')}`
                fs.copyFile(sourcePath, buildPath, (err) => {
                    if(err ) { console.log(`Failed to copy image from ${sourcePath} to ${buildPath}`); 
                        // throw new Error(err) 
                    } else {
                        console.log("Wrote image to", buildPath)
                    }
                })
                content += toHtml(h('div.img-wrap', [h('img', {src: buildPath.replace('static/', '/')})]))
            }
            content += toHtml( h('div.children', [node.children]))
        }
    })
    remove(tree, (node:any) => node.tagName == 'quick-take')
    return content
}

export async function a(tree, path) {
    visit(tree, function (node, index, parent) {
        if(node.tagName == 'a' && path.includes('trail-guide')) {
            const oldHref = node.properties.href
            const pathStem = path.replace('static/trail-guides/', '')
            const guideTitle = pathStem.substring(0, pathStem.indexOf('/'))
            node.properties.href = `/learn/${guideTitle}` + node.properties.href
            node.properties["data-sveltekit-reload"] = true
            console.log("Fixed link in " + path, node.properties.href)

            // TODO cursed
            if(node.properties.href.charAt(0) == '/' && !node.properties.href.includes('.md')) {
                node.properties.href+='.md'
            }
        }
    })
}
export async function img(tree, path) {
      visit(tree, function (node:object, index:number, parent:object):any {
        if(node.tagName == 'img') {
            // TODO: error reporting
            const alt = node.properties.alt ? node.properties.alt : "no alt text provided"
            let src = node.properties.src ? node.properties.src : "no src provided"
            
            // `<div class='has-text-centered' style='margin-left: auto; margin-right: auto;'>
            //     <figure class="image is-inline-block">
            //         <img alt="${alt}" src="${base}/images${src}" />
            //     </figure>
            // </div>`
            // const html= h('div', { classList: 'has-text-centered', style: 'margin-left: auto; margin-right: auto;'}, 
            //                 h('figure.image.is-inline-block',
            //                     h('img', { alt: alt, src: `${base}/images${src}` })
            //                 )
            //             )
            // node.tagName = 'div'
            // node.properties.class = 'has-text-centered, parsed'
            // node.children = html.children
            // if(!src.charAt(0) == "/") { src = "/" + src }
            // let temp = path.substring("static/trail-guides/".length)
            // const guideTitle = temp.substring(0, temp.indexOf("/"))

            // Copy the image into the build directory
            if(src.includes('data:image') || src.includes('http')) {
                return
            }
            let sourcePath 
            function findInstanceN(str, char, n) {
              let index = -1;

              for (let i = 0; i < n; i++) {
                index = str.indexOf(char, index + 1);
                // If any instance is missing, stop early and return -1
                if (index === -1) break; 
              }
              return index;
            }
            let guideDir = path.substring(0, findInstanceN(path, '/', 3))
            if(src.includes('./')) {
                sourcePath = src.replace('./', path.substring(0, path.lastIndexOf('/'))+'/')
            } else if(src.charAt(0) == '/') {
                // sourcePath = 'static/trail-guides/twine'+src
                sourcePath = guideDir + src
            } else {
                sourcePath = path+src
            }
            
            if(sourcePath.length > 200) { throw new Error('Too long!' + ' ' + sourcePath.substring(100)) }
            let buildPath = `static/build/${sourcePath.replaceAll('/', '_')}`

            fs.copyFile(sourcePath, buildPath, (err) => {
                if(err ) { console.log(`Failed to copy image from ${sourcePath} to ${buildPath}`); 
                    // throw new Error(err) 
                } else {
                    console.log("Wrote image to", buildPath)
                }
            })
            
            // Give the src its new location in the build directory
            node.properties.src = buildPath.replace('static/', '/')
            // return SKIP
        }
      })
  }

function parseDepth(str: string) {
  return parseInt(str[1], 10)
}

function wDepth(div: any) {
  const divClassNames = div.properties.className
  const divDepth = parseDepth(divClassNames[0])
  return divDepth
}

function w(depth: number, children: any[]) {
  return h(`section.h${depth}Wrapper.headingWrapper`, children)
}

export function wrapSections(tree: any, _: any) {
  const rootChildren = tree.children

  const rootWrapper = w(0, [])
  let wrapperStack: any[] = []
  wrapperStack.push(rootWrapper)

  function currentWrapper() {
    return wrapperStack[wrapperStack.length - 1]
  }

  function currentWrapperDepth() {
    return wDepth(currentWrapper())
  }

  for (let elem of rootChildren) {
    if (heading(elem)) {
      const elemDepth = parseDepth(elem.tagName)
      // Child heading
      if (elemDepth > currentWrapperDepth()) {
        const childWrapper = w(elemDepth, [elem])
        currentWrapper().children.push(childWrapper)
        wrapperStack.push(childWrapper)
      }
      // Delimiting heading
      else if (elemDepth <= currentWrapperDepth()) {
        while (elemDepth <= currentWrapperDepth()) {
          wrapperStack.pop()
        }
        const siblingWrapper = w(elemDepth, [elem])
        currentWrapper().children.push(siblingWrapper)
        wrapperStack.push(siblingWrapper)
      }
    } else {
      currentWrapper().children.push(elem)
    }
  }
console.log(rootWrapper)
  return rootWrapper
}

