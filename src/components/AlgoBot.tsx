import { useState, useRef, useEffect } from 'react';
import { useAlgoBot } from '@/contexts/AlgoBotContext';
import {
  Bot,
  X,
  Send,
  MessageSquare,
  Trash2,
  Plus,
  ChevronDown,
  Code2,
  Calculator,
  BookOpen,
  Sparkles,
  History,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism';
import '../styles/AlgoBot.css';

export const AlgoBot = () => {
  const {
    isOpen,
    toggleBot,
    closeBot,
    currentConversation,
    conversations,
    sendMessage,
    createNewConversation,
    loadConversation,
    deleteConversation,
    clearHistory,
  } = useAlgoBot();

  const [input, setInput] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'tools'>('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentConversation?.messages]);

  useEffect(() => {
    if (isOpen && !currentConversation) {
      createNewConversation();
    }
  }, [isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
    inputRef.current?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { label: 'Big O Notation', icon: Calculator, query: 'Explique Big O notation' },
    { label: 'Bubble Sort', icon: Code2, query: 'Como funciona Bubble Sort?' },
    { label: 'Binary Search', icon: BookOpen, query: 'Explique Binary Search' },
    { label: 'Exercício', icon: Sparkles, query: 'Me dê um exercício de complexidade' },
  ];

  if (!isOpen) {
    return (
      <button className="algobot-trigger" onClick={toggleBot} aria-label="Abrir AlgoBot">
        <div className="algobot-trigger-icon">
          <Bot size={24} />
        </div>
        <div className="algobot-trigger-pulse"></div>
      </button>
    );
  }

  return (
    <div className="algobot-container">
      {/* Header */}
      <div className="algobot-header">
        <div className="algobot-header-left">
          <div className="algobot-avatar">
            <Bot size={20} />
          </div>
          <div className="algobot-header-info">
            <h3 className="algobot-title">AlgoBot</h3>
            <p className="algobot-subtitle">Especialista em Algoritmos</p>
          </div>
        </div>
        <div className="algobot-header-actions">
          <button
            className="algobot-header-btn"
            onClick={() => setShowHistory(!showHistory)}
            aria-label="Histórico"
          >
            <History size={18} />
          </button>
          <button className="algobot-header-btn" onClick={closeBot} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="algobot-tabs">
        <button
          className={`algobot-tab ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          <MessageSquare size={16} />
          Chat
        </button>
        <button
          className={`algobot-tab ${activeTab === 'tools' ? 'active' : ''}`}
          onClick={() => setActiveTab('tools')}
        >
          <Calculator size={16} />
          Ferramentas
        </button>
      </div>

      {/* History Sidebar */}
      {showHistory && (
        <div className="algobot-history-sidebar">
          <div className="algobot-history-header">
            <h4>Histórico</h4>
            <button onClick={clearHistory} className="algobot-clear-btn" title="Limpar tudo">
              <Trash2 size={14} />
            </button>
          </div>
          <div className="algobot-history-list">
            {conversations.length === 0 ? (
              <p className="algobot-history-empty">Nenhuma conversa ainda</p>
            ) : (
              conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`algobot-history-item ${currentConversation?.id === conv.id ? 'active' : ''}`}
                  onClick={() => {
                    loadConversation(conv.id);
                    setShowHistory(false);
                  }}
                >
                  <MessageSquare size={14} />
                  <span className="algobot-history-title">{conv.title}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteConversation(conv.id);
                    }}
                    className="algobot-history-delete"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))
            )}
          </div>
          <button onClick={createNewConversation} className="algobot-new-chat-btn">
            <Plus size={16} />
            Nova Conversa
          </button>
        </div>
      )}

      {/* Content */}
      <div className="algobot-content">
        {activeTab === 'chat' ? (
          <>
            {/* Messages */}
            <div className="algobot-messages">
              {currentConversation?.messages.map((msg) => (
                <div key={msg.id} className={`algobot-message ${msg.type}`}>
                  <div className="algobot-message-avatar">
                    {msg.type === 'bot' ? <Bot size={16} /> : <div className="user-avatar">U</div>}
                  </div>
                  <div className="algobot-message-content">
                    <ReactMarkdown
                      components={{
                        code({ node, inline, className, children, ...props }: any) {
                          const match = /language-(\w+)/.exec(className || '');
                          return !inline && match ? (
                            <SyntaxHighlighter
                              style={dracula}
                              language={match[1]}
                              PreTag="div"
                              {...props}
                            >
                              {String(children).replace(/\n$/, '')}
                            </SyntaxHighlighter>
                          ) : (
                            <code className={className} {...props}>
                              {children}
                            </code>
                          );
                        },
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                    {msg.codeExample && (
                      <div className="algobot-code-block">
                        <SyntaxHighlighter language="javascript" style={dracula}>
                          {msg.codeExample}
                        </SyntaxHighlighter>
                      </div>
                    )}
                    {msg.complexity && (
                      <div className="algobot-complexity-badge">
                        <Calculator size={12} />
                        Complexidade: <strong>{msg.complexity}</strong>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {currentConversation?.messages.length === 1 && (
              <div className="algobot-quick-actions">
                <p className="algobot-quick-title">Ações Rápidas:</p>
                <div className="algobot-quick-grid">
                  {quickActions.map((action) => (
                    <button
                      key={action.label}
                      className="algobot-quick-btn"
                      onClick={() => {
                        setInput(action.query);
                        inputRef.current?.focus();
                      }}
                    >
                      <action.icon size={16} />
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="algobot-tools">
            <h3 className="algobot-tools-title">🛠️ Ferramentas</h3>

            <div className="algobot-tool-card">
              <h4>📊 Calculadora de Complexidade</h4>
              <p>Analise a complexidade do seu código automaticamente</p>
              <button className="algobot-tool-btn" onClick={() => setInput('Como calcular Big O?')}>
                Usar Ferramenta
              </button>
            </div>

            <div className="algobot-tool-card">
              <h4>💪 Exercícios Práticos</h4>
              <p>Pratique análise de complexidade com exercícios</p>
              <button className="algobot-tool-btn" onClick={() => setInput('Me dê um exercício')}>
                Começar
              </button>
            </div>

            <div className="algobot-tool-card">
              <h4>📚 Biblioteca de Algoritmos</h4>
              <p>Explore algoritmos com exemplos e complexidades</p>
              <button className="algobot-tool-btn" onClick={() => setInput('Mostre algoritmos de ordenação')}>
                Explorar
              </button>
            </div>

            <div className="algobot-tool-card">
              <h4>🎯 Comparador de Algoritmos</h4>
              <p>Compare complexidades de diferentes algoritmos</p>
              <button className="algobot-tool-btn" onClick={() => setInput('Compare Bubble Sort e Quick Sort')}>
                Comparar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="algobot-input-container">
        <input
          ref={inputRef}
          type="text"
          className="algobot-input"
          placeholder="Digite sua pergunta sobre algoritmos..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button
          className="algobot-send-btn"
          onClick={handleSend}
          disabled={!input.trim()}
          aria-label="Enviar mensagem"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};
