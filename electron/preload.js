const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("classicforge", {
  desktop: true,
});
