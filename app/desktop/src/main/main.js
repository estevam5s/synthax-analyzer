const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const si = require('systeminformation');

let mainWindow;

const isDev = process.env.NODE_ENV !== 'production';

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    frame: true,
    titleBarStyle: 'default',
    icon: path.join(__dirname, '../../public/icon.png'),
  });

  // Carregar a aplicação
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers para comunicação com o renderer

// Obter informações do sistema
ipcMain.handle('get-system-info', async () => {
  try {
    const [cpu, mem, os, graphics] = await Promise.all([
      si.cpu(),
      si.mem(),
      si.osInfo(),
      si.graphics(),
    ]);

    return {
      cpu: {
        manufacturer: cpu.manufacturer,
        brand: cpu.brand,
        speed: cpu.speed,
        cores: cpu.cores,
        physicalCores: cpu.physicalCores,
      },
      memory: {
        total: mem.total,
        free: mem.free,
        used: mem.used,
      },
      os: {
        platform: os.platform,
        distro: os.distro,
        release: os.release,
        arch: os.arch,
        hostname: os.hostname,
      },
      graphics: {
        controllers: graphics.controllers.map(c => ({
          model: c.model,
          vendor: c.vendor,
          vram: c.vram,
        })),
      },
    };
  } catch (error) {
    console.error('Erro ao obter informações do sistema:', error);
    return null;
  }
});

// Executar código e medir performance
ipcMain.handle('execute-code', async (event, { code, language }) => {
  const vm = require('vm');
  const startTime = process.hrtime.bigint();
  const startMemory = process.memoryUsage();

  try {
    let result;

    if (language === 'javascript') {
      // Criar contexto sandbox seguro
      const sandbox = {
        console: {
          log: (...args) => {
            result = args.join(' ');
          }
        },
        Math,
        Array,
        Object,
        String,
        Number,
        Boolean,
        Date,
        JSON,
        Set,
        Map,
      };

      const context = vm.createContext(sandbox);

      // Executar código com timeout
      result = vm.runInContext(code, context, {
        timeout: 5000,
        displayErrors: true,
      });
    } else {
      // Para outras linguagens, retornar mensagem
      result = 'Execução direta suportada apenas para JavaScript. Use análise estática para outras linguagens.';
    }

    const endTime = process.hrtime.bigint();
    const endMemory = process.memoryUsage();

    const executionTime = Number(endTime - startTime) / 1000000; // Converter para ms
    const memoryUsed = {
      heapUsed: endMemory.heapUsed - startMemory.heapUsed,
      external: endMemory.external - startMemory.external,
    };

    return {
      success: true,
      result,
      performance: {
        executionTime,
        memoryUsed,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
});

// Análise de complexidade
ipcMain.handle('analyze-complexity', async (event, { code, language }) => {
  // Esta é uma implementação simplificada
  // Na versão completa, você usaria parsers específicos para cada linguagem
  const acorn = require('acorn');
  const walk = require('acorn-walk');

  try {
    let complexity = {
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      analysis: [],
    };

    if (language === 'javascript') {
      const ast = acorn.parse(code, { ecmaVersion: 2020 });

      let loopDepth = 0;
      let maxLoopDepth = 0;
      let recursiveCalls = 0;
      let arrayOperations = 0;

      walk.simple(ast, {
        ForStatement: () => {
          loopDepth++;
          maxLoopDepth = Math.max(maxLoopDepth, loopDepth);
          complexity.analysis.push('Loop detectado');
        },
        WhileStatement: () => {
          loopDepth++;
          maxLoopDepth = Math.max(maxLoopDepth, loopDepth);
          complexity.analysis.push('Loop while detectado');
        },
        CallExpression: (node) => {
          if (node.callee.type === 'Identifier') {
            // Detectar chamadas recursivas (simplificado)
            recursiveCalls++;
          }
          // Detectar métodos de array
          if (node.callee.property) {
            const methodName = node.callee.property.name;
            if (['map', 'filter', 'reduce', 'forEach'].includes(methodName)) {
              arrayOperations++;
              complexity.analysis.push(`Operação de array: ${methodName}`);
            }
          }
        },
      });

      // Determinar complexidade baseado na análise
      if (maxLoopDepth === 0 && recursiveCalls === 0) {
        complexity.timeComplexity = 'O(1)';
      } else if (maxLoopDepth === 1) {
        complexity.timeComplexity = 'O(n)';
      } else if (maxLoopDepth === 2) {
        complexity.timeComplexity = 'O(n²)';
      } else if (maxLoopDepth === 3) {
        complexity.timeComplexity = 'O(n³)';
      } else if (recursiveCalls > 0) {
        complexity.timeComplexity = 'O(2ⁿ)';
        complexity.analysis.push('Possível recursão detectada');
      }

      if (arrayOperations > 0) {
        complexity.analysis.push(`${arrayOperations} operações de array detectadas`);
      }
    }

    return {
      success: true,
      complexity,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
});
