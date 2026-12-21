import { useEffect, useRef } from "react";
import type { AssetImage, StageItem } from "../types";
type Props = { items: StageItem[]; images: Record<string, AssetImage>; selectedId: string | null; onSelect: (id: string | null) => void; onMove: (id: string, x: number, y: number) => void; showGrid: boolean };
export default function Stage({ items, images, selectedId, onSelect, onMove, showGrid }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ id: string; dx: number; dy: number } | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const draw = () => {
      const rect = canvas.getBoundingClientRect(); const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext("2d"); if (!ctx) return; ctx.scale(dpr, dpr);
      ctx.fillStyle = "#202329"; ctx.fillRect(0, 0, rect.width, rect.height);
      if (showGrid) { ctx.strokeStyle = "rgba(255,255,255,.055)"; ctx.lineWidth = 1;
        for (let x = 0; x < rect.width; x += 32) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,rect.height); ctx.stroke(); }
        for (let y = 0; y < rect.height; y += 32) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(rect.width,y); ctx.stroke(); }
      }
      for (const item of [...items].sort((a,b)=>a.z-b.z)) {
        const image = images[item.assetId]; if (!image) continue;
        const img = new Image(); img.src = image.src;
        const w = Math.min(260, image.width || 180) * item.scale; const h = (image.height && image.width ? w * image.height / image.width : 160) * item.scale;
        ctx.save(); ctx.shadowColor = "rgba(0,0,0,.28)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8;
        if (img.complete && img.naturalWidth) ctx.drawImage(img, item.x, item.y, w, h);
        ctx.restore();
        if (item.id === selectedId) { ctx.strokeStyle = "#d9b982"; ctx.lineWidth = 1.5; ctx.setLineDash([5,4]); ctx.strokeRect(item.x-4,item.y-4,w+8,h+8); ctx.setLineDash([]); }
      }
    };
    draw(); const observer = new ResizeObserver(draw); observer.observe(canvas); return () => observer.disconnect();
  }, [items, images, selectedId, showGrid]);
  const locate = (event: React.PointerEvent<HTMLCanvasElement>) => { const r=event.currentTarget.getBoundingClientRect(); return {x:event.clientX-r.left,y:event.clientY-r.top}; };
  const pointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const p=locate(event);
    for(const item of [...items].sort((a,b)=>b.z-a.z)){ const image=images[item.assetId]; if(!image) continue; const w=Math.min(260,image.width||180)*item.scale; const h=(image.height&&image.width?w*image.height/image.width:160)*item.scale;
      if(p.x>=item.x&&p.x<=item.x+w&&p.y>=item.y&&p.y<=item.y+h){ drag.current={id:item.id,dx:p.x-item.x,dy:p.y-item.y}; onSelect(item.id); event.currentTarget.setPointerCapture(event.pointerId); return; }
    } onSelect(null);
  };
  const pointerMove=(event:React.PointerEvent<HTMLCanvasElement>)=>{if(!drag.current)return;const p=locate(event);onMove(drag.current.id,Math.max(0,p.x-drag.current.dx),Math.max(0,p.y-drag.current.dy));};
  return <canvas ref={canvasRef} className="stage-canvas" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={()=>{drag.current=null;}} onPointerCancel={()=>{drag.current=null;}} aria-label="Sprite composition stage" />;
}
