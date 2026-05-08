const { app, BrowserWindow } = require("electron");
const path = require("path");

function createMainWindow() {
  const mainWindow = new BrowserWindow({
    width: 400,
    height: 430,
    title: "WorkFaster",
  });

  const startUrl = `file://${path.join(__dirname, "../build/index.html")}`;

  mainWindow.loadURL(startUrl);
}

app.whenReady().then(createMainWindow);