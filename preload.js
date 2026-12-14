const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopApp', {
  systemAudioStatus: () => ipcRenderer.invoke('system-audio-status'),
  openSystemAudioSettings: () => ipcRenderer.invoke('open-system-audio-settings')
});
