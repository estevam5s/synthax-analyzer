import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Smartphone,
  Tablet,
  Monitor,
  Brain,
  Bell,
  BookOpen,
  Code2,
  Trophy,
  Users,
  BarChart3,
  Clock,
  CheckCircle2,
  Wifi,
  X,
  Maximize2,
  Minimize2,
  RotateCw,
  Download,
  Share2,
  Play,
  Pause,
  RefreshCw,
  Camera,
  Sun,
  Moon,
  Zap,
  Settings,
  Grid3x3,
  Eye,
  EyeOff,
  Ruler,
  Palette,
  Monitor as MonitorIcon
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

type DeviceType = 'phone' | 'tablet' | 'desktop';
type Orientation = 'portrait' | 'landscape';
type Theme = 'light' | 'dark' | 'auto';

interface Device {
  id: string;
  name: string;
  brand: string;
  type: DeviceType;
  icon: any;
  specs: string;
  os: string;
  year: string;
  color: string;
  dimensions: { width: number; height: number };
  ppi: number;
  hasNotch: boolean;
  bezels: 'thin' | 'medium' | 'thick';
}

const DeviceTester = () => {
  const [activeDevice, setActiveDevice] = useState<string>('iphone-15-pro');
  const [orientation, setOrientation] = useState<Orientation>('portrait');
  const [activeScreen, setActiveScreen] = useState<'home' | 'lessons' | 'progress' | 'achievements' | 'community'>('home');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [expandedLesson, setExpandedLesson] = useState<number | null>(null);
  const [scale, setScale] = useState(35);
  const [showRuler, setShowRuler] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [deviceTheme, setDeviceTheme] = useState<Theme>('auto');
  const [fps, setFps] = useState(60);
  const [isRecording, setIsRecording] = useState(false);
  const [showBezels, setShowBezels] = useState(true);
  const [showStatusBar, setShowStatusBar] = useState(true);
  const [filterBrand, setFilterBrand] = useState<string>('all');
  const [filterType, setFilterType] = useState<DeviceType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.title = "Device Tester Pro — AlgoMaster";
  }, []);

  const devices: Device[] = [
    // iPhones
    {
      id: 'iphone-15-pro-max',
      name: 'iPhone 15 Pro Max',
      brand: 'Apple',
      type: 'phone',
      icon: Smartphone,
      specs: '6.7" OLED • A17 Pro',
      os: 'iOS 17',
      year: '2023',
      color: 'from-blue-600 to-cyan-500',
      dimensions: { width: 430, height: 932 },
      ppi: 460,
      hasNotch: true,
      bezels: 'thin'
    },
    {
      id: 'iphone-15-pro',
      name: 'iPhone 15 Pro',
      brand: 'Apple',
      type: 'phone',
      icon: Smartphone,
      specs: '6.1" OLED • A17 Pro',
      os: 'iOS 17',
      year: '2023',
      color: 'from-blue-500 to-cyan-500',
      dimensions: { width: 393, height: 852 },
      ppi: 460,
      hasNotch: true,
      bezels: 'thin'
    },
    {
      id: 'iphone-14',
      name: 'iPhone 14',
      brand: 'Apple',
      type: 'phone',
      icon: Smartphone,
      specs: '6.1" OLED • A15 Bionic',
      os: 'iOS 16',
      year: '2022',
      color: 'from-indigo-500 to-blue-500',
      dimensions: { width: 390, height: 844 },
      ppi: 460,
      hasNotch: true,
      bezels: 'thin'
    },
    {
      id: 'iphone-13-mini',
      name: 'iPhone 13 Mini',
      brand: 'Apple',
      type: 'phone',
      icon: Smartphone,
      specs: '5.4" OLED • A15 Bionic',
      os: 'iOS 15',
      year: '2021',
      color: 'from-purple-500 to-indigo-500',
      dimensions: { width: 375, height: 812 },
      ppi: 476,
      hasNotch: true,
      bezels: 'thin'
    },

    // Samsung Galaxy
    {
      id: 'galaxy-s24-ultra',
      name: 'Galaxy S24 Ultra',
      brand: 'Samsung',
      type: 'phone',
      icon: Smartphone,
      specs: '6.8" AMOLED • Snapdragon 8 Gen 3',
      os: 'Android 14',
      year: '2024',
      color: 'from-green-600 to-emerald-500',
      dimensions: { width: 440, height: 960 },
      ppi: 505,
      hasNotch: false,
      bezels: 'thin'
    },
    {
      id: 'galaxy-s24',
      name: 'Galaxy S24',
      brand: 'Samsung',
      type: 'phone',
      icon: Smartphone,
      specs: '6.2" AMOLED • Snapdragon 8 Gen 3',
      os: 'Android 14',
      year: '2024',
      color: 'from-green-500 to-emerald-500',
      dimensions: { width: 412, height: 915 },
      ppi: 416,
      hasNotch: false,
      bezels: 'thin'
    },
    {
      id: 'galaxy-s23',
      name: 'Galaxy S23',
      brand: 'Samsung',
      type: 'phone',
      icon: Smartphone,
      specs: '6.1" AMOLED • Snapdragon 8 Gen 2',
      os: 'Android 13',
      year: '2023',
      color: 'from-teal-500 to-green-500',
      dimensions: { width: 412, height: 915 },
      ppi: 425,
      hasNotch: false,
      bezels: 'thin'
    },
    {
      id: 'galaxy-a54',
      name: 'Galaxy A54',
      brand: 'Samsung',
      type: 'phone',
      icon: Smartphone,
      specs: '6.4" AMOLED • Exynos 1380',
      os: 'Android 13',
      year: '2023',
      color: 'from-emerald-500 to-teal-500',
      dimensions: { width: 411, height: 914 },
      ppi: 403,
      hasNotch: false,
      bezels: 'medium'
    },

    // Motorola
    {
      id: 'moto-edge-40-pro',
      name: 'Moto Edge 40 Pro',
      brand: 'Motorola',
      type: 'phone',
      icon: Smartphone,
      specs: '6.67" OLED • Snapdragon 8 Gen 2',
      os: 'Android 13',
      year: '2023',
      color: 'from-cyan-500 to-blue-500',
      dimensions: { width: 412, height: 920 },
      ppi: 395,
      hasNotch: false,
      bezels: 'thin'
    },
    {
      id: 'moto-g73',
      name: 'Moto G73',
      brand: 'Motorola',
      type: 'phone',
      icon: Smartphone,
      specs: '6.5" LCD • MediaTek Dimensity 930',
      os: 'Android 13',
      year: '2023',
      color: 'from-sky-500 to-cyan-500',
      dimensions: { width: 412, height: 915 },
      ppi: 405,
      hasNotch: false,
      bezels: 'medium'
    },

    // Google Pixel
    {
      id: 'pixel-8-pro',
      name: 'Pixel 8 Pro',
      brand: 'Google',
      type: 'phone',
      icon: Smartphone,
      specs: '6.7" OLED • Google Tensor G3',
      os: 'Android 14',
      year: '2023',
      color: 'from-orange-500 to-red-500',
      dimensions: { width: 412, height: 915 },
      ppi: 489,
      hasNotch: false,
      bezels: 'thin'
    },
    {
      id: 'pixel-7a',
      name: 'Pixel 7a',
      brand: 'Google',
      type: 'phone',
      icon: Smartphone,
      specs: '6.1" OLED • Google Tensor G2',
      os: 'Android 13',
      year: '2023',
      color: 'from-amber-500 to-orange-500',
      dimensions: { width: 412, height: 915 },
      ppi: 429,
      hasNotch: false,
      bezels: 'medium'
    },

    // Tablets
    {
      id: 'ipad-pro-12',
      name: 'iPad Pro 12.9"',
      brand: 'Apple',
      type: 'tablet',
      icon: Tablet,
      specs: '12.9" Liquid Retina XDR • M2',
      os: 'iPadOS 17',
      year: '2023',
      color: 'from-purple-500 to-pink-500',
      dimensions: { width: 1024, height: 1366 },
      ppi: 264,
      hasNotch: false,
      bezels: 'thin'
    },
    {
      id: 'ipad-air',
      name: 'iPad Air',
      brand: 'Apple',
      type: 'tablet',
      icon: Tablet,
      specs: '10.9" Liquid Retina • M1',
      os: 'iPadOS 17',
      year: '2022',
      color: 'from-pink-500 to-rose-500',
      dimensions: { width: 820, height: 1180 },
      ppi: 264,
      hasNotch: false,
      bezels: 'medium'
    },
    {
      id: 'galaxy-tab-s9',
      name: 'Galaxy Tab S9',
      brand: 'Samsung',
      type: 'tablet',
      icon: Tablet,
      specs: '11" AMOLED • Snapdragon 8 Gen 2',
      os: 'Android 13',
      year: '2023',
      color: 'from-violet-500 to-purple-500',
      dimensions: { width: 800, height: 1280 },
      ppi: 274,
      hasNotch: false,
      bezels: 'medium'
    },

    // Desktop
    {
      id: 'desktop-fhd',
      name: 'Desktop Full HD',
      brand: 'Generic',
      type: 'desktop',
      icon: Monitor,
      specs: '1920x1080 • 24" Monitor',
      os: 'Chrome Browser',
      year: '2024',
      color: 'from-indigo-500 to-blue-500',
      dimensions: { width: 1920, height: 1080 },
      ppi: 92,
      hasNotch: false,
      bezels: 'thin'
    },
    {
      id: 'desktop-2k',
      name: 'Desktop 2K',
      brand: 'Generic',
      type: 'desktop',
      icon: Monitor,
      specs: '2560x1440 • 27" Monitor',
      os: 'Chrome Browser',
      year: '2024',
      color: 'from-blue-600 to-indigo-600',
      dimensions: { width: 2560, height: 1440 },
      ppi: 109,
      hasNotch: false,
      bezels: 'thin'
    }
  ];

  const currentDevice = devices.find(d => d.id === activeDevice)!;
  const brands = ['all', ...Array.from(new Set(devices.map(d => d.brand)))];

  const filteredDevices = devices.filter(device => {
    const matchesBrand = filterBrand === 'all' || device.brand === filterBrand;
    const matchesType = filterType === 'all' || device.type === filterType;
    const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         device.specs.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesType && matchesSearch;
  });

  const getDeviceScale = () => {
    return scale / 100;
  };

  const toggleOrientation = () => {
    if (currentDevice.type !== 'desktop') {
      setOrientation(prev => prev === 'portrait' ? 'landscape' : 'portrait');
      toast.success(`Orientação: ${orientation === 'portrait' ? 'Paisagem' : 'Retrato'}`);
    }
  };

  const getDeviceDimensions = () => {
    const dims = currentDevice.dimensions;
    if (orientation === 'landscape' && currentDevice.type !== 'desktop') {
      return { width: dims.height, height: dims.width };
    }
    return dims;
  };

  const handleDeviceChange = (deviceId: string) => {
    setActiveDevice(deviceId);
    const device = devices.find(d => d.id === deviceId)!;
    setOrientation('portrait');
    toast.success(`Mudando para ${device.name}`);
  };

  const handleScreenshot = () => {
    toast.success('Screenshot capturada!');
  };

  const handleRecording = () => {
    setIsRecording(!isRecording);
    toast.success(isRecording ? 'Gravação parada' : 'Gravação iniciada');
  };

  const handleReset = () => {
    setActiveScreen('home');
    setOrientation('portrait');
    setScale(35);
    setShowRuler(false);
    setShowGrid(false);
    toast.info('Estado resetado');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-xl sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/app-mobile" className="flex items-center gap-3 group">
              <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-xl group-hover:scale-110 transition-transform">
                <Brain className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Device Tester Pro
                </h1>
                <p className="text-xs text-muted-foreground">
                  Teste em 17 dispositivos • Totalmente interativo
                </p>
              </div>
            </Link>

            <div className="flex items-center gap-2">
              {isRecording && (
                <Badge variant="destructive" className="animate-pulse gap-2">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  REC
                </Badge>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={handleScreenshot}
                className="gap-2 hover:bg-primary/10"
              >
                <Camera className="h-4 w-4" />
                Screenshot
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast.success('Link copiado!')}
                className="gap-2 hover:bg-primary/10"
              >
                <Share2 className="h-4 w-4" />
                Compartilhar
              </Button>
              <Link to="/app-mobile">
                <Button variant="outline" size="sm" className="gap-2 hover:bg-destructive/10">
                  <X className="h-4 w-4" />
                  Fechar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid xl:grid-cols-[380px,1fr,320px] lg:grid-cols-[320px,1fr] gap-6 max-w-[2000px] mx-auto">
          {/* Left Sidebar - Device Library */}
          <div className="space-y-4">
            {/* Search and Filters */}
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-primary" />
                  Biblioteca de Dispositivos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Search */}
                <div>
                  <Label className="text-xs mb-2 block">Buscar</Label>
                  <Input
                    placeholder="iPhone, Galaxy, Pixel..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-9"
                  />
                </div>

                {/* Brand Filter */}
                <div>
                  <Label className="text-xs mb-2 block">Marca</Label>
                  <Select value={filterBrand} onValueChange={setFilterBrand}>
                    <SelectTrigger className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {brands.map(brand => (
                        <SelectItem key={brand} value={brand}>
                          {brand === 'all' ? 'Todas as Marcas' : brand}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Type Filter */}
                <div>
                  <Label className="text-xs mb-2 block">Tipo</Label>
                  <Select value={filterType} onValueChange={(v) => setFilterType(v as any)}>
                    <SelectTrigger className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="phone">Smartphones</SelectItem>
                      <SelectItem value="tablet">Tablets</SelectItem>
                      <SelectItem value="desktop">Desktop</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-2 border-t">
                  <p className="text-xs text-muted-foreground">
                    {filteredDevices.length} de {devices.length} dispositivos
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Device List */}
            <Card className="border-primary/20 shadow-lg">
              <CardContent className="p-4">
                <div className="space-y-2 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent pr-2">
                  {filteredDevices.map((device) => (
                    <button
                      key={device.id}
                      onClick={() => handleDeviceChange(device.id)}
                      className={`w-full p-3 rounded-xl border-2 transition-all text-left hover:scale-[1.02] active:scale-[0.98] group ${
                        activeDevice === device.id
                          ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                          : 'border-border hover:border-primary/40 hover:bg-accent/50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${device.color} shrink-0 group-hover:scale-110 transition-transform`}>
                          <device.icon className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <p className="font-semibold text-sm truncate">{device.name}</p>
                            {activeDevice === device.id && (
                              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mb-1">{device.specs}</p>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                              {device.os}
                            </Badge>
                            <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                              {device.year}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center - Device Preview */}
          <div className={`${isFullscreen ? 'fixed inset-0 z-50 bg-background' : 'relative'}`}>
            <div className="h-full flex flex-col">
              {/* Preview Controls */}
              <Card className="border-primary/20 shadow-lg mb-4">
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2">
                      <Button
                        variant={orientation === 'portrait' ? 'default' : 'outline'}
                        size="sm"
                        onClick={toggleOrientation}
                        disabled={currentDevice.type === 'desktop'}
                        className="gap-2"
                      >
                        <RotateCw className="h-4 w-4" />
                        Rotacionar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsFullscreen(!isFullscreen)}
                        className="gap-2"
                      >
                        {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleRecording}
                        className={`gap-2 ${isRecording ? 'bg-red-500/10 text-red-500' : ''}`}
                      >
                        {isRecording ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                    </div>

                    <div className="h-8 w-px bg-border" />

                    <div className="flex items-center gap-2">
                      <Button
                        variant={showGrid ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setShowGrid(!showGrid)}
                        className="gap-2"
                      >
                        <Grid3x3 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={showRuler ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setShowRuler(!showRuler)}
                        className="gap-2"
                      >
                        <Ruler className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={showBezels ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setShowBezels(!showBezels)}
                        className="gap-2"
                      >
                        {showBezels ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </Button>
                    </div>

                    <div className="h-8 w-px bg-border" />

                    <div className="flex items-center gap-3 flex-1">
                      <Label className="text-xs whitespace-nowrap">Escala:</Label>
                      <div className="flex-1 max-w-xs">
                        <Slider
                          value={[scale]}
                          onValueChange={([v]) => setScale(v)}
                          min={10}
                          max={100}
                          step={5}
                          className="flex-1"
                        />
                      </div>
                      <span className="text-sm font-medium min-w-[3rem] text-right">{scale}%</span>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleReset}
                      className="gap-2 ml-auto"
                    >
                      <RefreshCw className="h-4 w-4" />
                      Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Device Frame */}
              <div className="flex-1 flex items-center justify-center p-4 overflow-auto">
                <div className="relative">
                  {/* Device Badge */}
                  <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
                    <Badge className={`bg-gradient-to-r ${currentDevice.color} text-white px-4 py-1.5 shadow-lg`}>
                      <div className="flex items-center gap-2">
                        <currentDevice.icon className="h-4 w-4" />
                        <span className="font-semibold">{currentDevice.name}</span>
                        <span className="opacity-75">•</span>
                        <span className="opacity-90">{orientation === 'portrait' ? '📱' : '🔄'}</span>
                      </div>
                    </Badge>
                    {showRuler && (
                      <Badge variant="secondary" className="px-3 py-1">
                        {getDeviceDimensions().width} × {getDeviceDimensions().height}
                      </Badge>
                    )}
                  </div>

                  {/* Ruler Overlay */}
                  {showRuler && (
                    <div className="absolute -inset-8 pointer-events-none z-20">
                      {/* Horizontal ruler */}
                      <div className="absolute top-0 left-8 right-8 h-6 bg-card border border-border rounded flex items-center justify-center text-xs font-mono">
                        {getDeviceDimensions().width}px
                      </div>
                      {/* Vertical ruler */}
                      <div className="absolute left-0 top-8 bottom-8 w-6 bg-card border border-border rounded flex items-center justify-center text-xs font-mono writing-mode-vertical">
                        {getDeviceDimensions().height}px
                      </div>
                    </div>
                  )}

                  <div
                    className="relative transition-all duration-500 ease-out"
                    style={{
                      transform: `scale(${getDeviceScale()})`,
                      transformOrigin: 'center center'
                    }}
                  >
                    {currentDevice.type === 'desktop' ? (
                      <DesktopFrame
                        device={currentDevice}
                        dimensions={getDeviceDimensions()}
                        activeScreen={activeScreen}
                        setActiveScreen={setActiveScreen}
                        showBezels={showBezels}
                        showGrid={showGrid}
                      />
                    ) : (
                      <MobileFrame
                        device={currentDevice}
                        dimensions={getDeviceDimensions()}
                        orientation={orientation}
                        activeScreen={activeScreen}
                        setActiveScreen={setActiveScreen}
                        expandedLesson={expandedLesson}
                        setExpandedLesson={setExpandedLesson}
                        showBezels={showBezels}
                        showStatusBar={showStatusBar}
                        showGrid={showGrid}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Fullscreen Close Button */}
            {isFullscreen && (
              <button
                onClick={() => setIsFullscreen(false)}
                className="fixed top-4 right-4 z-50 p-3 bg-card border border-border rounded-xl hover:bg-accent transition-colors shadow-xl"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Right Sidebar - Advanced Controls & Info */}
          <div className="space-y-4 xl:block hidden">
            {/* Device Info */}
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Settings className="h-4 w-4 text-primary" />
                  Informações do Dispositivo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Marca</p>
                    <p className="font-semibold">{currentDevice.brand}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Tipo</p>
                    <p className="font-semibold capitalize">{currentDevice.type}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Sistema</p>
                    <p className="font-semibold">{currentDevice.os}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Ano</p>
                    <p className="font-semibold">{currentDevice.year}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Resolução</p>
                    <p className="font-semibold">
                      {getDeviceDimensions().width} × {getDeviceDimensions().height}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">PPI</p>
                    <p className="font-semibold">{currentDevice.ppi}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Orientação</p>
                    <p className="font-semibold capitalize">{orientation}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Escala</p>
                    <p className="font-semibold">{scale}%</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Bordas</p>
                    <p className="font-semibold capitalize">{currentDevice.bezels}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Notch</p>
                    <p className="font-semibold">{currentDevice.hasNotch ? 'Sim' : 'Não'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Display Settings */}
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <MonitorIcon className="h-4 w-4 text-primary" />
                  Configurações de Exibição
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs flex items-center justify-between">
                    Tema do Dispositivo
                  </Label>
                  <Select value={deviceTheme} onValueChange={(v) => setDeviceTheme(v as Theme)}>
                    <SelectTrigger className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">
                        <div className="flex items-center gap-2">
                          <Sun className="h-4 w-4" />
                          Claro
                        </div>
                      </SelectItem>
                      <SelectItem value="dark">
                        <div className="flex items-center gap-2">
                          <Moon className="h-4 w-4" />
                          Escuro
                        </div>
                      </SelectItem>
                      <SelectItem value="auto">
                        <div className="flex items-center gap-2">
                          <Palette className="h-4 w-4" />
                          Automático
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs flex items-center justify-between">
                    Taxa de Atualização
                    <span className="text-muted-foreground">{fps} Hz</span>
                  </Label>
                  <Slider
                    value={[fps]}
                    onValueChange={([v]) => setFps(v)}
                    min={30}
                    max={120}
                    step={30}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>30 Hz</span>
                    <span>60 Hz</span>
                    <span>90 Hz</span>
                    <span>120 Hz</span>
                  </div>
                </div>

                <div className="flex items-center justify-between py-2 border-t">
                  <Label className="text-xs">Mostrar Barra de Status</Label>
                  <button
                    onClick={() => setShowStatusBar(!showStatusBar)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      showStatusBar ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        showStatusBar ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Performance Monitor */}
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Zap className="h-4 w-4 text-primary" />
                  Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">FPS</span>
                  <span className="font-semibold text-green-500">{fps}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Latência</span>
                  <span className="font-semibold">~16ms</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Uso de Memória</span>
                  <span className="font-semibold">~45 MB</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-[45%] bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Ações Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start gap-2 h-9" size="sm" onClick={() => toast.info('Compartilhando...')}>
                  <Share2 className="h-4 w-4" />
                  Compartilhar Preview
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2 h-9" size="sm" onClick={handleScreenshot}>
                  <Camera className="h-4 w-4" />
                  Capturar Tela
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2 h-9" size="sm" onClick={handleRecording}>
                  {isRecording ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {isRecording ? 'Parar Gravação' : 'Gravar Vídeo'}
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2 h-9" size="sm" onClick={() => toast.info('Exportando...')}>
                  <Download className="h-4 w-4" />
                  Exportar Configurações
                </Button>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="border-yellow-500/20 bg-yellow-500/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-yellow-600 dark:text-yellow-500">
                  💡 Dicas de Uso
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li>• Use a barra de escala para ajustar o tamanho</li>
                  <li>• Ative a grade para alinhamento preciso</li>
                  <li>• Régua mostra dimensões exatas em pixels</li>
                  <li>• Grave vídeos de demonstração do app</li>
                  <li>• Experimente diferentes dispositivos e orientações</li>
                  <li>• Use filtros para encontrar dispositivos rapidamente</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// Desktop Frame Component
const DesktopFrame = ({ device, dimensions, activeScreen, setActiveScreen, showBezels, showGrid }: any) => {
  return (
    <div className="relative">
      <div
        className={`${showBezels ? 'bg-gray-900 rounded-t-2xl p-3' : ''} shadow-2xl`}
        style={{ width: dimensions.width, height: dimensions.height }}
      >
        {showBezels && (
          <div className="bg-gray-800 rounded-t-xl p-3 mb-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 cursor-pointer transition-colors" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 cursor-pointer transition-colors" />
                <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 cursor-pointer transition-colors" />
              </div>
              <div className="flex-1 bg-gray-700 rounded px-3 py-1 text-xs text-gray-400 font-mono flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                https://algomaster.com/dashboard
              </div>
            </div>
          </div>
        )}

        <div
          className={`bg-background ${showBezels ? 'rounded-b-xl' : 'rounded-xl'} overflow-hidden relative`}
          style={{ height: showBezels ? 'calc(100% - 60px)' : '100%' }}
        >
          {showGrid && <GridOverlay />}
          <DesktopAppContent activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
        </div>
      </div>

      {showBezels && (
        <>
          <div className="w-full h-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-b-2xl" />
          <div className="w-1/3 h-2 bg-gray-900 mx-auto rounded-b-lg" />
        </>
      )}
    </div>
  );
};

// Mobile Frame Component
const MobileFrame = ({
  device,
  dimensions,
  orientation,
  activeScreen,
  setActiveScreen,
  expandedLesson,
  setExpandedLesson,
  showBezels,
  showStatusBar,
  showGrid
}: any) => {
  const isTablet = device.type === 'tablet';
  const padding = showBezels ? (isTablet ? 4 : 3) : 0;
  const borderWidth = showBezels ? (isTablet ? 8 : 8) : 0;

  return (
    <div
      className={`relative bg-gradient-to-br from-gray-900 to-gray-800 ${showBezels ? 'shadow-2xl' : ''} transition-all duration-500`}
      style={{
        width: dimensions.width + (padding * 2) + borderWidth,
        height: dimensions.height + (padding * 2) + borderWidth,
        borderRadius: showBezels ? (isTablet ? '2.5rem' : '3rem') : '1rem',
        border: showBezels ? `${borderWidth}px solid rgb(31 41 55)` : 'none',
        padding: showBezels ? `${padding * 4}px` : '0'
      }}
    >
      {/* Notch */}
      {device.hasNotch && orientation === 'portrait' && showBezels && !isTablet && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-20 flex items-center justify-center gap-2">
          <div className="w-16 h-1.5 bg-gray-800 rounded-full" />
          <div className="w-2 h-2 bg-gray-800 rounded-full" />
        </div>
      )}

      {/* Camera (tablets) */}
      {isTablet && showBezels && (
        <div
          className={`absolute ${orientation === 'portrait' ? 'top-4 left-1/2 -translate-x-1/2' : 'left-4 top-1/2 -translate-y-1/2'} w-3 h-3 bg-gray-700 rounded-full z-20`}
        />
      )}

      {/* Screen */}
      <div
        className="relative bg-background overflow-hidden shadow-inner"
        style={{
          width: dimensions.width,
          height: dimensions.height,
          borderRadius: showBezels ? (isTablet ? '2rem' : '2.5rem') : '1rem'
        }}
      >
        {showGrid && <GridOverlay />}
        <MobileAppContent
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          expandedLesson={expandedLesson}
          setExpandedLesson={setExpandedLesson}
          showStatusBar={showStatusBar}
        />
      </div>
    </div>
  );
};

// Grid Overlay Component
const GridOverlay = () => {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="hsl(var(--primary) / 0.1)" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
};

// Desktop App Content Component (same as before with improvements)
const DesktopAppContent = ({ activeScreen, setActiveScreen }: any) => {
  return (
    <div className="h-full flex">
      <div className="w-64 bg-card border-r border-border p-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-primary rounded-xl">
            <Brain className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-bold">AlgoMaster</h3>
            <p className="text-xs text-muted-foreground">Dashboard</p>
          </div>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'home', icon: BookOpen, label: 'Início' },
            { id: 'lessons', icon: Code2, label: 'Aulas' },
            { id: 'progress', icon: BarChart3, label: 'Progresso' },
            { id: 'achievements', icon: Trophy, label: 'Troféus' },
            { id: 'community', icon: Users, label: 'Comunidade' }
          ].map((nav) => (
            <button
              key={nav.id}
              onClick={() => setActiveScreen(nav.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] ${
                activeScreen === nav.id
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'hover:bg-accent'
              }`}
            >
              <nav.icon className="h-5 w-5" />
              <span className="font-medium">{nav.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1 overflow-y-auto p-8 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Bem-vindo ao AlgoMaster
          </h1>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, label: 'Aulas', value: 42, color: 'blue' },
              { icon: Trophy, label: 'Badges', value: 28, color: 'green' },
              { icon: Clock, label: 'Horas', value: '156h', color: 'purple' }
            ].map((stat, i) => (
              <Card key={i} className={`border-${stat.color}-500/20 hover:scale-105 transition-transform cursor-pointer group`}>
                <CardContent className="p-6 text-center">
                  <stat.icon className={`h-12 w-12 text-${stat.color}-500 mx-auto mb-3 group-hover:scale-110 transition-transform`} />
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Mobile App Content Component (FULL FEATURED - Complete from AppMobile)
const MobileAppContent = ({ activeScreen, setActiveScreen, expandedLesson, setExpandedLesson, showStatusBar }: any) => {
  return (
    <div className="h-full bg-gradient-to-br from-primary/10 via-background to-accent/10 overflow-hidden">
      <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
        <div className="p-6 pt-16 pb-20">
          {/* Status Bar */}
          {showStatusBar && (
            <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-black/50 to-transparent z-10 flex items-center justify-between px-8 text-white text-xs">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <Wifi className="h-4 w-4" />
                <div className="flex gap-0.5">
                  <div className="w-1 h-3 bg-white rounded" />
                  <div className="w-1 h-3 bg-white rounded" />
                  <div className="w-1 h-3 bg-white rounded" />
                  <div className="w-1 h-3 bg-white/50 rounded" />
                </div>
              </div>
            </div>
          )}

          {/* App Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-xl">
                <Brain className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">AlgoMaster</h3>
                <p className="text-xs text-muted-foreground">
                  {activeScreen === 'home' && 'Seu progresso'}
                  {activeScreen === 'lessons' && 'Suas aulas'}
                  {activeScreen === 'progress' && 'Estatísticas'}
                  {activeScreen === 'achievements' && 'Conquistas'}
                  {activeScreen === 'community' && 'Comunidade'}
                </p>
              </div>
            </div>
            <button
              onClick={() => toast.info('Notificações ativadas!')}
              className="hover:scale-110 transition-transform active:scale-95"
            >
              <Bell className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>

          {/* HOME SCREEN */}
          {activeScreen === 'home' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              {/* Progress Card */}
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 cursor-pointer hover:scale-[1.02] transition-transform active:scale-[0.98]">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Curso Atual</span>
                    <Badge variant="secondary" className="text-xs">75%</Badge>
                  </div>
                  <h4 className="font-bold mb-3">Estruturas de Dados</h4>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">15 de 20 aulas concluídas</p>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: BookOpen, value: 42, label: 'Aulas', color: 'blue' },
                  { icon: Trophy, value: 28, label: 'Badges', color: 'green' },
                  { icon: Clock, value: '156h', label: 'Estudo', color: 'purple' }
                ].map((stat, i) => (
                  <Card
                    key={i}
                    className={`border-0 bg-${stat.color}-500/10 cursor-pointer hover:scale-105 transition-transform active:scale-95`}
                    onClick={() => toast.success(`${stat.value} ${stat.label}!`)}
                  >
                    <CardContent className="p-3 text-center">
                      <stat.icon className={`h-5 w-5 text-${stat.color}-500 mx-auto mb-1`} />
                      <p className="text-lg font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold mb-3">Atividade Recente</h4>
                {[
                  { title: "Quick Sort", time: "Há 2 horas", icon: Code2, color: "text-green-500", completed: true },
                  { title: "Árvores Binárias", time: "Ontem", icon: BookOpen, color: "text-blue-500", completed: true },
                  { title: "Grafos", time: "2 dias atrás", icon: Code2, color: "text-purple-500", completed: false }
                ].map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-card p-3 rounded-lg border border-border/50 cursor-pointer hover:bg-accent/5 transition-colors active:scale-[0.98]"
                    onClick={() => toast.success(`Abrindo: ${activity.title}`)}
                  >
                    <activity.icon className={`h-4 w-4 ${activity.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                    {activity.completed && <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />}
                  </div>
                ))}
              </div>

              {/* Continue Learning Button */}
              <button
                onClick={() => setActiveScreen('lessons')}
                className="w-full p-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-all active:scale-95 shadow-lg"
              >
                Continuar Aprendendo →
              </button>
            </div>
          )}

          {/* LESSONS SCREEN */}
          {activeScreen === 'lessons' && (
            <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-300">
              <h4 className="text-sm font-semibold mb-4">Suas Aulas</h4>
              {[
                { title: "Introdução a Algoritmos", progress: 100, lessons: 8, color: 'green' },
                { title: "Estruturas de Dados", progress: 75, lessons: 20, color: 'blue' },
                { title: "Algoritmos de Ordenação", progress: 60, lessons: 12, color: 'purple' },
                { title: "Grafos e Árvores", progress: 30, lessons: 15, color: 'orange' },
                { title: "Programação Dinâmica", progress: 0, lessons: 10, color: 'red' }
              ].map((course, i) => (
                <Card
                  key={i}
                  className={`border-${course.color}-500/20 cursor-pointer hover:border-${course.color}-500/40 transition-all hover:scale-[1.02] active:scale-[0.98] ${expandedLesson === i ? 'ring-2 ring-primary' : ''}`}
                  onClick={() => setExpandedLesson(expandedLesson === i ? null : i)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h5 className="font-semibold text-sm mb-1">{course.title}</h5>
                        <p className="text-xs text-muted-foreground">{course.lessons} aulas</p>
                      </div>
                      <Badge variant={course.progress === 100 ? 'default' : 'secondary'} className="text-xs">
                        {course.progress}%
                      </Badge>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-${course.color}-500 rounded-full transition-all duration-500`}
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    {expandedLesson === i && (
                      <button
                        className="w-full mt-3 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:bg-primary/90 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          toast.success(`Iniciando: ${course.title}`);
                        }}
                      >
                        {course.progress === 0 ? 'Começar Curso' : 'Continuar'}
                      </button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* PROGRESS SCREEN */}
          {activeScreen === 'progress' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <h4 className="text-sm font-semibold mb-4">Suas Estatísticas</h4>

              {/* Weekly Progress */}
              <Card className="border-primary/20">
                <CardContent className="p-4">
                  <h5 className="text-sm font-semibold mb-4">Progresso Semanal</h5>
                  <div className="flex items-end justify-between gap-1 h-32">
                    {[40, 65, 45, 80, 95, 70, 85].map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full bg-gradient-to-t from-primary to-accent rounded-t transition-all duration-500 hover:opacity-80 cursor-pointer"
                          style={{ height: `${height}%` }}
                          onClick={() => toast.info(`${height}% completado`)}
                        />
                        <span className="text-[10px] text-muted-foreground">
                          {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Sequência', value: '12 dias', icon: Zap, color: 'orange' },
                  { label: 'Média Diária', value: '2.5h', icon: Clock, color: 'blue' },
                  { label: 'Exercícios', value: '156', icon: Code2, color: 'green' },
                  { label: 'Conquistas', value: '28/50', icon: Trophy, color: 'purple' }
                ].map((stat, i) => (
                  <Card
                    key={i}
                    className={`border-${stat.color}-500/20 cursor-pointer hover:scale-105 transition-transform active:scale-95`}
                    onClick={() => toast.info(stat.label)}
                  >
                    <CardContent className="p-4 text-center">
                      <stat.icon className={`h-6 w-6 text-${stat.color}-500 mx-auto mb-2`} />
                      <p className="text-xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ACHIEVEMENTS SCREEN */}
          {activeScreen === 'achievements' && (
            <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-300">
              <h4 className="text-sm font-semibold mb-4">Suas Conquistas</h4>
              {[
                { title: 'Primeira Aula', desc: 'Complete sua primeira aula', unlocked: true, icon: '🎓' },
                { title: 'Sequência de 7 Dias', desc: 'Estude por 7 dias seguidos', unlocked: true, icon: '🔥' },
                { title: 'Mestre em Ordenação', desc: 'Complete todos os algoritmos de ordenação', unlocked: true, icon: '⚡' },
                { title: '100 Exercícios', desc: 'Resolva 100 exercícios', unlocked: true, icon: '💯' },
                { title: 'Sequência de 30 Dias', desc: 'Estude por 30 dias seguidos', unlocked: false, icon: '🏆' },
                { title: 'Mestre em Grafos', desc: 'Complete todos os algoritmos de grafos', unlocked: false, icon: '🌐' }
              ].map((achievement, i) => (
                <Card
                  key={i}
                  className={`${achievement.unlocked ? 'border-yellow-500/40 bg-yellow-500/5' : 'border-border/50 opacity-60'} cursor-pointer hover:scale-[1.02] transition-all active:scale-[0.98]`}
                  onClick={() => toast.info(achievement.desc)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`text-3xl ${!achievement.unlocked && 'grayscale'}`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <h5 className="font-semibold text-sm">{achievement.title}</h5>
                        <p className="text-xs text-muted-foreground">{achievement.desc}</p>
                      </div>
                      {achievement.unlocked && (
                        <CheckCircle2 className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* COMMUNITY SCREEN */}
          {activeScreen === 'community' && (
            <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-300">
              <h4 className="text-sm font-semibold mb-4">Comunidade</h4>
              {[
                { user: 'João Silva', topic: 'Dúvida sobre Quick Sort', time: '5 min', replies: 3, color: 'blue' },
                { user: 'Maria Santos', topic: 'Complexidade de Algoritmos', time: '15 min', replies: 7, color: 'green' },
                { user: 'Pedro Costa', topic: 'Árvores Binárias vs AVL', time: '1h', replies: 12, color: 'purple' },
                { user: 'Ana Oliveira', topic: 'Dicas para Programação Dinâmica', time: '2h', replies: 5, color: 'orange' }
              ].map((post, i) => (
                <Card
                  key={i}
                  className="border-border/50 cursor-pointer hover:border-primary/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  onClick={() => toast.success(`Abrindo tópico: ${post.topic}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-full bg-${post.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                        <Users className={`h-5 w-5 text-${post.color}-500`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="font-semibold text-sm truncate">{post.topic}</h5>
                        <p className="text-xs text-muted-foreground">por {post.user}</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span>{post.time} atrás</span>
                          <span>•</span>
                          <span>{post.replies} respostas</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation - Interactive */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-card/95 backdrop-blur-sm border-t border-border flex items-center justify-around px-6 z-20">
        {[
          { id: 'home', icon: BookOpen, label: 'Início' },
          { id: 'lessons', icon: Code2, label: 'Aulas' },
          { id: 'progress', icon: BarChart3, label: 'Progresso' },
          { id: 'achievements', icon: Trophy, label: 'Troféus' },
          { id: 'community', icon: Users, label: 'Comunidade' }
        ].map((nav) => (
          <button
            key={nav.id}
            onClick={() => setActiveScreen(nav.id)}
            className={`flex flex-col items-center gap-1 transition-all hover:scale-110 active:scale-95 ${
              activeScreen === nav.id ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            <nav.icon className="h-5 w-5" />
            {activeScreen === nav.id && (
              <div className="w-1 h-1 bg-primary rounded-full animate-in fade-in zoom-in duration-200" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DeviceTester;
