'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const stages = [
  { name: 'Ingest', stack: 'Collect records', tools: [['python','Python'],['mysql-icon','MySQL'],['postgresql','PostgreSQL'],['microsoftexcel','Excel'],['google-analytics','Google Analytics'],['docker-icon','Docker']], detail: 'Capture structured and unstructured records from distributed sources, with schema checks and repeatable ingestion.' },
  { name: 'Transform', stack: 'Clean, validate & model', tools: [['python','Python'],['apache-spark','Apache Spark'],['dbt-icon','dbt'],['databricks-icon','Databricks'],['pandas-icon','pandas'],['numpy','NumPy']], detail: 'Clean, validate, join and model raw records into consistent, tested datasets. The funnel represents filtering and the grid represents clean modeled rows.' },
  { name: 'Store', stack: 'Persist & govern', tools: [['postgresql','PostgreSQL'],['googlebigquery','BigQuery'],['databricks-icon','Databricks'],['mysql-icon','MySQL'],['aws','AWS'],['google-cloud','Google Cloud']], detail: 'Organize trusted datasets in scalable storage with lineage, partitioning and governed access. The database cylinder and storage rack represent persistent datasets.' },
  { name: 'Serve', stack: 'Deliver insight & predictions', tools: [['microsoft-power-bi','Power BI'],['tableau-icon','Tableau'],['fastapi-icon','FastAPI'],['scikitlearn','scikit-learn'],['r-lang','R'],['google-data-studio','Looker Studio']], detail: 'Deliver actionable metrics, predictions and reliable data products to the people and systems that need them.' },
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
      const scale = Math.min(width / (horizontal ? 10.5 : 9.5), height / 5.1);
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

      function ring(x:number,y:number,z:number,r:number):Point[] {
        return Array.from({length:24},(_,k)=>{const angle=k/24*Math.PI*2;return [x+Math.cos(angle)*r,y,z+Math.sin(angle)*r] as Point;});
      }
      function solidRings(lower:Point[],upper:Point[],color:string,lit:boolean) {
        const sides=lower.map((p,k)=>[p,lower[(k+1)%lower.length],upper[(k+1)%upper.length],upper[k]]);
        sides.sort((a,b)=>a.reduce((n,p)=>n+project(p).depth,0)-b.reduce((n,p)=>n+project(p).depth,0));
        sides.forEach((side,k)=>polygon(side,color+(k%2?'46':'33'),color+'6b'));
        polygon(upper,color+(lit?'80':'50'),color+'bf');
      }
      function traceRing(points:Point[],color:string) {
        points.forEach((p,k)=>line(p,points[(k+1)%points.length],color,1.1));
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
          // Three source documents with individual records converging into an intake port.
          const sources=[{dx:-.52,h:.88},{dx:0,h:1.15},{dx:.52,h:.72}];
          for (const source of sources) {
            const sx=x+source.dx;
            box(sx,.18,-.25,.37,source.h,.23,color,lit);
            for(let row=0;row<3;row++) line([sx-.115,.30+row*.15,.0],[sx+.115,.30+row*.15,.0],color+'e0',1.3);
            line([sx,.18,.01],[sx,.18,.50],color+'b0',1.5);
            line([sx,.18,.50],[x,.18,.68],color+'b0',1.5);
            const t=(time*.52+source.dx+1)%1;
            dot([sx+(x-sx)*t,.19,.5+.18*t],color,2,true);
          }
          box(x,.04,.61,.65,.30,.35,color,lit);
        } else if (i===1) {
          // A filter funnel visibly converts scattered inputs into a tidy row/column table.
          const top=ring(x-.12,1.47,-.18,.67);
          const throat=ring(x-.12,.55,-.18,.17);
          solidRings(throat,top,color,lit);
          traceRing(top,color+'ff');
          const outlet=ring(x-.12,.30,-.18,.17);
          solidRings(outlet,throat,color,lit);
          for(let k=0;k<7;k++){
            const t=(time*.53+k/7)%1;
            const a=k*2.4, r=.47*(1-t)+.07;
            dot([x-.12+Math.cos(a)*r,1.77-t*1.14,-.18+Math.sin(a)*r],k%3===0?'#f0d687':color,2.4,true);
          }
          // An output table of typed, normalized records.
          box(x+.08,.10,.40,1.23,.13,.69,color,lit);
          for(let k=0;k<5;k++)line([x-.48+k*.27,.25,.10],[x-.48+k*.27,.25,.71],color+'be');
          for(let k=0;k<4;k++)line([x-.49,.25,.10+k*.20],[x+.65,.25,.10+k*.20],color+'be');
          for(let k=0;k<4;k++)dot([x-.35+k*.27,.27,.20+((k*2)%3)*.2],color,1.9,lit);
        } else if (i===2) {
          // A recognizably cylindrical database plus a physical storage rack with drive bays.
          const cx=x-.39, cz=-.04, radius=.48;
          solidRings(ring(cx,.06,cz,radius),ring(cx,1.20,cz,radius),color,lit);
          for(const y of [.15,.48,.82,1.18])traceRing(ring(cx,y,cz,radius),color+'ed');
          polygon(ring(cx,1.22,cz,.31),color+'36',color+'d0');
          box(x+.52,.07,-.08,.60,1.26,.79,color,lit);
          for(let k=0;k<4;k++){
            const y=.21+k*.28;
            polygon([[x+.27,y,.326],[x+.77,y,.326],[x+.77,y+.18,.326],[x+.27,y+.18,.326]],'#152d49',color+'c9');
            dot([x+.36,y+.09,.35],k%2===0?color:'#55e3d2',1.7,true);
            line([x+.46,y+.09,.35],[x+.68,y+.09,.35],color+'a0',1.2);
          }
        } else {
          // A dashboard monitor: bar chart, trend line and individual output tiles.
          box(x,.05,-.08,.92,.12,.60,color,lit);
          box(x,.17,-.13,.22,.48,.22,color,lit);
          box(x,.53,-.16,1.65,1.1,.18,color,lit);
          const z=-.052;
          polygon([[x-.74,.62,z],[x+.74,.62,z],[x+.74,1.54,z],[x-.74,1.54,z]],'#132947',color+'d0');
          line([x-.65,1.40,z+.01],[x-.04,1.40,z+.01],color+'d0',1.8);
          const bars=[.22,.38,.31,.55];
          bars.forEach((h,k)=>polygon([[x-.63+k*.16,.76,z+.01],[x-.52+k*.16,.76,z+.01],[x-.52+k*.16,.76+h,z+.01],[x-.63+k*.16,.76+h,z+.01]],color+'aa',color+'e0'));
          const trend:Point[]=[[x+.10,.80,z+.02],[x+.24,1.02,z+.02],[x+.36,.94,z+.02],[x+.52,1.22,z+.02],[x+.64,1.40,z+.02]];
          trend.forEach((p,k)=>{if(k)line(trend[k-1],p,'#55e3d2',1.6);dot(p,'#55e3d2',1.7,true)});
          line([x+.06,.73,z+.01],[x+.65,.73,z+.01],color+'93',1);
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
        {stages.map((stage,i)=><button type="button" key={stage.name} aria-pressed={active===i} onClick={()=>choose(i)} style={{'--stage-color':palette[i]} as React.CSSProperties}><span>{stage.name}</span><small>{stage.stack}</small><span className="data-tool-logos">{stage.tools.map(([icon,name])=><span key={icon} className="data-tool-logo" title={name}><span className="data-tool-icon"><Image src={"/tool-logos/"+icon+".svg"} width={30} height={30} alt=""/></span><span className="data-tool-name">{name}</span></span>)}</span></button>)}
      </div>
      <div className="data-stage-detail" aria-live="polite"><strong style={{color:palette[active]}}>{stages[active].name}</strong><p>{stages[active].detail}</p><span>Conceptual architecture</span></div>
    </div>
  </section>;
}

export function CursorEffects() {
  const light=useRef<HTMLDivElement>(null);
  const trail=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const fine=matchMedia('(hover: hover) and (pointer: fine)');
    const canvas=trail.current;
    const ctx=canvas?.getContext('2d');
    let current: HTMLElement|null=null, frame=0, x=0,y=0, lastMove=0;
    let width=0,height=0,hovering=false,dirty=false,darkSurface=false;
    type Node = { x:number; y:number; time:number; hue:number; seed:number };
    const nodes:Node[]=[];
    const pulses:{x:number;y:number;time:number}[]=[];
    const selector='.folio-identity,.folio-discipline,.project-card,.folio-award';
    function reset() {
      if(current) {current.removeAttribute('data-depth');current.style.removeProperty('--rx');current.style.removeProperty('--ry');current.style.removeProperty('--card-x');current.style.removeProperty('--card-y');current=null;}
    }
    function resize() {
      if(!canvas||!ctx)return;
      width=window.innerWidth;height=window.innerHeight;
      const ratio=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
      ctx.setTransform(ratio,0,0,ratio,0,0);
    }
    function queue(){if(!frame)frame=requestAnimationFrame(render);}
    function render(now:number) {
      frame=0;
      if(dirty){
        dirty=false;
        if(light.current){light.current.style.transform='translate3d('+x+'px,'+y+'px,0)';light.current.style.opacity='1';}
        if(current){
          const rect=current.getBoundingClientRect();
          const fx=Math.max(0,Math.min(1,(x-rect.left)/rect.width)),fy=Math.max(0,Math.min(1,(y-rect.top)/rect.height));
          current.style.setProperty('--rx',((.5-fy)*7)+'deg');current.style.setProperty('--ry',((fx-.5)*7)+'deg');
          current.style.setProperty('--card-x',(fx*100)+'%');current.style.setProperty('--card-y',(fy*100)+'%');
          current.setAttribute('data-depth','true');
        }
      }
      if(ctx){
        ctx.clearRect(0,0,width,height);
        while(nodes.length&&now-nodes[0].time>650)nodes.shift();
        while(pulses.length&&now-pulses[0].time>620)pulses.shift();
        const bright=darkSurface||document.documentElement.classList.contains('dark');
        const tones=bright?['93,198,255','127,239,220','185,160,255']:['26,111,211','0,145,149','109,75,212'];
        // Trace connected data packets. The short secondary branches create a miniature network.
        for(let i=0;i<nodes.length;i++){
          const p=nodes[i],fade=Math.max(0,1-(now-p.time)/650);
          const color=tones[p.hue];
          const prev=nodes[i-1];
          if(prev&&Math.hypot(p.x-prev.x,p.y-prev.y)<68){
            ctx.beginPath();ctx.moveTo(prev.x,prev.y);ctx.lineTo(p.x,p.y);
            ctx.strokeStyle='rgba('+color+','+(fade*.62)+')';ctx.lineWidth=1.5;ctx.stroke();
          }
          if(i%3===0){
            const angle=p.seed*6.283;const drift=10+(1-fade)*15;
            const sx=p.x+Math.cos(angle)*drift,sy=p.y+Math.sin(angle)*drift;
            ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(sx,sy);
            ctx.strokeStyle='rgba('+color+','+(fade*.38)+')';ctx.lineWidth=1;ctx.stroke();
            ctx.fillStyle='rgba('+color+','+(fade*.7)+')';ctx.fillRect(sx-1.8,sy-1.8,3.6,3.6);
          }
          ctx.save();ctx.shadowColor='rgba('+color+',.55)';ctx.shadowBlur=bright?9:4;
          ctx.fillStyle='rgba('+color+','+(fade*.85)+')';
          if(i%4===0){ctx.translate(p.x,p.y);ctx.rotate(Math.PI/4);ctx.fillRect(-2,-2,4,4);}
          else{ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,Math.PI*2);ctx.fill();}
          ctx.restore();
        }
        // A segmented tracking ring follows movement and expands near interactive targets.
        const life=Math.max(0,1-(now-lastMove)/720);
        if(life>0&&lastMove>0){
          const r=hovering?17:12;
          ctx.lineWidth=1.25;
          for(let k=0;k<4;k++){
            ctx.beginPath();ctx.arc(x,y,r,k*Math.PI/2+.16,k*Math.PI/2+.95);
            ctx.strokeStyle='rgba('+tones[k%3]+','+(life*.85)+')';ctx.stroke();
          }
          ctx.beginPath();ctx.arc(x,y,r+5,0,Math.PI*2);ctx.strokeStyle='rgba('+tones[0]+','+(life*.16)+')';ctx.stroke();
        }
        // A click sends a brief expanding packet pulse, without changing native click behavior.
        for(const pulse of pulses){
          const progress=(now-pulse.time)/620,opacity=(1-progress)*.72,r=9+progress*56;
          ctx.lineWidth=1.2;ctx.strokeStyle='rgba('+tones[0]+','+opacity+')';
          ctx.beginPath();ctx.arc(pulse.x,pulse.y,r,0,Math.PI*2);ctx.stroke();
          for(let k=0;k<6;k++){
            const a=k*Math.PI/3+progress*.45;
            const px=pulse.x+Math.cos(a)*r,py=pulse.y+Math.sin(a)*r;
            ctx.fillStyle='rgba('+tones[k%3]+','+opacity+')';ctx.fillRect(px-2,py-2,4,4);
          }
        }
        if(nodes.length||pulses.length||life>0)queue();
      }
    }
    function move(e: PointerEvent) {
      if(motion.matches||!fine.matches||e.pointerType==='touch')return;
      x=e.clientX;y=e.clientY;lastMove=performance.now();dirty=true;
      const element=e.target instanceof Element?e.target:null;
      const target=element?.closest<HTMLElement>(selector)??null;
      hovering=!!element?.closest('a,button,[role="button"]');
      darkSurface=!!element?.closest('.data-console,.folio-contact');
      if(target!==current){reset();current=target;}
      const previous=nodes[nodes.length-1];
      const distance=previous?Math.hypot(x-previous.x,y-previous.y):0;
      if(!previous||distance>=7){
        const count=previous&&distance<200?Math.min(5,Math.max(1,Math.floor(distance/10))):1;
        for(let i=1;i<=count;i++){
          const f=i/count;
          nodes.push({x:previous&&distance<200?previous.x+(x-previous.x)*f:x,y:previous&&distance<200?previous.y+(y-previous.y)*f:y,time:lastMove,hue:Math.floor(Math.random()*3),seed:Math.random()});
        }
      }
      if(nodes.length>42)nodes.splice(0,nodes.length-42);
      queue();
    }
    function click(e:PointerEvent){
      if(motion.matches||!fine.matches||e.pointerType==='touch'||e.button!==0)return;
      pulses.push({x:e.clientX,y:e.clientY,time:performance.now()});
      if(pulses.length>5)pulses.shift();
      queue();
    }
    function leave(){
      reset();cancelAnimationFrame(frame);frame=0;dirty=false;lastMove=0;nodes.length=0;pulses.length=0;
      ctx?.clearRect(0,0,width,height);
      if(light.current)light.current.style.opacity='0';
    }
    function visibility(){if(document.hidden)leave();}
    resize();
    window.addEventListener('resize',resize,{passive:true});
    window.addEventListener('pointermove',move,{passive:true});
    window.addEventListener('pointerdown',click,{passive:true});
    document.documentElement.addEventListener('pointerleave',leave);
    document.addEventListener('visibilitychange',visibility);
    window.addEventListener('blur',leave);motion.addEventListener('change',leave);fine.addEventListener('change',leave);
    return()=>{leave();window.removeEventListener('resize',resize);window.removeEventListener('pointermove',move);window.removeEventListener('pointerdown',click);document.documentElement.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('blur',leave);motion.removeEventListener('change',leave);fine.removeEventListener('change',leave);};
  },[]);
  return <><div className="data-cursor-light" ref={light} aria-hidden="true"/><canvas className="data-cursor-trail" ref={trail} aria-hidden="true"/></>;
}
