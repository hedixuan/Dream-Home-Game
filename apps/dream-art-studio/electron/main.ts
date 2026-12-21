import { app, BrowserWindow, dialog, ipcMain } from "electron";
import { copyFile, mkdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { z } from "zod";
const here = path.dirname(fileURLToPath(import.meta.url));
const isDev = !app.isPackaged;
const dataRoot = () => path.join(app.getPath("userData"), "dream-art-studio");
const assetRoot = () => path.join(dataRoot(), "assets");
const manifestPath = () => path.join(dataRoot(), "library.json");
const AssetSchema = z.object({ id:z.string().uuid(),name:z.string(),fileName:z.string(),mimeType:z.string(),width:z.number().nonnegative(),height:z.number().nonnegative(),size:z.number().nonnegative(),importedAt:z.string() });
async function readLibrary() { try { return z.array(AssetSchema).parse(JSON.parse(await readFile(manifestPath(),"utf8"))); } catch { return []; } }
async function createWindow() {
 const win=new BrowserWindow({width:1500,height:940,minWidth:1080,minHeight:680,backgroundColor:"#15171b",title:"Dream Art Studio",webPreferences:{preload:path.join(here,"preload.cjs"),contextIsolation:true,nodeIntegration:false,sandbox:true}});
 if(isDev) await win.loadURL("http://127.0.0.1:5178"); else await win.loadFile(path.join(here,"../dist/index.html"));
}
app.whenReady().then(async()=>{
 await mkdir(assetRoot(),{recursive:true});
 ipcMain.handle("library:list",async()=>readLibrary());
 ipcMain.handle("library:import",async()=>{
  const picked=await dialog.showOpenDialog({title:"导入美术资产",properties:["openFile","multiSelections"],filters:[{name:"Images",extensions:["png","jpg","jpeg","webp","gif"]}]});
  if(picked.canceled)return [];
  const current=await readLibrary();const added=[];
  for(const source of picked.filePaths){const info=await stat(source);const ext=path.extname(source).toLowerCase();const id=randomUUID();const fileName=id+ext;await copyFile(source,path.join(assetRoot(),fileName));
   const mimeType=({".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif"} as Record<string,string>)[ext]??"application/octet-stream";
   const item=AssetSchema.parse({id,name:path.basename(source,ext),fileName,mimeType,width:0,height:0,size:info.size,importedAt:new Date().toISOString()});current.push(item);added.push(item);}
  await writeFile(manifestPath(),JSON.stringify(current,null,2),"utf8");return added;
 });
 ipcMain.handle("library:readAsset",async(_event,id:string)=>{const safeId=z.string().uuid().parse(id);const item=(await readLibrary()).find(x=>x.id===safeId);if(!item)throw new Error("Asset not found");const bytes=await readFile(path.join(assetRoot(),item.fileName));return {mimeType:item.mimeType,base64:bytes.toString("base64")};});
 ipcMain.handle("library:remove",async(_event,id:string)=>{const safeId=z.string().uuid().parse(id);const current=await readLibrary();const target=current.find(x=>x.id===safeId);const items=current.filter(x=>x.id!==safeId);if(target)await unlink(path.join(assetRoot(),target.fileName)).catch(()=>undefined);await writeFile(manifestPath(),JSON.stringify(items,null,2),"utf8");return items;});
 await createWindow();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)void createWindow();});
});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit();});
