import { useState, useEffect } from "react";
import { Trophy, Medal, Target, Zap, Crown, Star, Award, TrendingUp, Users, Clock, Search, Filter, Flame, Gift } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function Challenges() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 14, minutes: 32, seconds: 45 });

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    { icon: Trophy, label: "Desafios", value: "120+", color: "text-yellow-500" },
    { icon: Medal, label: "Badges", value: "45", color: "text-blue-500" },
    { icon: Crown, label: "Ranking", value: "#127", color: "text-purple-500" },
    { icon: Star, label: "Pontos", value: "8,240", color: "text-orange-500" },
  ];

  const leaderboard = [
    { rank: 1, name: "CodeMaster", points: 15420, badges: 89, avatar: "👑", streak: 45, trend: "up" },
    { rank: 2, name: "AlgoNinja", points: 14230, badges: 82, avatar: "🥷", streak: 38, trend: "up" },
    { rank: 3, name: "ByteWarrior", points: 13890, badges: 76, avatar: "⚔️", streak: 41, trend: "down" },
    { rank: 4, name: "DataDragon", points: 12650, badges: 71, avatar: "🐉", streak: 29, trend: "up" },
    { rank: 5, name: "PixelPro", points: 11980, badges: 68, avatar: "🎮", streak: 35, trend: "same" },
    { rank: 6, name: "BugHunter", points: 10540, badges: 62, avatar: "🔍", streak: 24, trend: "up" },
    { rank: 7, name: "SyntaxSage", points: 9820, badges: 58, avatar: "📚", streak: 31, trend: "down" },
    { rank: 8, name: "LogicLord", points: 9340, badges: 55, avatar: "🧙", streak: 27, trend: "up" },
  ];

  const challenges = [
    {
      id: 1,
      title: "Desafio Semanal: Árvores Balanceadas",
      description: "Implemente e balance uma árvore AVL com operações de inserção, remoção e rotação. Garanta complexidade O(log n).",
      type: "Semanal",
      difficulty: "Avançado",
      points: 500,
      timeLeft: "3d 14h",
      participants: 2341,
      completed: 892,
      reward: "Badge Exclusivo + 500pts",
      tags: ["Árvores", "AVL", "Balanceamento"],
      featured: true,
      icon: "🌲",
    },
    {
      id: 2,
      title: "Desafio Mensal: Sistema de Recomendação",
      description: "Construa um sistema de recomendação usando grafos e algoritmos de similaridade. Implemente collaborative filtering.",
      type: "Mensal",
      difficulty: "Avançado",
      points: 1000,
      timeLeft: "15d 8h",
      participants: 1567,
      completed: 234,
      reward: "Troféu Ouro + 1000pts",
      tags: ["Grafos", "ML", "Algoritmos"],
      featured: true,
      icon: "🎯",
    },
    {
      id: 3,
      title: "Desafio Diário: Two Pointers Master",
      description: "Resolva 5 problemas de arrays usando a técnica de two pointers. Tempo limite: 60 minutos.",
      type: "Diário",
      difficulty: "Intermediário",
      points: 100,
      timeLeft: "8h 32m",
      participants: 5432,
      completed: 3210,
      reward: "50pts Bônus",
      tags: ["Arrays", "Two Pointers"],
      featured: false,
      icon: "⚡",
    },
    {
      id: 4,
      title: "Desafio Flash: Quick Sort Speed Run",
      description: "Implemente Quick Sort otimizado e processe 1 milhão de elementos em menos de 500ms.",
      type: "Flash",
      difficulty: "Intermediário",
      points: 200,
      timeLeft: "2h 15m",
      participants: 892,
      completed: 456,
      reward: "Badge Velocidade",
      tags: ["Sorting", "Performance"],
      featured: false,
      icon: "⚡",
    },
    {
      id: 5,
      title: "Desafio Semanal: Dynamic Programming Marathon",
      description: "Resolva 10 problemas clássicos de DP: Fibonacci, Knapsack, LCS, LIS, Coin Change e mais.",
      type: "Semanal",
      difficulty: "Avançado",
      points: 600,
      timeLeft: "5d 20h",
      participants: 1876,
      completed: 543,
      reward: "Badge DP Master",
      tags: ["DP", "Otimização", "Memoização"],
      featured: true,
      icon: "🧩",
    },
    {
      id: 6,
      title: "Desafio Comunidade: Melhor Algoritmo de Busca",
      description: "Crie o algoritmo de busca mais eficiente. Votação da comunidade escolhe o vencedor.",
      type: "Comunidade",
      difficulty: "Todos",
      points: 300,
      timeLeft: "7d 0h",
      participants: 3421,
      completed: 1234,
      reward: "Troféu Comunidade",
      tags: ["Busca", "Criativo", "Votação"],
      featured: false,
      icon: "🏆",
    },
  ];

  const badges = [
    { id: 1, name: "Primeiro Desafio", icon: "🎖️", unlocked: true, rarity: "Comum" },
    { id: 2, name: "Streak 7 Dias", icon: "🔥", unlocked: true, rarity: "Raro" },
    { id: 3, name: "DP Master", icon: "⚡", unlocked: true, rarity: "Épico" },
    { id: 4, name: "Velocidade", icon: "⚡", unlocked: false, rarity: "Raro" },
    { id: 5, name: "Grafos Expert", icon: "🌐", unlocked: false, rarity: "Épico" },
    { id: 6, name: "Top 100", icon: "👑", unlocked: false, rarity: "Lendário" },
  ];

  const filteredChallenges = challenges.filter(challenge => {
    const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         challenge.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "all" || challenge.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Iniciante": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "Intermediário": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Avançado": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "Todos": return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Diário": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Semanal": return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      case "Mensal": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "Flash": return "bg-red-500/10 text-red-500 border-red-500/20";
      case "Comunidade": return "bg-green-500/10 text-green-500 border-green-500/20";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Comum": return "text-gray-500";
      case "Raro": return "text-blue-500";
      case "Épico": return "text-purple-500";
      case "Lendário": return "text-orange-500";
      default: return "text-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <Badge variant="outline" className="px-4 py-1.5 mb-4">
              <Trophy className="h-3 w-3 mr-2 inline" />
              Sistema de Gamificação e Recompensas
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Desafios e Competições
            </h1>

            <p className="text-xl text-muted-foreground dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Participe de desafios diários, semanais e mensais. Ganhe pontos, badges e suba no ranking global!
            </p>
          </div>

          {/* Stats Grid */}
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

          {/* Featured Challenge - Countdown */}
          <Card className="mb-8 border-2 border-primary/50 bg-gradient-to-br from-primary/10 via-orange-500/10 to-red-500/10 shadow-xl">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0">
                  <div className="h-20 w-20 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-4xl shadow-lg">
                    🏆
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl font-bold mb-2">Desafio Especial em Destaque</h2>
                  <p className="text-muted-foreground mb-4">Complete antes do tempo acabar e ganhe recompensas exclusivas!</p>

                  {/* Countdown */}
                  <div className="grid grid-cols-4 gap-4 max-w-md mx-auto md:mx-0">
                    <div className="bg-background/50 rounded-lg p-3 border border-primary/20">
                      <div className="text-2xl font-bold text-primary">{timeLeft.days}</div>
                      <div className="text-xs text-muted-foreground">Dias</div>
                    </div>
                    <div className="bg-background/50 rounded-lg p-3 border border-primary/20">
                      <div className="text-2xl font-bold text-primary">{timeLeft.hours}</div>
                      <div className="text-xs text-muted-foreground">Horas</div>
                    </div>
                    <div className="bg-background/50 rounded-lg p-3 border border-primary/20">
                      <div className="text-2xl font-bold text-primary">{timeLeft.minutes}</div>
                      <div className="text-xs text-muted-foreground">Min</div>
                    </div>
                    <div className="bg-background/50 rounded-lg p-3 border border-primary/20">
                      <div className="text-2xl font-bold text-primary">{timeLeft.seconds}</div>
                      <div className="text-xs text-muted-foreground">Seg</div>
                    </div>
                  </div>
                </div>
                <Button size="lg" className="gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600">
                  <Zap className="h-5 w-5" />
                  Participar Agora
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Search and Filters */}
          <Card className="mb-8 border-2 shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar desafios..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="Diário">Diário</SelectItem>
                    <SelectItem value="Semanal">Semanal</SelectItem>
                    <SelectItem value="Mensal">Mensal</SelectItem>
                    <SelectItem value="Flash">Flash</SelectItem>
                    <SelectItem value="Comunidade">Comunidade</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Main Content */}
          <Tabs defaultValue="challenges" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto">
              <TabsTrigger value="challenges">Desafios</TabsTrigger>
              <TabsTrigger value="leaderboard">Ranking</TabsTrigger>
              <TabsTrigger value="badges">Badges</TabsTrigger>
            </TabsList>

            {/* Challenges Tab */}
            <TabsContent value="challenges" className="space-y-6">
              <div className="grid gap-6">
                {filteredChallenges.map((challenge) => (
                  <Card
                    key={challenge.id}
                    className={`group hover:shadow-xl transition-all hover:-translate-y-1 ${
                      challenge.featured ? 'border-primary/50 bg-gradient-to-br from-primary/5 to-transparent' : ''
                    }`}
                  >
                    <CardHeader>
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Icon */}
                        <div className="flex-shrink-0">
                          <div className="h-16 w-16 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl flex items-center justify-center text-4xl shadow-lg group-hover:scale-110 transition-transform">
                            {challenge.icon}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                {challenge.featured && (
                                  <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                                    <Star className="h-3 w-3 mr-1" />
                                    Destaque
                                  </Badge>
                                )}
                                <Badge className={`${getTypeColor(challenge.type)} border`}>
                                  {challenge.type}
                                </Badge>
                                <Badge className={`${getDifficultyColor(challenge.difficulty)} border`}>
                                  {challenge.difficulty}
                                </Badge>
                              </div>
                              <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                                {challenge.title}
                              </CardTitle>
                              <CardDescription className="text-sm leading-relaxed">
                                {challenge.description}
                              </CardDescription>
                            </div>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2">
                            {challenge.tags.map((tag, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          {/* Meta Info */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground pt-3 border-t">
                            <div className="flex items-center gap-2">
                              <Trophy className="h-4 w-4 text-yellow-500" />
                              <span>{challenge.points} pts</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-blue-500" />
                              <span>{challenge.timeLeft}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-green-500" />
                              <span>{challenge.participants.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Gift className="h-4 w-4 text-purple-500" />
                              <span className="text-xs">{challenge.reward}</span>
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div className="space-y-2 pt-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Progresso</span>
                              <span className="font-semibold">
                                {challenge.completed.toLocaleString()} / {challenge.participants.toLocaleString()} completaram
                              </span>
                            </div>
                            <Progress
                              value={(challenge.completed / challenge.participants) * 100}
                              className="h-2"
                            />
                          </div>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <Button
                        className="w-full gap-2"
                        onClick={() => toast.success(`Participando do desafio: ${challenge.title}`)}
                      >
                        <Zap className="h-4 w-4" />
                        Participar do Desafio
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Leaderboard Tab */}
            <TabsContent value="leaderboard" className="space-y-6">
              <Card className="border-2 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-6 w-6 text-yellow-500" />
                    Ranking Global
                  </CardTitle>
                  <CardDescription>Top performers da comunidade</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {leaderboard.map((player) => (
                      <Card
                        key={player.rank}
                        className={`group hover:shadow-lg transition-all hover:-translate-y-0.5 ${
                          player.rank <= 3 ? 'border-yellow-500/50 bg-gradient-to-r from-yellow-500/5 to-transparent' : ''
                        }`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            {/* Rank */}
                            <div className={`flex-shrink-0 h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg ${
                              player.rank === 1 ? 'bg-gradient-to-br from-yellow-500 to-orange-500 text-white' :
                              player.rank === 2 ? 'bg-gradient-to-br from-gray-400 to-gray-500 text-white' :
                              player.rank === 3 ? 'bg-gradient-to-br from-orange-600 to-orange-700 text-white' :
                              'bg-muted text-muted-foreground'
                            }`}>
                              {player.rank <= 3 ? (
                                <Medal className="h-6 w-6" />
                              ) : (
                                `#${player.rank}`
                              )}
                            </div>

                            {/* Avatar */}
                            <div className="text-3xl">{player.avatar}</div>

                            {/* Info */}
                            <div className="flex-1">
                              <div className="font-semibold text-lg group-hover:text-primary transition-colors">
                                {player.name}
                              </div>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Trophy className="h-4 w-4 text-yellow-500" />
                                  {player.points.toLocaleString()} pts
                                </span>
                                <span className="flex items-center gap-1">
                                  <Medal className="h-4 w-4 text-blue-500" />
                                  {player.badges} badges
                                </span>
                                <span className="flex items-center gap-1">
                                  <Flame className="h-4 w-4 text-orange-500" />
                                  {player.streak} dias
                                </span>
                              </div>
                            </div>

                            {/* Trend */}
                            <div className="flex-shrink-0">
                              {player.trend === "up" && (
                                <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                                  <TrendingUp className="h-3 w-3 mr-1" />
                                  Subindo
                                </Badge>
                              )}
                              {player.trend === "down" && (
                                <Badge className="bg-red-500/10 text-red-500 border-red-500/20">
                                  <TrendingUp className="h-3 w-3 mr-1 rotate-180" />
                                  Descendo
                                </Badge>
                              )}
                              {player.trend === "same" && (
                                <Badge variant="outline">
                                  Estável
                                </Badge>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Badges Tab */}
            <TabsContent value="badges" className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {badges.map((badge) => (
                  <Card
                    key={badge.id}
                    className={`group hover:shadow-xl transition-all hover:-translate-y-1 ${
                      badge.unlocked ? 'border-primary/50' : 'opacity-60 grayscale'
                    }`}
                  >
                    <CardContent className="p-6 text-center">
                      <div className={`h-20 w-20 mx-auto mb-4 rounded-full flex items-center justify-center text-4xl ${
                        badge.unlocked
                          ? 'bg-gradient-to-br from-primary/20 to-purple-500/20 shadow-lg group-hover:scale-110 transition-transform'
                          : 'bg-muted'
                      }`}>
                        {badge.unlocked ? badge.icon : "🔒"}
                      </div>
                      <h3 className="font-semibold mb-2">{badge.name}</h3>
                      <Badge
                        variant="outline"
                        className={`text-xs ${getRarityColor(badge.rarity)}`}
                      >
                        {badge.rarity}
                      </Badge>
                      {!badge.unlocked && (
                        <p className="text-xs text-muted-foreground mt-2">Bloqueado</p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 border-t">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20">
          <CardContent className="p-12 text-center space-y-6">
            <Trophy className="h-16 w-16 mx-auto text-yellow-500" />
            <h2 className="text-3xl font-bold">Pronto Para o Desafio?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Participe de desafios, ganhe badges exclusivos, suba no ranking e
              torne-se um mestre em algoritmos e estruturas de dados!
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button size="lg" className="gap-2 bg-gradient-to-r from-yellow-500 to-orange-500">
                <Zap className="h-5 w-5" />
                Começar Agora
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Users className="h-5 w-5" />
                Ver Comunidade
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
