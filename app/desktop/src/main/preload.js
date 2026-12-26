const { contextBridge, ipcRenderer } = require('electron');

// Expor APIs seguras para o renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Informações do sistema
  getSystemInfo: () => ipcRenderer.invoke('get-system-info'),

  // Execução de código
  executeCode: (data) => ipcRenderer.invoke('execute-code', data),

  // Análise de complexidade
  analyzeComplexity: (data) => ipcRenderer.invoke('analyze-complexity', data),

  // Plataforma
  platform: process.platform,

  // Versão do Electron
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron,
  },
});
