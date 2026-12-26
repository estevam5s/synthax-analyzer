import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Shuffle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

type Algorithm = 'bubble' | 'quick' | 'merge' | 'insertion' | 'selection';

export const SortingVisualizer = () => {
  const [array, setArray] = useState<number[]>([]);
  const [algorithm, setAlgorithm] = useState<Algorithm>('bubble');
  const [sorting, setSorting] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [highlighted, setHighlighted] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);

  const algorithms = {
    bubble: { name: 'Bubble Sort', complexity: 'O(n²)' },
    quick: { name: 'Quick Sort', complexity: 'O(n log n)' },
    merge: { name: 'Merge Sort', complexity: 'O(n log n)' },
    insertion: { name: 'Insertion Sort', complexity: 'O(n²)' },
    selection: { name: 'Selection Sort', complexity: 'O(n²)' },
  };

  useEffect(() => {
    generateArray();
  }, []);

  const generateArray = () => {
    const newArray = Array.from({ length: 30 }, () => Math.floor(Math.random() * 100) + 10);
    setArray(newArray);
    setSorted([]);
    setHighlighted([]);
    setComparisons(0);
    setSwaps(0);
  };

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const bubbleSort = async () => {
    const arr = [...array];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!sorting) return;

        setHighlighted([j, j + 1]);
        setComparisons(prev => prev + 1);
        await sleep(100 - speed);

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setSwaps(prev => prev + 1);
          setArray([...arr]);
          await sleep(100 - speed);
        }
      }
      setSorted(prev => [...prev, n - i - 1]);
    }
    setSorted(Array.from({ length: n }, (_, i) => i));
    setHighlighted([]);
  };

  const quickSort = async (arr: number[] = [...array], low = 0, high = arr.length - 1): Promise<void> => {
    if (low < high) {
      const pi = await partition(arr, low, high);
      await quickSort(arr, low, pi - 1);
      await quickSort(arr, pi + 1, high);
    }
  };

  const partition = async (arr: number[], low: number, high: number): Promise<number> => {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      if (!sorting) return i + 1;

      setHighlighted([j, high]);
      setComparisons(prev => prev + 1);
      await sleep(100 - speed);

      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setSwaps(prev => prev + 1);
        setArray([...arr]);
        await sleep(100 - speed);
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setSwaps(prev => prev + 1);
    setArray([...arr]);
    setSorted(prev => [...prev, i + 1]);
    return i + 1;
  };

  const startSort = async () => {
    setSorting(true);
    setComparisons(0);
    setSwaps(0);
    setSorted([]);

    if (algorithm === 'bubble') await bubbleSort();
    else if (algorithm === 'quick') await quickSort();

    setSorting(false);
  };

  return (
    <div className="space-y-6">
      {/* Controles */}
      <div className="flex flex-wrap gap-4 items-center">
        <Select value={algorithm} onValueChange={(v) => setAlgorithm(v as Algorithm)}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(algorithms).map(([key, { name, complexity }]) => (
              <SelectItem key={key} value={key}>
                {name} - {complexity}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button onClick={startSort} disabled={sorting} className="gap-2">
          <Play className="w-4 h-4" />
          Ordenar
        </Button>

        <Button onClick={() => setSorting(false)} disabled={!sorting} variant="outline" className="gap-2">
          <Pause className="w-4 h-4" />
          Pausar
        </Button>

        <Button onClick={generateArray} disabled={sorting} variant="outline" className="gap-2">
          <Shuffle className="w-4 h-4" />
          Novo Array
        </Button>

        <div className="flex items-center gap-3 flex-1">
          <span className="text-sm font-medium whitespace-nowrap">Velocidade:</span>
          <Slider
            value={[speed]}
            onValueChange={(v) => setSpeed(v[0])}
            max={90}
            min={10}
            step={10}
            className="flex-1 max-w-xs"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-6 text-sm">
        <div>
          <span className="text-muted-foreground">Comparações: </span>
          <span className="font-bold">{comparisons}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Trocas: </span>
          <span className="font-bold">{swaps}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Complexidade: </span>
          <span className="font-bold text-primary">{algorithms[algorithm].complexity}</span>
        </div>
      </div>

      {/* Visualização */}
      <div className="bg-muted/30 rounded-lg p-6 min-h-[300px] flex items-end justify-center gap-1">
        {array.map((value, idx) => (
          <div
            key={idx}
            className="relative flex-1 transition-all duration-200"
            style={{
              height: `${(value / 110) * 100}%`,
              backgroundColor: sorted.includes(idx)
                ? '#10b981'
                : highlighted.includes(idx)
                ? '#f59e0b'
                : '#667eea',
              minWidth: '8px',
              maxWidth: '30px',
            }}
          >
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-medium whitespace-nowrap">
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
