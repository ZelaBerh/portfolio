'use client';

import { useEffect, useRef, useState } from 'react';

const stages = [
  { name: 'Ingest', stack: 'APIs · Files · Databases', detail: 'Capture structured and unstructured records from distributed sources, with schema checks and repeatable ingestion.' },
  { name: 'Transform', stack: 'Python · SQL · Spark · dbt', detail: 'Clean, validate, join and model raw records into consistent, tested datasets.' },
  { name: 'Store', stack: 'Warehouses · Data lakes', detail: 'Organize trusted datasets in scalable storage with lineage, partitioning and governed access.' },
  { name: 'Serve', stack: 'BI · ML · APIs', detail: 'Deliver actionable metrics, predictions and reliable data products to the people and systems that need them.' },
] as const;

type Point = [number, number, number];
type Screen = { x: number; y: number; depth: number };
const palette = ['#56bfff', '#55e3d2', '#b4a0ff', '#80d8ff'];
const centers = [-3.6, -1.2, 1.2, 3.6];

export function PipelineScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const selected = useRef(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const pause = useRef(false);

  useEffect(() => {
    const element = canvas.current;
    const host = scene.current;
    if (!element || !host) return;
    const ctx = element.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, frame = 0, last = 0, time = 0;
    let visible = true;
    let pointerX = 0, pointerY = 0, tiltX = 0, tiltY = 0;

    function resize() {
      if (!element || !host || !ctx) return;
      const bounds = host.getBoundingClientRect();
      width = bounds.width; height = bounds.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      element.width = Math.round(width * dpr);
      element.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      if (!ctx || !width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const horizontal = width >= 600;
      const scale = Math.min(width / (horizontal ? 10.5 : 9.5), height / 5.7);
      const yaw = -.34 + tiltX * .28;
      const pitch = .57 + tiltY * .16;
      const c = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      function project([x, y, z]: Point): Screen {
        const rx = x * c - z * s, rz = x * s + z * c;
        const py = y * cp - rz * sp, depth = y * sp + rz * cp;
        const p = 15 / (15 - depth);
        return { x: width * .5 + rx * scale * p, y: height * .60 - py * scale * p, depth };
      }
      function line(a: Point, b: Point, color: string, thickness = 1) {
        if (!ctx) return;
        const p = project(a), q = project(b);
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = color; ctx.lineWidth = thickness; ctx.stroke();
      }
      function dot(p: Point, color: string, radius = 2, glow = false) {
        if (!ctx) return;
        const q = project(p);
        ctx.save();
        if (glow) { ctx.shadowColor = color; ctx.shadowBlur = 13; }
        ctx.beginPath(); ctx.arc(q.x, q.y, radius, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
        ctx.restore();
      }
      function polygon(points: Point[], fill: string, stroke: string) {
        if (!ctx) return;
        ctx.beginPath();
        points.map(project).forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
        ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = .85; ctx.stroke();
      }
      function box(x: number, y: number, z: number, w: number, h: number, d: number, color: string, lit: boolean) {
        const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,y1=y+h;
        const a: Point=[x0,y,z0], b: Point=[x1,y,z0], c: Point=[x1,y,z1], d0: Point=[x0,y,z1];
        const e: Point=[x0,y1,z0], f: Point=[x1,y1,z0], g: Point=[x1,y1,z1], j: Point=[x0,y1,z1];
        const faces: {p: Point[]; shade: string}[] = [
          {p:[a,b,f,e],shade:'25'}, {p:[b,c,g,f],shade:'48'}, {p:[c,d0,j,g],shade:'39'},
          {p:[d0,a,e,j],shade:'18'}, {p:[e,f,g,j],shade:lit?'91':'63'},
        ];
        faces.sort((u,v)=>u.p.reduce((n,p)=>n+project(p).depth,0)/u.p.length-v.p.reduce((n,p)=>n+project(p).depth,0)/v.p.length);
        for (const face of faces) polygon(face.p, color+face.shade, color+(lit?'df':'88'));
      }

      // World-space grid and connected data lanes.
      for (let i=-5;i<=5;i+=.5) line([i,-.13,-2.1],[i,-.13,2.1],'#83aee51c');
      for (let i=-2;i<=2;i+=.5) line([-5,-.13,i],[5,-.13,i],'#83aee51c');
      for (let i=0;i<centers.length-1;i++) {
        for (const z of [-.17,.17]) {
          line([centers[i]+.76,.1,z],[centers[i+1]-.76,.1,z],palette[i]+'80',1.5);
          for (let p=0;p<3;p++) {
            const t=(time*.48+p/3+i*.14)%1;
            dot([centers[i]+.76+(centers[i+1]-centers[i]-1.52)*t,.1,z],palette[i],2,true);
          }
        }
      }
      // Render the four nodes from far to near as one coherent 3D scene.
      const order = centers.map((x,i)=>({x,i})).sort((a,b)=>project([a.x,0,0]).depth-project([b.x,0,0]).depth);
      for (const {x,i} of order) {
        const color=palette[i], lit=selected.current===i;
        const base = 1.62;
        box(x,-.12,0,base,.16,base,color,lit);
        polygon([[x-.94,-.13,-.94],[x+.94,-.13,-.94],[x+.94,-.13,.94],[x-.94,-.13,.94]],'transparent',color+(lit?'cb':'3b'));
        if (i===0) {
          // Independent source records.
          const cells: Point[] = [];
          for (const dx of [-.43,0,.43]) for (const dz of [-.43,0,.43]) cells.push([x+dx,0,dz]);
          cells.sort((a,b)=>project(a).depth-project(b).depth);
          cells.forEach(([cx,,cz],k)=>box(cx,.08,cz,.34,.34+((k*7)%5)*.13,.34,color,lit));
        } else if (i===1) {
          // Multiple transformation layers with aligned processing cells.
          for (let k=0;k<4;k++) {
            const y=.12+k*.31;
            box(x,y,0,1.14,.13,1.14,color,lit);
            for (let j=0;j<3;j++) {
              const z=-.33+j*.33;
              line([x-.47,y+.15,z],[x+.47,y+.15,z],color+'ae');
              dot([x-.38+((time*.65+j*.27+k*.17)%1)*.76,y+.17,z],color,1.65,lit);
            }
          }
        } else if (i===2) {
          // Layered warehouse volumes.
          for (let k=0;k<5;k++) {
            box(x,.09+k*.24,0,1.13,.16,1.13,color,lit);
            for (let j=0;j<3;j++) dot([x-.35+j*.35,.18+k*.24,.58],color,1.7,lit);
          }
        } else {
          // Serving layer: output bars built from trusted data.
          const bars=[.46,.81,1.26,.68,1.05];
          const positions=bars.map((h,k)=>({x:x-.52+k*.26,h}));
          positions.sort((a,b)=>project([a.x,0,0]).depth-project([b.x,0,0]).depth);
          for (const p of positions) box(p.x,.08,0,.19,p.h,.65,color,lit);
        }
        const anchor=project([x,-.14,1.15]);
        ctx.font='600 11px ui-monospace, SFMono-Regular, Consolas, monospace';
        ctx.textAlign='center'; ctx.fillStyle=lit?'#f5faff':'#a9bed4';
        ctx.fillText(stages[i].name.toUpperCase(),anchor.x,anchor.y+14);
      }
    }

    function tick(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      const dt = last ? Math.min((now-last)/1000,.05) : 0;
      last=now;
      if (!motion.matches && !pause.current) time+=dt;
      tiltX += (pointerX-tiltX)*.09; tiltY += (pointerY-tiltY)*.09;
      draw();
      if (!motion.matches && !pause.current) frame=requestAnimationFrame(tick);
    }
    function start() {
      if (!frame && visible && !document.hidden) { last=0; frame=requestAnimationFrame(tick); }
    }
    function move(e: PointerEvent) {
      if (motion.matches || pause.current || e.pointerType==='touch' || !host) return;
      const r=host.getBoundingClientRect();
      pointerX=(e.clientX-r.left)/r.width*2-1;
      pointerY=(e.clientY-r.top)/r.height*2-1;
    }
    function leave() { pointerX=0; pointerY=0; }
    function preference() {
      if (motion.matches) { pointerX=pointerY=tiltX=tiltY=0; }
      start();
    }
    const ro=new ResizeObserver(resize); ro.observe(host);
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)start();else {cancelAnimationFrame(frame);frame=0;}});
    io.observe(host);
    host.addEventListener('pointermove',move); host.addEventListener('pointerleave',leave);
    host.addEventListener('pipeline-change',start);
    document.addEventListener('visibilitychange',start); motion.addEventListener('change',preference);
    resize(); start();
    return ()=>{
      cancelAnimationFrame(frame); ro.disconnect(); io.disconnect();
      host.removeEventListener('pointermove',move); host.removeEventListener('pointerleave',leave);
      host.removeEventListener('pipeline-change',start); document.removeEventListener('visibilitychange',start);
      motion.removeEventListener('change',preference);
    };
  },[]);

  function choose(index: number) {
    selected.current=index; setActive(index); scene.current?.dispatchEvent(new Event('pipeline-change'));
  }
  function toggle() {
    pause.current=!pause.current; setPaused(pause.current); scene.current?.dispatchEvent(new Event('pipeline-change'));
  }

  return <section className="container data-experience" aria-labelledby="pipeline-title">
    <div className="data-experience-head">
      <div><span className="folio-index">DATA ARCHITECTURE</span><h2 id="pipeline-title">Follow the data.</h2></div>
      <p>Explore how raw records become reliable data products. Select a stage to inspect its role.</p>
    </div>
    <div className="data-console">
      <div className="data-console-top"><span><i/> Interactive pipeline model</span><button type="button" onClick={toggle} aria-pressed={paused}>{paused?'▶ Resume':'Ⅱ Pause'}</button></div>
      <div ref={scene} className="data-scene"><canvas ref={canvas} aria-hidden="true"/><span className="data-scene-hint">Move your cursor to change perspective</span></div>
      <div className="data-stage-controls" role="group" aria-label="Pipeline stages">
        {stages.map((stage,i)=><button type="button" key={stage.name} aria-pressed={active===i} onClick={()=>choose(i)} style={{'--stage-color':palette[i]} as React.CSSProperties}><span>{stage.name}</span><small>{stage.stack}</small></button>)}
      </div>
      <div className="data-stage-detail" aria-live="polite"><strong style={{color:palette[active]}}>{stages[active].name}</strong><p>{stages[active].detail}</p><span>Conceptual architecture</span></div>
    </div>
  </section>;
}

export function CursorEffects() {
  const light=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const fine=matchMedia('(hover: hover) and (pointer: fine)');
    let current: HTMLElement|null=null, frame=0, x=0,y=0;
    const selector='.folio-identity,.folio-discipline,.project-card,.folio-award';
    function reset() {
      if(current) {current.removeAttribute('data-depth'); current.style.removeProperty('--rx');current.style.removeProperty('--ry');current.style.removeProperty('--card-x');current.style.removeProperty('--card-y');current=null;}
    }
    function render() {
      frame=0;
      if(light.current) {light.current.style.transform='translate3d('+x+'px,'+y+'px,0)';light.current.style.opacity='1';}
      if(current) {
        const rect=current.getBoundingClientRect();
        const fx=Math.max(0,Math.min(1,(x-rect.left)/rect.width)), fy=Math.max(0,Math.min(1,(y-rect.top)/rect.height));
        current.style.setProperty('--rx',((.5-fy)*7)+'deg');current.style.setProperty('--ry',((fx-.5)*7)+'deg');
        current.style.setProperty('--card-x',(fx*100)+'%');current.style.setProperty('--card-y',(fy*100)+'%');
        current.setAttribute('data-depth','true');
      }
    }
    function move(e: PointerEvent) {
      if(motion.matches||!fine.matches||e.pointerType==='touch')return;
      x=e.clientX;y=e.clientY;
      const target=e.target instanceof Element?e.target.closest<HTMLElement>(selector):null;
      if(target!==current){reset();current=target;}
      if(!frame)frame=requestAnimationFrame(render);
    }
    function leave(){reset();cancelAnimationFrame(frame);frame=0;if(light.current)light.current.style.opacity='0';}
    window.addEventListener('pointermove',move,{passive:true});
    document.documentElement.addEventListener('pointerleave',leave);
    window.addEventListener('blur',leave);motion.addEventListener('change',leave);fine.addEventListener('change',leave);
    return()=>{leave();window.removeEventListener('pointermove',move);document.documentElement.removeEventListener('pointerleave',leave);window.removeEventListener('blur',leave);motion.removeEventListener('change',leave);fine.removeEventListener('change',leave);};
  },[]);
  return <div className="data-cursor-light" ref={light} aria-hidden="true"/>;
}
