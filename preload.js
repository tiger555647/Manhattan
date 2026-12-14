const { contextBridge } = require("electron");
contextBridge.exposeInMainWorld("desktopInfo", Object.freeze({
  appName: "Manhattan Freeflight",
  offline: true,
  electronTarget: "22.3.27"
}));