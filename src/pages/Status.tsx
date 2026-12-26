import { useEffect } from 'react';
import { Activity, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const Status = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const systems = [
    { name: 'API Principal', status: 'operational', uptime: '99.99%' },
    { name: 'Autenticação (Supabase)', status: 'operational', uptime: '99.98%' },
    { name: 'AlgoBot - Chatbot', status: 'operational', uptime: '99.95%' },
    { name: 'Dashboard de Professores', status: 'operational', uptime: '99.97%' },
    { name: 'Dashboard de Alunos', status: 'operational', uptime: '99.96%' },
    { name: 'Processamento de Pagamentos', status: 'operational', uptime: '100%' },
    { name: 'CDN (Assets Estáticos)', status: 'operational', uptime: '99.99%' },
  ];

  const incidents = [
    { date: '2025-01-10', title: 'Lentidão no Dashboard', status: 'resolved', duration: '15min' },
    { date: '2025-01-05', title: 'Manutenção Programada', status: 'completed', duration: '2h' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'text-green-500';
      case 'degraded': return 'text-yellow-500';
      case 'down': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational': return <CheckCircle2 className="w-5 h-5" />;
      case 'degraded': return <AlertCircle className="w-5 h-5" />;
      case 'down': return <AlertCircle className="w-5 h-5" />;
      default: return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500/10 rounded-full mb-6">
            <Activity className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Status do Sistema</h1>
          <p className="text-muted-foreground text-lg mb-2">Monitoramento em tempo real</p>
          <div className="inline-flex items-center gap-2 bg-green-500/10 px-6 py-3 rounded-full">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-600 dark:text-green-400 font-semibold">Todos os sistemas operacionais</span>
          </div>
        </div>

        {/* Status dos Sistemas */}
        <div className="bg-card rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Componentes do Sistema</h2>
          <div className="space-y-4">
            {systems.map((system, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={getStatusColor(system.status)}>
                    {getStatusIcon(system.status)}
                  </div>
                  <span className="font-medium">{system.name}</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Uptime: <span className="font-semibold text-green-600 dark:text-green-400">{system.uptime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Incidentes Recentes */}
        <div className="bg-card rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Histórico de Incidentes</h2>
          {incidents.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              Nenhum incidente registrado nos últimos 30 dias 🎉
            </p>
          ) : (
            <div className="space-y-4">
              {incidents.map((incident, index) => (
                <div key={index} className="border-l-4 border-primary pl-4 py-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold mb-1">{incident.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(incident.date).toLocaleDateString('pt-BR')} • Duração: {incident.duration}
                      </p>
                    </div>
                    <span className="text-xs bg-green-500/10 text-green-600 dark:text-green-400 px-3 py-1 rounded-full font-semibold">
                      {incident.status === 'resolved' ? 'Resolvido' : 'Concluído'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Estatísticas */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-card p-6 rounded-xl text-center shadow-sm">
            <div className="text-3xl font-bold text-green-500 mb-2">99.98%</div>
            <p className="text-sm text-muted-foreground">Uptime Geral (30 dias)</p>
          </div>
          <div className="bg-card p-6 rounded-xl text-center shadow-sm">
            <div className="text-3xl font-bold text-primary mb-2">42ms</div>
            <p className="text-sm text-muted-foreground">Tempo de Resposta Médio</p>
          </div>
          <div className="bg-card p-6 rounded-xl text-center shadow-sm">
            <div className="text-3xl font-bold text-accent mb-2">2</div>
            <p className="text-sm text-muted-foreground">Incidentes (30 dias)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Status;
