import { app, BrowserWindow, dialog, ipcMain } from "electron";
import { copyFile, mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { z } from "zod";

const here = path.dirname(fileURLToPath(import.meta.url));
const isDev = !app.isPackaged;
const dataRoot = () => path.join(app.getPath("userData"), "dream-art-studio");
const assetRoot = () => path.join(dataRoot(), "assets");
const manifestPath = () => path.join(dataRoot(), "library.json");

const AssetSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  fileName: z.string().regex(/^[0-9a-f-]{36}\.(png|jpg|jpeg|webp|gif)$/i),
  mimeType: z.enum(["image/png", "image/jpeg", "image/webp", "image/gif"]),
  width: z.number().int().nonnegative(),
  height: z.number().int().nonnegative(),
  size: z.number().int().nonnegative(),
  importedAt: z.string().datetime(),
}).superRefine((asset, context) => {
  if (!asset.fileName.startsWith(asset.id)) {
    context.addIssue({ code: z.ZodIssueCode.custom, message: "Asset filename must match its ID", path: ["fileName"] });
  }
});

type LibraryAsset = z.infer<typeof AssetSchema>;

async function readLibrary(): Promise<LibraryAsset[]> {
  let source: string;
  try {
    source = await readFile(manifestPath(), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  // A malformed manifest is an integrity error, not an empty library.
  return z.array(AssetSchema).parse(JSON.parse(source));
}

async function writeLibrary(assets: LibraryAsset[]): Promise<void> {
  const validated = z.array(AssetSchema).parse(assets);
  await mkdir(dataRoot(), { recursive: true });
  const destination = manifestPath();
  const temporary = `${destination}.${randomUUID()}.tmp`;
  await writeFile(temporary, JSON.stringify(validated, null, 2), "utf8");
  await rename(temporary, destination);
}

async function createWindow() {
  const win = new BrowserWindow({
    width: 1500,
    height: 940,
    minWidth: 1080,
    minHeight: 680,
    backgroundColor: "#15171b",
    title: "Dream Art Studio",
    webPreferences: {
      preload: path.join(here, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  if (isDev) await win.loadURL("http://127.0.0.1:5178");
  else await win.loadFile(path.join(here, "../dist/index.html"));
}

app.whenReady().then(async () => {
  await mkdir(assetRoot(), { recursive: true });

  ipcMain.handle("library:list", async () => readLibrary());

  ipcMain.handle("library:import", async () => {
    const picked = await dialog.showOpenDialog({
      title: "导入美术资产",
      properties: ["openFile", "multiSelections"],
      filters: [{ name: "Images", extensions: ["png", "jpg", "jpeg", "webp", "gif"] }],
    });
    if (picked.canceled) return [];

    const current = await readLibrary();
    const added: LibraryAsset[] = [];

    for (const source of picked.filePaths) {
      const info = await stat(source);
      if (!info.isFile()) continue;

      const extension = path.extname(source).toLowerCase();
      const mimeType = ({
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
        ".gif": "image/gif",
      } as const)[extension as ".png" | ".jpg" | ".jpeg" | ".webp" | ".gif"];

      if (!mimeType) continue;

      const id = randomUUID();
      const fileName = id + extension;
      await copyFile(source, path.join(assetRoot(), fileName));
      const asset = AssetSchema.parse({
        id,
        name: path.basename(source, extension),
        fileName,
        mimeType,
        width: 0,
        height: 0,
        size: info.size,
        importedAt: new Date().toISOString(),
      });
      current.push(asset);
      added.push(asset);
    }

    await writeLibrary(current);
    return added;
  });

  ipcMain.handle("library:readAsset", async (_event, id: string) => {
    const safeId = z.string().uuid().parse(id);
    const asset = (await readLibrary()).find((item) => item.id === safeId);
    if (!asset) throw new Error("Asset not found");

    const bytes = await readFile(path.join(assetRoot(), asset.fileName));
    return { mimeType: asset.mimeType, base64: bytes.toString("base64") };
  });

  ipcMain.handle("library:remove", async (_event, id: string) => {
    const safeId = z.string().uuid().parse(id);
    const current = await readLibrary();
    const removed = current.find((item) => item.id === safeId);
    const remaining = current.filter((item) => item.id !== safeId);

    await writeLibrary(remaining);
    if (removed) {
      const filePath = path.join(assetRoot(), removed.fileName);
      try {
        const fileInfo = await stat(filePath);
        if (fileInfo.isFile()) {
          const { unlink } = await import("node:fs/promises");
          await unlink(filePath);
        }
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      }
    }
    return remaining;
  });

  await createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) void createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
