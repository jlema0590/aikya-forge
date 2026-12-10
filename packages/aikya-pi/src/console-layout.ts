import {Container,truncateToWidth,visibleWidth,stripTerminalSequences,type TuiMouseEvent} from '@earendil-works/pi-tui';
import type {ConsoleSettings} from './console-preferences.ts';
import {appearanceColors} from './brand.ts';

/** Public TUI composition: reserve actual columns instead of covering the transcript. */
export class ForgeWorkbench extends Container {
  #body:Container;#sidebar:(width:number)=>string[];#enabled:()=>boolean;
  #left=0;#offset=0;
  #height=0;#wide=false;#agentsRow=-1;#action?: (action:'settings'|'flow'|'stop'|'agents')=>void;
  #appearance?:()=>ConsoleSettings;
  #compactSidebar?: (width:number)=>string[];
  #viewportRows?:()=>number;
  #insertedRows=0;#insertAt=0;#bodyHeight=0;
  constructor(body:Container,sidebar:(width:number)=>string[],enabled:()=>boolean,appearance?:()=>ConsoleSettings,action?:(action:'settings'|'flow'|'stop'|'agents')=>void,compactSidebar?:(width:number)=>string[],viewportRows?:()=>number) {
    super();this.#body=body;this.#sidebar=sidebar;this.#enabled=enabled;
    this.#appearance=appearance;
    this.#action=action;
    this.#compactSidebar=compactSidebar;
    this.#viewportRows=viewportRows;
  }
  originalChildren(){return this.#body.children;}
  #style(lines:string[],width:number) {
    const settings=this.#appearance?.();if(!settings)return lines;
    const text=settings.textStyle==='bold'?'\x1b[1m':settings.textStyle==='italic'?'\x1b[3m':'';
    const palette=appearanceColors(settings.theme);
    const bg=settings.colors.background??palette.background;
    const fg=settings.colors.text??palette.text;
    const ansi=(hex:string,code:number)=>'\x1b['+code+';2;'+[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(';')+'m';
    const background=ansi(bg,48),foreground=ansi(fg,38),style=background+foreground+text;
    return lines.map(line=>style+line.replaceAll('\x1b[0m','\x1b[0m'+style)
      .replaceAll('\x1b[39m','\x1b[39m'+foreground).replaceAll('\x1b[49m','\x1b[49m'+background)
      +(background?' '.repeat(Math.max(0,width-visibleWidth(line))):'')+'\x1b[0m');
  }
  override render(width:number) {
    const enabled=this.#enabled(),wide=enabled&&width>=110;
    this.#agentsRow=-1;
    this.#wide=wide;
    const side=wide?Math.min(42,Math.floor(width*.32)):0;
    this.#left=wide?width-side-3:width;
    const bodyWidth=Math.max(1,this.#left),left=this.#body.render(bodyWidth);
    const summary=enabled&&!wide?(this.#compactSidebar?.(width)??this.#sidebar(width).filter(Boolean).slice(0,3)):[];
    const rows=Math.max(0,Math.floor(this.#viewportRows?.()??0));
    this.#bodyHeight=left.length;
    const padding=Math.max(0,rows-summary.length-left.length);
    this.#insertedRows=padding+summary.length;
    this.#insertAt=this.#insertedRows?(this.#body.children[0]?.render(bodyWidth).length??0):0;
    // Keep the document at the top and the editor/footer below the flexible space.
    if(this.#insertedRows)left.splice(this.#insertAt,0,...Array<string>(padding).fill(''),...summary.map(s=>truncateToWidth(s,width,'…')));
    if(!enabled){this.#offset=0;return this.#style(left,width);}
    if(!wide){this.#offset=0;return this.#style(left,width);}
    let right=this.#sidebar(side);
    if(rows){
      const top=right.slice(0,-1).slice(0,Math.max(0,rows-1));
      right=[...top,...Array<string>(Math.max(0,rows-1-top.length)).fill(''),right.at(-1)??''];
    }
    const height=Math.max(left.length,right.length);
    const agents=right.findIndex(row=>/^\[[+-]\] Agents(?:\s|$)/.test(stripTerminalSequences(row)));
    if(agents>=0)this.#agentsRow=height-right.length+agents;
    this.#height=height;
    this.#offset=height-left.length;
    return this.#style(Array.from({length:height},(_,i)=>{
      const text=left[i-this.#offset]??'',rhs=right[i-(height-right.length)]??'';
      return text+' '.repeat(Math.max(0,this.#left-visibleWidth(text)))+' │ '+rhs;
    }),width);
  }
  override invalidate(){this.#body.invalidate();}
  override handleMouse(event:TuiMouseEvent) {
    if(this.#wide&&event.type==='click'&&event.button==='left'&&event.y===this.#agentsRow&&event.x>=this.#left+3&&event.x<event.width) {
      this.#action?.('agents');
      return {handled:true as const,target:{component:this,originX:0,originY:0,width:event.width,height:event.height}};
    }
    if(this.#wide&&event.type==='click'&&event.button==='left'&&event.y===this.#height-1&&event.x>=this.#left+3&&event.x<this.#left+27) {
      const column=event.x-this.#left-3;
      this.#action?.(column<10?'settings':column<17?'flow':'stop');
      return {handled:true as const,target:{component:this,originX:0,originY:0,width:event.width,height:event.height}};
    }
    if(event.x>=this.#left||event.y<this.#offset)return;
    const y=event.y-this.#offset;
    if(this.#insertedRows&&y>=this.#insertAt&&y<this.#insertAt+this.#insertedRows)return;
    const paddingBefore=y>=this.#insertAt+this.#insertedRows?this.#insertedRows:0;
    // The SDK derives absolute target coordinates from screenY and the adjusted y.
    return this.#body.handleMouse({...event,y:y-paddingBefore,width:this.#left,height:this.#bodyHeight});
  }
}
