import { contextBridge, ipcRenderer } from "electron";
export type LibraryAsset = {id:string;name:string;fileName:string;mimeType:string;width:number;height:number;size:number;importedAt:string};
const api={isDesktop:true,listAssets:():Promise<LibraryAsset[]>=>ipcRenderer.invoke("library:list"),importAssets:():Promise<LibraryAsset[]>=>ipcRenderer.invoke("library:import"),readAsset:(id:string):Promise<{mimeType:string;base64:string}>=>ipcRenderer.invoke("library:readAsset",id),removeAsset:(id:string):Promise<LibraryAsset[]>=>ipcRenderer.invoke("library:remove",id)};
contextBridge.exposeInMainWorld("dreamArt",api);
