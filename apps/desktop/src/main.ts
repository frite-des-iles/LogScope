import { app, BrowserWindow } from "electron";

function createWindow(): void {
  const win = new BrowserWindow({ width: 1024, height: 768 });
  win.loadURL("data:text/html,<h1>LogScope</h1><p>Application desktop en cours d'initialisation.</p>");
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
