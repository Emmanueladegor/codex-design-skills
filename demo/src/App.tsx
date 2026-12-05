import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Lenis from 'lenis'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, Check, Code2, Copy, MoveUpRight, Play, Plus, RotateCcw, Shapes, X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import useEmblaCarousel from 'embla-carousel-react'
import SplitText from './components/SplitText'
import 'lenis/dist/lenis.css'
import './App.css'

const palettes = [
  {name:'Cobalt', blue:'#164ee8', light:'#dce7ff', accent:'#f4ca52'},
  {name:'Forest', blue:'#216343', light:'#d9eadf', accent:'#eaa58e'},
  {name:'Plum', blue:'#703c79', light:'#eeddf0', accent:'#f2bb62'},
]
const examples = [
  {title:'A little order.', detail:'Cobalt / balance', type:'balance', color:'#164ee8'},
  {title:'Room to play.', detail:'Forest / movement', type:'orbit', color:'#216343'},
  {title:'Find your rhythm.', detail:'Plum / repetition', type:'rhythm', color:'#703c79'},
  {title:'A fresh angle.', detail:'Cobalt / perspective', type:'angle', color:'#164ee8'},
]
const toolkit = [
  ['Impeccable', 'Direction, critique & polish', 'Upstream skill'],
  ['UI UX Pro Max', 'Design-system research', 'Upstream skill'],
  ['GSAP', 'The replayable composition', 'Live in this demo'],
  ['Lenis', 'Optional smooth scrolling', 'Live in this demo'],
  ['React Bits', 'Animated SplitText heading', 'Live in this demo'],
  ['21st.dev', 'Component search & retrieval', 'Account setup required'],
  ['Motion', 'Palette change feedback', 'Live in this demo'],
  ['Lucide', 'Interface icons', 'Live in this demo'],
  ['Radix UI', 'Keyboard-friendly setup dialog', 'Live in this demo'],
  ['Embla', 'The draggable example gallery', 'Live in this demo'],
  ['axe-core', 'Automated accessibility checks', 'Development check'],
]

function Art({variant='balance', small=false}: {variant?:string, small?:boolean}) {
  return <div className={`art art-${variant} ${small?'art-small':''}`} aria-hidden="true">
    <div className="art-grid"/><div className="shape disc"/><div className="shape arch"/>
    <div className="shape bar"/><div className="shape dot"/><div className="shape ring"/>
    <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
  </div>
}

export default function App() {
  const [palette,setPalette] = useState(0)
  const [variant,setVariant] = useState('balance')
  const [copied,setCopied] = useState(false)
  const [replay,setReplay] = useState(0)
  const [smooth,setSmooth] = useState(false)
  const [audit,setAudit] = useState('')
  const [auditing,setAuditing] = useState(false)
  const [page,setPage] = useState(0)
  const [canNext,setCanNext] = useState(true)
  const [canPrev,setCanPrev] = useState(false)
  const systemReduced = useReducedMotion()
  const [quietMotion,setQuietMotion] = useState(false)
  const reduced = systemReduced || quietMotion
  const canvas = useRef<HTMLDivElement>(null)
  const [emblaRef,embla] = useEmblaCarousel({align:'start',containScroll:'trimSnaps'})
  const active = palettes[palette]
  const command='python3 install_design_tools.py'

  useEffect(()=>{
    if (!smooth || reduced) return
    const lenis = new Lenis({autoRaf:true, anchors:true})
    return ()=>lenis.destroy()
  },[smooth,reduced])
  useEffect(()=>{
    if (reduced) return
    const ctx=gsap.context(()=>{
      gsap.fromTo('.shape',{y:70,opacity:0,scale:.85},{y:0,opacity:1,scale:1,duration:.8,stagger:.09,ease:'power3.out'})
    },canvas)
    return ()=>ctx.revert()
  },[replay,variant,reduced])
  useEffect(()=>{
    if (!embla) return
    const update=()=>{setPage(embla.selectedScrollSnap());setCanNext(embla.canScrollNext());setCanPrev(embla.canScrollPrev())}
    update();embla.on('select',update);embla.on('reInit',update)
    return ()=>{embla.off('select',update);embla.off('reInit',update)}
  },[embla])
  useEffect(()=>{if(!copied)return;const timer=setTimeout(()=>setCopied(false),2500);return()=>clearTimeout(timer)},[copied])
  async function copy(){try{await navigator.clipboard.writeText(command);setCopied(true)}catch{setCopied(false)}}
  async function runAudit(){
    setAuditing(true);setAudit('')
    try {
      const {default:axe}=await import('axe-core')
      const result=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})
      setAudit(`${result.violations.length} automated violations. ${result.incomplete.length} checks need manual review (${result.incomplete.map(item=>item.id).join(', ')}). Keyboard testing is still required.`)
    } catch {setAudit('The automated check could not run. Check the browser console and retry.')}
    finally {setAuditing(false)}
  }
  return <div className="site" style={{'--blue':active.blue,'--tint':active.light,'--accent':active.accent} as React.CSSProperties}>
    <a className="skip" href="#main">Skip to content</a>
    <header className="nav wrap">
      <a className="brand" href="#" aria-label="Form and Field home"><Shapes size={26} strokeWidth={1.7}/> Form & Field<span className="brand-note">A design skills playground</span></a>
      <nav aria-label="Main navigation"><a href="#collection">The collection</a><a href="#toolkit">The toolkit</a></nav>
      <Dialog.Root>
        <Dialog.Trigger className="button nav-cta">Get the skills <Plus size={16}/></Dialog.Trigger>
        <Dialog.Portal><Dialog.Overlay className="overlay"/><Dialog.Content className="dialog" onOpenAutoFocus={()=>setCopied(false)}>
          <Dialog.Title>Good tools. Better starting points.</Dialog.Title>
          <Dialog.Description>Download this repository, unzip it, and run the installer from its folder. You’ll need Python 3.9+ and Git.</Dialog.Description>
          <div className="command"><code>{command}</code><button onClick={copy} aria-label="Copy installation command">{copied?<Check size={20}/>:<Copy size={20}/>}</button></div>
          <p role="status">{copied?'Command copied.':'Preview first by adding --dry-run.'}</p>
          <ol><li>The installer copies skills into your Codex skills folder.</li><li>Start a new Codex turn and type <code>$</code> to find them.</li><li>Ask a skill to work on your project. It installs libraries only as needed.</li></ol>
          <p className="small">21st.dev needs a separate account connection. No account or API key is needed to install its guidance skill.</p>
          <Dialog.Close className="close" aria-label="Close setup"><X/></Dialog.Close>
        </Dialog.Content></Dialog.Portal>
      </Dialog.Root>
    </header>
    <main id="main">
      <section className="hero wrap" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <div className="edition"><span/>Made to be explored</div>
          <h1 id="hero-heading">Give your ideas<br/>a little more<br/>room to play.</h1>
          <p>A small collection of Codex skills for thoughtful interfaces. Try the motion, change the mood, and see the pieces come together.</p>
          <a className="button primary" href="#collection">Explore the collection <ArrowDown size={18}/></a>
          <div className="hero-foot"><span className="mini-symbol">✳</span> Open tools. Your point of view.</div>
        </div>
        <div className="playground">
          <div className="canvas-top"><span>Composition study</span><span>Interactive canvas <span className="live-dot"/></span></div>
          <div className="canvas" ref={canvas}><Art variant={variant}/></div>
          <div className="canvas-bottom"><span>Shape. Space. A little movement.</span><button className="icon-button" aria-label="Replay composition animation" onClick={()=>setReplay(n=>n+1)} disabled={!!reduced}><RotateCcw size={19}/></button></div>
          <div className="palette-row"><span>Make it yours</span><div className="swatches" role="group" aria-label="Composition palette">{palettes.map((p,i)=><button key={p.name} className="swatch" style={{background:p.blue}} aria-label={`${p.name} palette`} aria-pressed={i===palette} onClick={()=>setPalette(i)}>{i===palette&&<Check size={15}/>}</button>)}</div>
            <AnimatePresence mode="wait"><motion.span className="palette-name" key={active.name} initial={{opacity:0,y:reduced?0:4}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.18}}>{active.name}</motion.span></AnimatePresence>
          </div>
        </div>
      </section>
      <div className="principles wrap"><span><span className="principle-icon">↗</span> Start with an idea</span><span><span className="principle-icon">◐</span> Find your own balance</span><span><span className="principle-icon">⌘</span> Make the details count</span></div>
      <section className="collection wrap" id="collection" aria-labelledby="collection-heading">
        <div className="section-head"><div><p className="section-kicker">The collection</p>{reduced?<h2 id="collection-heading">Different shapes. Same curiosity.</h2>:<div id="collection-heading"><SplitText text="Different shapes. Same curiosity." tag="h2" textAlign="left" splitType="words" delay={65} duration={.6} threshold={.1} rootMargin="0px"/></div>}</div><div className="gallery-controls"><button className="icon-button" aria-label="Previous examples" disabled={!canPrev} onClick={()=>embla?.scrollPrev()}><ArrowLeft size={20}/></button><button className="icon-button" aria-label="Next examples" disabled={!canNext} onClick={()=>embla?.scrollNext()}><ArrowRight size={20}/></button></div></div>
        <div className="gallery" ref={emblaRef} aria-label="Composition examples"><div className="gallery-track">{examples.map((ex,i)=><article className="example" key={ex.title}>
          <button className={`example-art ${variant===ex.type?'selected':''}`} aria-label={`Try ${ex.title}`} aria-pressed={variant===ex.type} onClick={()=>{setVariant(ex.type);setPalette(i===3?0:i)}} style={{'--blue':ex.color} as React.CSSProperties}><Art small variant={ex.type}/><span className="try"><MoveUpRight size={20}/></span></button>
          <div className="example-caption"><h3>{ex.title}</h3><p>{ex.detail}</p></div>
        </article>)}</div></div>
        <div className="gallery-meta"><span>Drag to discover. Select a study to change the canvas above.</span><span aria-live="polite">View {page+1} of {embla?.scrollSnapList().length||2}</span></div>
      </section>
      <section className="toolkit wrap" id="toolkit" aria-labelledby="toolkit-heading">
        <div className="toolkit-intro"><p className="section-kicker">Behind the experience</p><h2 id="toolkit-heading">A good toolkit<br/>stays out of<br/>your way.</h2><p>Skills give Codex the instructions. Libraries bring the page to life. Install the skills once, then call on what your project needs.</p>
          <label className="scroll-toggle"><input type="checkbox" checked={!!reduced} disabled={!!systemReduced} onChange={e=>setQuietMotion(e.target.checked)}/><span>Reduce motion</span></label>
          <label className="scroll-toggle"><input type="checkbox" checked={smooth} disabled={!!reduced} onChange={e=>setSmooth(e.target.checked)}/><span>Try Lenis smooth scrolling</span></label><p className="small">{reduced?'Reduced motion is on. Animations and smooth scrolling are disabled.':'Off by default. Native scrolling always remains an option.'}</p>
          {import.meta.env.DEV&&<div className="audit"><button className="button" disabled={auditing} onClick={runAudit}><Play size={15}/>{auditing?'Checking…':'Run accessibility check'}</button><p role="status">{audit}</p></div>}
        </div>
        <div className="tool-list">{toolkit.map(([name,role,status])=><div className="tool" key={name}><span className="tool-mark"><Code2 size={18}/></span><div><h3>{name}</h3><p>{role}</p></div><span className={`tool-status ${status.includes('required')?'pending':''}`}>{status}</span></div>)}</div>
      </section>
    </main>
    <footer className="wrap footer"><a className="brand" href="#"><Shapes size={22}/>Form & Field</a><p>A sample by Emmanueladegor. Built to test, learn, and improve.</p><a href="#main">Back to top <ArrowRight size={15}/></a></footer>
  </div>
}
