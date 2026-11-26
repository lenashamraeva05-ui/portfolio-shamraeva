"use client";
import { useLayoutEffect, useId, useRef, useState, useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Select } from "@base-ui/react/select";
import { ChevronDown, Check } from "lucide-react";
import Image from "@/components/ResponsiveImage";
import type { Idea } from "./IdeasModel";
export function Icon({asset,group=0}:{asset:string;group?:number}){return <span className="ideas-icon" aria-hidden="true"><Image src={`/case-ideas/${group}-${asset}.svg`} alt="" loading="eager"/></span>;}
export function Tip({text,children,className="",overflowOnly=false}:{text:ReactNode;children:ReactNode;className?:string;overflowOnly?:boolean}){
  const trigger=useRef<HTMLSpanElement>(null), tooltip=useRef<HTMLSpanElement>(null), tipId=useId();
  const [position,setPosition]=useState<{left:number;top:number;above:boolean;arrow:number}|null>(null);
  const isOpen=position!==null;
  const show=()=>{
    const element=trigger.current, content=element?.firstElementChild;
    if(!element)return;
    if(overflowOnly&&content&&content.scrollWidth<=content.clientWidth&&content.scrollHeight<=content.clientHeight)return;
    const box=element.getBoundingClientRect();
    setPosition({left:Math.max(12,box.left),top:box.bottom+10,above:false,arrow:20});
  };
  useLayoutEffect(()=>{
    if(!isOpen)return;
    const close=()=>setPosition(null);
    const update=()=>{
      const anchor=trigger.current, bubble=tooltip.current;
      if(!anchor||!bubble)return;
      const box=anchor.getBoundingClientRect();
      if(box.bottom<0||box.top>window.innerHeight){close();return;}
      const width=bubble.offsetWidth,height=bubble.offsetHeight;
      const target=box.left+Math.min(box.width/2,80);
      const left=Math.max(12,Math.min(target-width/2,window.innerWidth-width-12));
      const above=box.bottom+height+10>window.innerHeight-12&&box.top>height+22;
      setPosition({left,top:above?box.top-10:box.bottom+10,above,arrow:Math.max(16,Math.min(target-left,width-16))});
    };
    update();
    const key=(event:KeyboardEvent)=>{if(event.key==="Escape")close();};
    window.addEventListener("scroll",update,true);window.addEventListener("resize",update);window.addEventListener("keydown",key);
    return()=>{window.removeEventListener("scroll",update,true);window.removeEventListener("resize",update);window.removeEventListener("keydown",key);};
  },[isOpen]);
  return <span ref={trigger} className={`ideas-tip-trigger ${className}`} onPointerEnter={e=>{if(e.pointerType!=="touch")show();}} onPointerLeave={()=>setPosition(null)} onFocus={show} onBlur={()=>setPosition(null)} aria-describedby={position?tipId:undefined}>{children}{position&&createPortal(<span ref={tooltip} className={`ideas-tooltip ${position.above?"is-above":""}`} id={tipId} role="tooltip" style={{left:position.left,top:position.top}}><span className="ideas-tooltip-beak" style={{left:position.arrow}} aria-hidden="true"/>{text}</span>,document.body)}</span>;
}
export function downloadIdeas(ideas:Idea[]){const csv=["Idea,Status,Pain,Priority,Confidence",...ideas.map(i=>[i.name,i.status,i.pain,i.priority,i.confidence].map(v=>`"${String(v).replaceAll('"','""')}"`).join(","))].join("\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="ideas.csv";a.click();URL.revokeObjectURL(url);}

export function IdeaSelect({value,defaultValue,onChange,options,label,name,compact=false}:{value?:string;defaultValue?:string;onChange?:(value:string)=>void;options:(string|{value:string;label:string})[];label:string;name?:string;compact?:boolean}) {
 const items=options.map(option=>typeof option==="string"?{value:option,label:option}:option);
 return <span className={`ideas-custom-select ${compact?"is-compact":""}`}><Select.Root items={items} value={value} defaultValue={defaultValue} onValueChange={v=>{if(v!==null)onChange?.(v);}} name={name} modal={false}>
 <Select.Trigger className="ideas-select-trigger" aria-label={label}><Select.Value/><Select.Icon><ChevronDown size={15}/></Select.Icon></Select.Trigger>
 <Select.Portal><Select.Positioner className="ideas-select-positioner" sideOffset={6} align="start" alignItemWithTrigger={false}><Select.Popup className="ideas-select-popup"><Select.List>{items.map(item=><Select.Item className="ideas-select-option" key={item.value} value={item.value}><Select.ItemText>{item.label}</Select.ItemText><Select.ItemIndicator><Check size={15}/></Select.ItemIndicator></Select.Item>)}</Select.List></Select.Popup></Select.Positioner></Select.Portal>
 </Select.Root></span>;
}
export function EvidenceLoader({onComplete}:{onComplete:()=>void}) {
 const [step,setStep]=useState(0);
 useEffect(()=>{const timer=window.setInterval(()=>setStep(v=>Math.min(2,v+1)),650);const finish=window.setTimeout(onComplete,2200);return()=>{clearInterval(timer);clearTimeout(finish);};},[onComplete]);
 return <div className="ideas-evidence-loader" role="status" aria-live="polite">
 <div className="ideas-loader-clouds" aria-hidden="true"><Image src="/case-ideas/loader-imgElipses.svg" alt=""/><Image src="/case-ideas/loader-imgElipses1.svg" alt=""/></div>
 <div className="ideas-loader-content"><p>Finding evidence</p><div className="ideas-loading-track"><i/></div><ul>{[["imgOtherArtificialIntelligence","Gathering relevant signals"],["imgOtherFeed","Finding meaningful connections"],["imgOtherCustomerCare","Preparing the results"]].map(([icon,text],i)=><li className={i===step?"is-current":i<step?"is-complete":""} key={icon}><Image src={`/case-ideas/loader-${icon}.svg`} alt=""/>{text}</li>)}</ul></div>
 </div>;
}
