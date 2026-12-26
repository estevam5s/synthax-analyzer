// Type definitions for Electron API
export interface ElectronAPI {
  getSystemInfo: () => Promise<SystemInfo>;
  executeCode: (data: ExecuteCodeParams) => Promise<ExecuteCodeResult>;
  analyzeComplexity: (data: AnalyzeComplexityParams) => Promise<AnalyzeComplexityResult>;
  platform: string;
  versions: {
    node: string;
    chrome: string;
    electron: string;
  };
}

export interface SystemInfo {
  cpu: {
    manufacturer: string;
    brand: string;
    speed: number;
    cores: number;
    physicalCores: number;
  };
  memory: {
    total: number;
    free: number;
    used: number;
  };
  os: {
    platform: string;
    distro: string;
    release: string;
    arch: string;
    hostname: string;
  };
  graphics: {
    controllers: Array<{
      model: string;
      vendor: string;
      vram: number;
    }>;
  };
}

export interface ExecuteCodeParams {
  code: string;
  language: string;
}

export interface ExecuteCodeResult {
  success: boolean;
  result?: any;
  error?: string;
  performance?: {
    executionTime: number;
    memoryUsed: {
      heapUsed: number;
      external: number;
    };
  };
}

export interface AnalyzeComplexityParams {
  code: string;
  language: string;
}

export interface AnalyzeComplexityResult {
  success: boolean;
  complexity?: {
    timeComplexity: string;
    spaceComplexity: string;
    analysis: string[];
  };
  error?: string;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
