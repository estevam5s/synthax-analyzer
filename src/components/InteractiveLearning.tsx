import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { SortingVisualizer } from './learning/SortingVisualizer';
import { ComplexityComparator } from './learning/ComplexityComparator';
import { DataStructurePlayground } from './learning/DataStructurePlayground';
import { CodeExecutor } from './learning/CodeExecutor';
import { ComplexityAnalyzer } from './learning/ComplexityAnalyzer';
import { Play, BarChart, GitBranch, Code, Search } from 'lucide-react';

export const InteractiveLearning = () => {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6">🎯 Laboratório Interativo de Algoritmos</h2>

      <Tabs defaultValue="sorting" className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-6">
          <TabsTrigger value="sorting" className="gap-2">
            <Play className="w-4 h-4" />
            Ordenação
          </TabsTrigger>
          <TabsTrigger value="complexity" className="gap-2">
            <BarChart className="w-4 h-4" />
            Complexidade
          </TabsTrigger>
          <TabsTrigger value="structures" className="gap-2">
            <GitBranch className="w-4 h-4" />
            Estruturas
          </TabsTrigger>
          <TabsTrigger value="code" className="gap-2">
            <Code className="w-4 h-4" />
            Executar
          </TabsTrigger>
          <TabsTrigger value="analyzer" className="gap-2">
            <Search className="w-4 h-4" />
            Analisador
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sorting">
          <SortingVisualizer />
        </TabsContent>

        <TabsContent value="complexity">
          <ComplexityComparator />
        </TabsContent>

        <TabsContent value="structures">
          <DataStructurePlayground />
        </TabsContent>

        <TabsContent value="code">
          <CodeExecutor />
        </TabsContent>

        <TabsContent value="analyzer">
          <ComplexityAnalyzer />
        </TabsContent>
      </Tabs>
    </Card>
  );
};
