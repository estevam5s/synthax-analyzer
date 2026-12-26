import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpen, Sparkles, Calendar, TrendingUp, User, ArrowRight, Code2, GitBranch, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Blog = () => {
  useEffect(() => {
    document.title = "Blog — AlgoMaster";
    const meta = document.querySelector('meta[name="description"]') || document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", "Artigos, notícias e estudos de caso sobre algoritmos, análise de complexidade e melhores práticas de implementação.");
    if (!document.querySelector('meta[name="description"]')) document.head.appendChild(meta);
  }, []);

  const featuredPosts = [
    {
      icon: Code2,
      title: "Como Analisar Recorrências",
      excerpt: "Técnicas práticas para dominar o Teorema Mestre e resolver recorrências complexas de forma eficiente.",
      author: "Prof. Ricardo Santos",
      date: "15 Nov 2025",
      readTime: "8 min",
      category: "Tutorial"
    },
    {
      icon: GitBranch,
      title: "Otimizações em Grafos",
      excerpt: "Quando usar Dijkstra, Bellman-Ford ou algoritmos de fluxo. Comparação detalhada com exemplos práticos.",
      author: "Dra. Ana Silva",
      date: "10 Nov 2025",
      readTime: "12 min",
      category: "Guia Avançado"
    },
    {
      icon: Brain,
      title: "Casos Reais de Aplicação",
      excerpt: "Aplicação de algoritmos em sistemas de recomendação, machine learning e big data na prática.",
      author: "João Oliveira",
      date: "5 Nov 2025",
      readTime: "15 min",
      category: "Estudo de Caso"
    }
  ];

  const categories = [
    { name: "Tutoriais", count: 45, icon: BookOpen },
    { name: "Estudos de Caso", count: 28, icon: TrendingUp },
    { name: "Notícias", count: 32, icon: Sparkles },
    { name: "Guias Avançados", count: 21, icon: Brain }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Blog</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Conhecimento em Algoritmos
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Artigos técnicos, análises de algoritmos e estudos de caso práticos.
            Ideal para complementar seus estudos com leituras dirigidas e aprofundadas.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {categories.map((category, index) => (
            <Card key={index} className="text-center border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg cursor-pointer">
              <CardContent className="pt-6">
                <category.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="font-semibold mb-1">{category.name}</div>
                <div className="text-sm text-muted-foreground">{category.count} artigos</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Posts */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Artigos em Destaque</h2>
          <p className="text-muted-foreground text-lg">Conteúdo selecionado pela nossa equipe</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {featuredPosts.map((post, index) => (
            <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg group cursor-pointer">
              <CardHeader>
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full mb-4 w-fit text-xs font-medium">
                  {post.category}
                </div>
                <post.icon className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {post.title}
                </CardTitle>
                <CardDescription className="text-base">
                  {post.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {post.date}
                  </div>
                  <div>{post.readTime}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{post.author}</span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="container mx-auto px-4 py-20 bg-secondary/30 rounded-3xl my-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Últimas Publicações</h2>
            <p className="text-muted-foreground text-lg">Novos artigos toda semana</p>
          </div>
          <div className="space-y-4">
            {[
              { title: "Análise de Complexidade em Python", date: "1 Nov 2025", category: "Tutorial" },
              { title: "Estruturas de Dados Avançadas", date: "28 Out 2025", category: "Guia" },
              { title: "Algoritmos de Busca em Tempo Real", date: "25 Out 2025", category: "Estudo de Caso" },
              { title: "Otimização de Performance", date: "20 Out 2025", category: "Tutorial" }
            ].map((post, index) => (
              <Card key={index} className="border-accent/20 hover:border-accent/40 transition-all hover:shadow-lg cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">{post.category}</span>
                        <span className="text-sm text-muted-foreground">{post.date}</span>
                      </div>
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{post.title}</h3>
                    </div>
                    <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform flex-shrink-0 ml-4" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0">
          <CardContent className="p-12 text-center">
            <BookOpen className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Quer Contribuir?
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Compartilhe seu conhecimento com a comunidade. Envie seus artigos e estudos de caso
              para serem publicados no nosso blog.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contato">
                <Button size="lg" variant="secondary" className="gap-2">
                  Enviar Artigo
                </Button>
              </Link>
              <Link to="/sobre">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                  Saiba Mais
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Blog;
