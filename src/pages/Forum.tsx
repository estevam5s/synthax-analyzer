import { useState } from "react";
import { MessageSquare, ThumbsUp, MessageCircle, Eye, TrendingUp, Clock, Search, Filter, Award, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";

export default function Forum() {
  const [searchQuery, setSearchQuery] = useState("");

  const stats = [
    { icon: MessageSquare, label: "Discussões", value: "1.5k", color: "text-blue-500" },
    { icon: MessageCircle, label: "Respostas", value: "8.2k", color: "text-green-500" },
    { icon: Eye, label: "Visualizações", value: "45k", color: "text-purple-500" },
    { icon: TrendingUp, label: "Ativos Hoje", value: "234", color: "text-orange-500" },
  ];

  const topics = [
    {
      id: 1,
      title: "Como otimizar algoritmo de busca em grafo?",
      description: "Estou implementando BFS mas está muito lento com grafos grandes...",
      author: "Ana Silva",
      category: "Grafos",
      tags: ["BFS", "Otimização", "Grafos"],
      votes: 23,
      replies: 12,
      views: 342,
      solved: true,
      time: "2h atrás",
    },
    {
      id: 2,
      title: "Dúvida sobre complexidade de Quick Sort",
      description: "Por que no pior caso é O(n²) se sempre escolho o pivot do meio?",
      author: "Carlos Santos",
      category: "Ordenação",
      tags: ["Quick Sort", "Big O", "Análise"],
      votes: 18,
      replies: 8,
      views: 256,
      solved: true,
      time: "5h atrás",
    },
    {
      id: 3,
      title: "Programação Dinâmica: quando usar tabulação vs memoização?",
      description: "Qual a diferença prática e quando devo usar cada abordagem?",
      author: "Maria Oliveira",
      category: "Programação Dinâmica",
      tags: ["DP", "Memoização", "Tabulação"],
      votes: 31,
      replies: 15,
      views: 489,
      solved: false,
      time: "1 dia atrás",
    },
    {
      id: 4,
      title: "Implementação de Árvore AVL em JavaScript",
      description: "Alguém tem um exemplo de rotação AVL bem explicado?",
      author: "João Pereira",
      category: "Estruturas de Dados",
      tags: ["AVL", "JavaScript", "Árvores"],
      votes: 15,
      replies: 6,
      views: 178,
      solved: false,
      time: "2 dias atrás",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <Badge variant="outline" className="px-4 py-1.5 mb-4">
              <MessageSquare className="h-3 w-3 mr-2 inline" />
              Comunidade Ativa e Engajada
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Fórum da Comunidade
            </h1>

            <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Tire dúvidas, compartilhe conhecimento e conecte-se com milhares de desenvolvedores
              aprendendo algoritmos e estruturas de dados.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {stats.map((stat, index) => (
              <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar discussões..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button className="gap-2" onClick={() => toast.success("Abrindo editor de nova discussão...")}>
              <MessageSquare className="h-4 w-4" />
              Nova Discussão
            </Button>
          </div>

          <Tabs defaultValue="recent" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
              <TabsTrigger value="recent">Recentes</TabsTrigger>
              <TabsTrigger value="popular">Populares</TabsTrigger>
              <TabsTrigger value="unsolved">Sem Resposta</TabsTrigger>
              <TabsTrigger value="solved">Resolvidos</TabsTrigger>
            </TabsList>

            <TabsContent value="recent">
              <div className="space-y-4">
                {topics.map((topic) => (
                  <Card key={topic.id} className="hover:shadow-xl transition-all hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <div className="flex flex-col items-center gap-2 flex-shrink-0">
                          <Button variant="outline" size="sm" className="flex-col h-auto gap-1 px-3 py-2">
                            <ThumbsUp className="h-4 w-4" />
                            <span className="font-bold text-sm">{topic.votes}</span>
                          </Button>
                          {topic.solved && (
                            <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center">
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            </div>
                          )}
                        </div>

                        <div className="flex-1 space-y-3">
                          <div>
                            <div className="flex items-start justify-between gap-4 mb-2">
                              <h3 className="text-lg font-semibold hover:text-primary cursor-pointer transition-colors">
                                {topic.title}
                              </h3>
                              {topic.solved && (
                                <Badge className="bg-green-500/10 text-green-500 border-green-500/20 flex-shrink-0">
                                  Resolvido
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {topic.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline">{topic.category}</Badge>
                            {topic.tags.map((tag, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between text-sm text-muted-foreground pt-3 border-t">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <Avatar className="h-6 w-6">
                                  <AvatarFallback className="text-xs">
                                    {topic.author.split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <span>{topic.author}</span>
                              </div>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {topic.time}
                              </span>
                            </div>

                            <div className="flex items-center gap-4">
                              <span className="flex items-center gap-1">
                                <MessageCircle className="h-4 w-4" />
                                {topic.replies} respostas
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye className="h-4 w-4" />
                                {topic.views}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="popular">
              <div className="space-y-4">
                {topics.sort((a, b) => b.votes - a.votes).map((topic) => (
                  <Card key={topic.id} className="hover:shadow-xl transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="text-3xl font-bold text-primary">{topic.votes}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{topic.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {topic.replies} respostas • {topic.views} visualizações
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="unsolved">
              <div className="space-y-4">
                {topics.filter(t => !t.solved).map((topic) => (
                  <Card key={topic.id} className="border-orange-500/50">
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2">{topic.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{topic.description}</p>
                      <Button size="sm">Responder</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="solved">
              <div className="space-y-4">
                {topics.filter(t => t.solved).map((topic) => (
                  <Card key={topic.id} className="border-green-500/50 bg-green-500/5">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500" />
                        <div className="flex-1">
                          <h3 className="font-semibold">{topic.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {topic.replies} respostas • Resolvido por {topic.author}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 border-t">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <Award className="h-16 w-16 mx-auto text-primary" />
            <h2 className="text-3xl font-bold">Contribua com a Comunidade</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Responda perguntas, compartilhe seu conhecimento e ganhe badges exclusivos!
            </p>
            <Button size="lg" className="gap-2">
              <MessageSquare className="h-5 w-5" />
              Começar a Contribuir
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
