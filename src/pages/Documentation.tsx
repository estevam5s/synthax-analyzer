import { useEffect } from 'react';
import { BookOpen, Code, Search, Lightbulb, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Documentation = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    { title: 'Primeiros Passos', icon: Lightbulb, items: ['Criando sua conta', 'Navegando pela plataforma', 'Seu primeiro algoritmo'] },
    { title: 'Big O Notation', icon: Code, items: ['Introdução à complexidade', 'Notações: O, Ω, Θ', 'Análise de algoritmos'] },
    { title: 'Algoritmos', icon: BookOpen, items: ['Ordenação', 'Busca', 'Grafos', 'Árvores', 'Recursão'] },
    { title: 'Ferramentas', icon: Search, items: ['AlgoBot - Chatbot', 'Calculadora Big O', 'Exercícios interativos'] },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <BookOpen className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Documentação</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tudo que você precisa saber para dominar algoritmos e complexidade computacional
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {sections.map((section, index) => (
            <div key={index} className="bg-card p-8 rounded-xl shadow-md border hover:border-primary transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <section.icon className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">{section.title}</h2>
              </div>
              <ul className="space-y-2">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                    <ChevronRight size={16} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-primary/5 rounded-2xl p-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Precisa de mais ajuda?</h3>
          <p className="text-muted-foreground mb-6">
            Nossa documentação completa está disponível em formato interativo
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg">Acessar Docs Completo</Button>
            <Button size="lg" variant="outline">Tutoriais em Vídeo</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documentation;
