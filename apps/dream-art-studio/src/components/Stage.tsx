import { useEffect, useRef } from "react";
import type { AssetImage, StageItem } from "../types";

type Props = {
  items: StageItem[];
  images: Record<string, AssetImage>;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onMove: (id: string, x: number, y: number) => void;
  showGrid: boolean;
};

export default function Stage({ items, images, selectedId, onSelect, onMove, showGrid }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ id: string; dx: number; dy: number } | null>(null);
  const imageCache = useRef(new Map<string, HTMLImageElement>());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = "#202329";
      ctx.fillRect(0, 0, rect.width, rect.height);

      if (showGrid) {
        ctx.strokeStyle = "rgba(255,255,255,.055)";
        ctx.lineWidth = 1;
        for (let x = 0; x < rect.width; x += 32) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, rect.height);
          ctx.stroke();
        }
        for (let y = 0; y < rect.height; y += 32) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(rect.width, y);
          ctx.stroke();
        }
      }

      for (const item of [...items].sort((a, b) => a.z - b.z)) {
        const asset = images[item.assetId];
        if (!asset) continue;

        let image = imageCache.current.get(asset.src);
        if (!image) {
          image = new Image();
          image.onload = draw;
          image.src = asset.src;
          imageCache.current.set(asset.src, image);
        }

        const w = Math.min(260, asset.width || 180) * item.scale;
        const h = (asset.height && asset.width ? w * asset.height / asset.width : 160) * item.scale;
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,.28)";
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 8;
        if (image.complete && image.naturalWidth > 0) {
          ctx.drawImage(image, item.x, item.y, w, h);
        }
        ctx.restore();

        if (item.id === selectedId) {
          ctx.strokeStyle = "#d9b982";
          ctx.lineWidth = 1.5;
          ctx.setLineDash([5, 4]);
          ctx.strokeRect(item.x - 4, item.y - 4, w + 8, h + 8);
          ctx.setLineDash([]);
        }
      }
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [items, images, selectedId, showGrid]);

  const locate = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const pointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const point = locate(event);
    for (const item of [...items].sort((a, b) => b.z - a.z)) {
      const asset = images[item.assetId];
      if (!asset) continue;
      const width = Math.min(260, asset.width || 180) * item.scale;
      const height = (asset.height && asset.width ? width * asset.height / asset.width : 160) * item.scale;
      if (
        point.x >= item.x && point.x <= item.x + width &&
        point.y >= item.y && point.y <= item.y + height
      ) {
        drag.current = { id: item.id, dx: point.x - item.x, dy: point.y - item.y };
        onSelect(item.id);
        event.currentTarget.setPointerCapture(event.pointerId);
        return;
      }
    }
    onSelect(null);
  };

  const pointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drag.current) return;
    const point = locate(event);
    onMove(
      drag.current.id,
      Math.max(0, point.x - drag.current.dx),
      Math.max(0, point.y - drag.current.dy),
    );
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <canvas
      ref={canvasRef}
      className="stage-canvas"
      onPointerDown={pointerDown}
      onPointerMove={pointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      aria-label="Sprite composition stage"
    />
  );
}
