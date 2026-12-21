import { useEffect, useMemo, useState } from "react";
import { Aperture, Box, ChevronDown, CircleHelp, FolderOpen, Grid2X2, ImagePlus, Layers3, Minus, MoreHorizontal, MousePointer2, Plus, Search, Settings2, Sparkles, Trash2, Upload, WandSparkles } from "lucide-react";
import Stage from "./components/Stage";
import type { AssetImage, LibraryAsset, StageItem } from "./types";
export default function App() {
  const [assets,setAssets]=useState<LibraryAsset[]>([]);
  const [images,setImages]=useState<Record<string,AssetImage>>({});
  const [items,setItems]=useState<StageItem[]>([]);
  const [selectedAsset,setSelectedAsset]=useState<string|null>(null);
  const [selectedItem,setSelectedItem]=useState<string|null>(null);
  const [query,setQuery]=useState(""); const [grid,setGrid]=useState(true); const [zoom,setZoom]=useState(100);
  const [tab,setTab]=useState<"assets"|"families">("assets");
  const desktop=Boolean(window.dreamArt?.isDesktop);
  const loadImage=async(a:LibraryAsset)=>{if(!window.dreamArt)return;const d=await window.dreamArt.readAsset(a.id);const src="data:"+d.mimeType+";base64,"+d.base64;const image=new Image();image.onload=()=>setImages(old=>({...old,[a.id]:{src,width:image.naturalWidth,height:image.naturalHeight}}));image.src=src;};
  useEffect(()=>{if(!window.dreamArt)return;void window.dreamArt.listAssets().then(list=>{setAssets(list);list.forEach(a=>void loadImage(a));});},[]);
  const filtered=useMemo(()=>assets.filter(a=>a.name.toLowerCase().includes(query.toLowerCase())),[assets,query]);
  const selected=items.find(i=>i.id===selectedItem);
  const importFiles=async()=>{if(!window.dreamArt)return;const added=await window.dreamArt.importAssets();if(!added.length)return;setAssets(old=>[...old,...added]);added.forEach(a=>void loadImage(a));};
  const placeAsset=(asset:LibraryAsset)=>{setSelectedAsset(asset.id);const id=crypto.randomUUID();setItems(old=>[...old,{id,assetId:asset.id,x:90+old.length*18,y:90+old.length*14,scale:1,z:old.length}]);setSelectedItem(id);};
  const moveItem=(id:string,x:number,y:number)=>setItems(old=>old.map(i=>i.id===id?{...i,x,y}:i));
  const updateScale=(delta:number)=>{if(!selectedItem)return;setItems(old=>old.map(i=>i.id===selectedItem?{...i,scale:Math.max(.2,Math.min(3,i.scale+delta))}:i));};
  const removeSelected=()=>{if(!selectedItem)return;setItems(old=>old.filter(i=>i.id!==selectedItem));setSelectedItem(null);};
  return <div className="app-shell">
    <header className="topbar"><div className="brand"><div className="brand-mark"><Aperture size={19}/></div><div><strong>Dream Art Studio</strong><small>2D ASSET WORKSPACE</small></div></div><div className="project-switch"><span className="project-dot"/><span>Dream Home · Asset Project</span><ChevronDown size={14}/></div><div className="top-actions"><span className="save-state"><span/>本地工作区</span><button className="icon-btn" title="设置"><Settings2 size={17}/></button><div className="avatar">D</div></div></header>
    <div className="workspace">
      <aside className="left-panel"><div className="panel-heading"><div><span className="eyebrow">LIBRARY</span><h2>资产库</h2></div><button className="icon-btn" title="更多"><MoreHorizontal size={18}/></button></div>
        <div className="tabs"><button className={tab==="assets"?"active":""} onClick={()=>setTab("assets")}>全部资产 <span>{assets.length}</span></button><button className={tab==="families"?"active":""} onClick={()=>setTab("families")}>Asset Family</button></div>
        {tab==="assets"? <><div className="searchbox"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="搜索资产名称..." /></div><div className="asset-toolbar"><span>SPRITES <b>{filtered.length}</b></span><button onClick={importFiles}><Plus size={14}/> 导入</button></div>
          <div className="asset-list">{filtered.map(a=><button key={a.id} className={"asset-card "+(selectedAsset===a.id?"chosen":"")} onClick={()=>placeAsset(a)}><div className="asset-thumb">{images[a.id]?<img src={images[a.id].src}/>:<ImagePlus size={22}/>}</div><div className="asset-info"><strong>{a.name}</strong><small>{images[a.id]?images[a.id].width+" × "+images[a.id].height:"读取中..."}</small></div><span className="asset-more"><MoreHorizontal size={15}/></span></button>)}
          {!filtered.length&&<div className="empty-assets"><div className="empty-icon"><FolderOpen size={23}/></div><strong>{assets.length?"没有匹配的资产":"资产库还是空的"}</strong><p>导入 PNG、JPG 或 WebP 图片，开始整理你的 Sprite 资源。</p><button className="primary small" onClick={importFiles}><Upload size={14}/> 导入图片</button></div>}
        </div></>:<div className="family-empty"><div className="empty-icon"><Layers3 size={23}/></div><strong>Asset Family 即将开放</strong><p>这里将管理树木、灌木、建筑等资产家族，以及继承的风格与规格。</p></div>}
        <div className="panel-footer"><div className="storage-icon"><Box size={16}/></div><div><strong>本地资产空间</strong><small>{desktop?"数据保存在本机应用目录":"浏览器预览模式"}</small></div><span className="online-dot"/></div>
      </aside>
      <main className="center-panel"><div className="stage-toolbar"><div className="breadcrumb"><span>工作区</span><span>/</span><strong>场景预览</strong></div><div className="tool-actions"><button className="tool-btn active"><MousePointer2 size={15}/><span>选择</span></button><button className={"tool-btn "+(grid?"active":"")} onClick={()=>setGrid(!grid)}><Grid2X2 size={15}/><span>网格</span></button><i/><button className="tool-btn" onClick={()=>setZoom(Math.max(30,zoom-10))}><Minus size={15}/></button><span className="zoom-value">{zoom}%</span><button className="tool-btn" onClick={()=>setZoom(Math.min(180,zoom+10))}><Plus size={15}/></button></div></div>
        <div className="stage-wrap"><div className="stage-meta"><span><span className="live-dot"/> LIVE PREVIEW</span><span>CANVAS 2D · SPRITE COMPOSITION</span></div><div className="stage-frame" style={{transform:"scale("+(zoom/100)+")"}}><Stage items={items} images={images} selectedId={selectedItem} onSelect={setSelectedItem} onMove={moveItem} showGrid={grid}/></div>{!items.length&&<div className="stage-empty"><div className="stage-empty-mark"><WandSparkles size={25}/></div><strong>从第一张 Sprite 开始构建</strong><p>从左侧资产库选择一张图片，添加到场景中。<br/>你可以拖动它来调整组合位置。</p><button className="primary" onClick={importFiles}><Upload size={15}/> 导入第一张图片</button></div>}</div>
        <div className="bottom-status"><span><span className="status-dot"/> READY</span><span>{items.length} OBJECTS</span><span>2D WORKSPACE</span><span className="status-spacer"/><span>坐标空间 · PIXEL</span></div>
      </main>
      <aside className="right-panel"><div className="panel-heading"><div><span className="eyebrow">INSPECTOR</span><h2>属性检查器</h2></div><button className="icon-btn"><MoreHorizontal size={18}/></button></div>
        {selected? <><div className="inspector-preview">{images[selected.assetId]&&<img src={images[selected.assetId].src}/>}</div><div className="inspector-title"><strong>{assets.find(a=>a.id===selected.assetId)?.name??"Sprite"}</strong><small>SPRITE INSTANCE</small></div><section className="inspector-section"><div className="section-title">TRANSFORM <button className="text-action" onClick={()=>moveItem(selected.id,90,90)}>重置位置</button></div><div className="field-grid"><label><span>位置 X</span><input value={Math.round(selected.x)} readOnly/></label><label><span>位置 Y</span><input value={Math.round(selected.y)} readOnly/></label><label><span>缩放</span><input value={Math.round(selected.scale*100)+"%"} readOnly/></label><label><span>层级 Z</span><input value={selected.z} readOnly/></label></div><div className="scale-actions"><button onClick={()=>updateScale(-.1)}>缩小</button><button onClick={()=>updateScale(.1)}>放大</button></div></section><section className="inspector-section"><div className="section-title">ASSET INFO</div><div className="info-row"><span>Anchor</span><b>默认中心</b></div><div className="info-row"><span>Footprint</span><b>未定义</b></div><div className="info-row"><span>审核状态</span><b className="pending"><span/>待审核</b></div></section><button className="danger-action" onClick={removeSelected}><Trash2 size={14}/> 从场景移除</button></>:<div className="inspector-empty"><div className="empty-icon"><MousePointer2 size={22}/></div><strong>未选择对象</strong><p>选择画布中的 Sprite 查看和调整它的属性。</p></div>}
        <div className="inspector-bottom"><div className="tip-icon"><CircleHelp size={15}/></div><p>选中场景中的对象后，可以在这里检查其位置、缩放和资产信息。</p></div>
      </aside>
    </div>
    <footer className="app-footer"><span>Dream Art Studio <b>v0.1.0</b></span><span>为 2D / 2.5D 游戏资产生产而设计</span><span className="footer-right"><Sparkles size={13}/> ARTIST IN CONTROL</span></footer>
  </div>;
}
