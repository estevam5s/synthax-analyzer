import { useEffect, useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

const FAQ = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'O que é a AlgoMaster?',
      answer: 'AlgoMaster é uma plataforma educacional focada em algoritmos e complexidade computacional. Oferecemos aulas interativas, exercícios práticos e um chatbot especializado para ajudar desenvolvedores a dominar esses conceitos fundamentais.'
    },
    {
      question: 'Como funciona o AlgoBot?',
      answer: 'AlgoBot é nosso chatbot inteligente especializado em algoritmos. Ele pode explicar complexidade Big O, fornecer exemplos de código, propor exercícios práticos e responder dúvidas em tempo real. Todas as conversas são salvas no seu histórico.'
    },
    {
      question: 'Preciso pagar para usar a plataforma?',
      answer: 'Oferecemos um plano gratuito com acesso limitado e planos pagos (Basic, Pro, Enterprise) com recursos completos. Confira nossa página de preços para mais detalhes sobre cada plano.'
    },
    {
      question: 'Como funciona o sistema de temas?',
      answer: 'Você pode alternar entre os temas Light e Dracula usando o botão no canto superior direito. Sua preferência é salva automaticamente no navegador.'
    },
    {
      question: 'Posso acessar meu progresso de diferentes dispositivos?',
      answer: 'Sim! Seu progresso é sincronizado na nuvem. Faça login em qualquer dispositivo para continuar de onde parou.'
    },
    {
      question: 'Como faço para cancelar minha assinatura?',
      answer: 'Você pode cancelar sua assinatura a qualquer momento através do painel de configurações. Terá acesso aos recursos pagos até o final do período já pago.'
    },
    {
      question: 'Vocês oferecem certificados?',
      answer: 'Sim! Ao completar os cursos, você recebe certificados digitais que podem ser compartilhados no LinkedIn e em seu portfólio.'
    },
    {
      question: 'Qual é a política de reembolso?',
      answer: 'Oferecemos reembolso total em até 7 dias após a compra, sem perguntas. Após esse período, avaliamos caso a caso.'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <HelpCircle className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Perguntas Frequentes</h1>
          <p className="text-muted-foreground text-lg">Respostas rápidas para as dúvidas mais comuns</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-card rounded-xl shadow-sm border overflow-hidden">
              <button
                className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="font-bold text-lg pr-4">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary/5 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold mb-2">Não encontrou sua resposta?</h3>
          <p className="text-muted-foreground mb-4">Entre em contato com nosso suporte</p>
          <a href="/suporte" className="text-primary font-semibold hover:underline">
            Ir para Suporte →
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
