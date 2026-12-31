const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('titlebar', {
  minimize: () => ipcRenderer.send('window:minimize'),
  toggleMaximize: () => ipcRenderer.send('window:toggle-maximize'),
  close: () => ipcRenderer.send('window:close'),
  toggleAlwaysOnTop: () => ipcRenderer.send('window:toggle-always-on-top'),
  goBack: () => ipcRenderer.send('nav:back'),
  goForward: () => ipcRenderer.send('nav:forward'),
  reload: () => ipcRenderer.send('nav:reload'),
  openExternal: () => ipcRenderer.send('nav:open-external'),
  onTitleChange: (cb) => ipcRenderer.on('window:title', (_e, t) => cb(t)),
  onMaximizeChange: (cb) => ipcRenderer.on('window:maximized', (_e, m) => cb(m)),
  onStateChange: (cb) => ipcRenderer.on('window:state', (_e, s) => cb(s)),
});
