import React from 'react';
import { RelatoriosAvancados } from '@/components/RelatoriosAvancados';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp, DollarSign, Award } from 'lucide-react';

export function ProfessorReports() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white shadow-xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-white/20 rounded-lg backdrop-blur">
            <BarChart3 className="h-10 w-10" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">
              Relatórios e Análises Avançadas
            </h1>
            <p className="text-blue-100 mt-2 text-lg">
              Dashboard completo com métricas financeiras, desempenho e exportação em múltiplos formatos
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-100 text-sm mb-1">
              <DollarSign className="h-4 w-4" />
              Receita Total
            </div>
            <p className="text-2xl font-bold">Assinatura: R$ 249,00</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-100 text-sm mb-1">
              <TrendingUp className="h-4 w-4" />
              Análise Detalhada
            </div>
            <p className="text-2xl font-bold">8 Formatos de Export</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-100 text-sm mb-1">
              <Award className="h-4 w-4" />
              Métricas Premium
            </div>
            <p className="text-2xl font-bold">Dashboard Pro</p>
          </div>
        </div>
      </div>

      {/* Reports Content */}
      <Card className="border-none shadow-lg bg-gradient-to-br from-gray-50 to-white">
        <CardHeader>
          <CardTitle className="text-2xl">Dashboard de Relatórios Profissional</CardTitle>
          <CardDescription className="text-base">
            Visualize métricas em tempo real, analise receitas do Stripe, exporte dados em PDF, Excel, CSV, JSON, XML, TXT, DOC e DOCX
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Relatorios Avancados Component */}
      <RelatoriosAvancados />
    </div>
  );
}
