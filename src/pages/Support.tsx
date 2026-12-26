import { useEffect } from 'react';
import { Headphones, Mail, MessageCircle, Book, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Support = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <Headphones className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Suporte</h1>
          <p className="text-muted-foreground text-lg">Estamos aqui para ajudar você</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card p-6 rounded-xl shadow-md text-center">
            <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">Email</h3>
            <p className="text-sm text-muted-foreground mb-4">Resposta em até 24h</p>
            <p className="text-sm font-semibold">support@algomaster.com</p>
          </div>
          <div className="bg-card p-6 rounded-xl shadow-md text-center">
            <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">Chat ao Vivo</h3>
            <p className="text-sm text-muted-foreground mb-4">Seg-Sex, 9h-18h</p>
            <Button size="sm">Iniciar Chat</Button>
          </div>
          <div className="bg-card p-6 rounded-xl shadow-md text-center">
            <Book className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">Base de Conhecimento</h3>
            <p className="text-sm text-muted-foreground mb-4">Respostas instantâneas</p>
            <Button size="sm" variant="outline">Acessar FAQ</Button>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-2xl font-bold mb-6">Envie sua Dúvida</h2>
          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Seu Nome" />
              <Input type="email" placeholder="Seu Email" />
            </div>
            <Input placeholder="Assunto" />
            <textarea
              className="w-full p-3 border rounded-lg min-h-[150px] bg-background"
              placeholder="Descreva sua dúvida ou problema..."
            />
            <Button className="w-full md:w-auto gap-2">
              <Send size={16} />
              Enviar Mensagem
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Support;
