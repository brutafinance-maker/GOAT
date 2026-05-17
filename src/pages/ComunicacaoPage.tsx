import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  Send, 
  Search, 
  Users, 
  Shield, 
  Trophy, 
  Hash,
  MoreVertical,
  Paperclip,
  Smile,
  Check,
  CheckCheck,
  Menu,
  X,
  Circle
} from "lucide-react";
import { User, GoatChat, GoatMessage } from "../types";
import { isAdm, isDiretor, isDiretorDaCategoria } from "../constants";
import { 
  Button, 
  Card, 
  Badge, 
  SearchBar,
  SectionHeader,
  LoadingSpinner
} from "../components/ui";
import { getMockUserGamification } from "../services/gamificationService";

interface ComunicacaoPageProps {
  user: User;
}

const getBadgeVariant = (badge: string) => {
  switch (badge) {
    case 'Elite': return 'elite';
    case 'Ouro': return 'ouro';
    case 'Prata': return 'prata';
    case 'Bronze': return 'bronze';
    default: return 'neutral';
  }
};

const MOCK_CHATS: GoatChat[] = [
  {
    id: "chat-geral",
    nome: "Chat Geral Atlética",
    tipo: "geral",
    membros: 452,
    ultimaMensagem: "Quem vamos pro MedChurras?",
    horarioUltimaMensagem: "14:20",
    naoLidas: 12,
    online: true
  },
  {
    id: "chat-futsal-masc",
    nome: "Futsal Masculino",
    tipo: "modalidade",
    modalidadeId: "futsal",
    categoria: "masculino",
    membros: 18,
    ultimaMensagem: "Treino hoje no Ginásio A!",
    horarioUltimaMensagem: "09:00",
    naoLidas: 0,
    online: true
  },
  {
    id: "chat-volei-fem",
    nome: "Vôlei Feminino",
    tipo: "modalidade",
    modalidadeId: "volei",
    categoria: "feminino",
    membros: 15,
    ultimaMensagem: "Confirmado o amistoso.",
    horarioUltimaMensagem: "Ontem",
    naoLidas: 2,
    online: false
  },
  {
    id: "chat-diretoria-esportes",
    nome: "Diretoria de Esportes",
    tipo: "diretoria",
    membros: 6,
    ultimaMensagem: "Pauta da reunião enviada.",
    horarioUltimaMensagem: "10:15",
    naoLidas: 0,
    online: true
  },
  {
    id: "chat-adm",
    nome: "Comitê Executivo (ADM)",
    tipo: "adm",
    membros: 4,
    ultimaMensagem: "Sistema atualizado com sucesso.",
    horarioUltimaMensagem: "08:30",
    naoLidas: 1,
    online: true
  }
];

const MOCK_MESSAGES_DATA: Record<string, GoatMessage[]> = {
  "chat-geral": [
    { id: "1", usuario: "Felipe (Presidente)", usuarioId: "adm-1", mensagem: "Fala pessoal! Passando para avisar que os novos uniformes chegaram.", data: "2026-05-17", horario: "10:00" },
    { id: "2", usuario: "Ana (Vôlei)", usuarioId: "user-2", mensagem: "Boa! Onde podemos retirar?", data: "2026-05-17", horario: "10:05" },
    { id: "3", usuario: "Felipe (Presidente)", usuarioId: "adm-1", mensagem: "Na sala da atlética, das 14h às 18h.", data: "2026-05-17", horario: "10:07" },
    { id: "4", usuario: "Carlos (Futsal)", usuarioId: "user-1", mensagem: "Quem vamos pro MedChurras?", data: "2026-05-17", horario: "14:20" },
  ],
  "chat-futsal-masc": [
    { id: "1", usuario: "Treinador Marcos", usuarioId: "staff-1", mensagem: "Treino hoje no Ginásio A!", data: "2026-05-17", horario: "08:45" },
    { id: "2", usuario: "Carlos", usuarioId: "user-1", mensagem: "Presença confirmada.", data: "2026-05-17", horario: "09:00" },
  ]
};

export default function ComunicacaoPage({ user }: ComunicacaoPageProps) {
  const [selectedChat, setSelectedChat] = useState<GoatChat | null>(null);
  const [messages, setMessages] = useState<GoatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load chat messages when selected
  useEffect(() => {
    if (selectedChat) {
      setMessages(MOCK_MESSAGES_DATA[selectedChat.id] || []);
      // On mobile, close sidebar when chat is selected
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      }
    }
  }, [selectedChat]);

  // Permissions logic for chat list
  const filteredChats = useMemo(() => {
    return MOCK_CHATS.filter(chat => {
      // Search filter
      if (searchTerm && !chat.nome.toLowerCase().includes(searchTerm.toLowerCase())) return false;

      // Access rules
      if (isAdm(user.roles)) return true;
      
      if (chat.tipo === 'geral') return true;
      
      if (chat.tipo === 'modalidade') {
        const isMyModality = user.modalidades?.some(m => m.modalidadeId === chat.modalidadeId && m.status === 'ativo');
        const isMyDirectorate = user.diretoriasModalidades?.some(d => d.modalidadeId === chat.modalidadeId);
        return isMyModality || isMyDirectorate;
      }
      
      if (chat.tipo === 'diretoria') {
        return isDiretor(user.roles);
      }
      
      if (chat.tipo === 'adm') return false;

      return false;
    });
  }, [user, searchTerm]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChat) return;

    const msg: GoatMessage = {
      id: Date.now().toString(),
      usuario: user.nome,
      usuarioId: user.id,
      mensagem: newMessage,
      data: new Date().toISOString().split('T')[0],
      horario: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, msg]);
    setNewMessage("");
  };

  const getChatIcon = (tipo: GoatChat['tipo']) => {
    switch (tipo) {
      case 'geral': return <Users size={18} />;
      case 'modalidade': return <Trophy size={18} />;
      case 'diretoria': return <Shield size={18} />;
      case 'adm': return <Shield size={18} className="text-red-500" />;
      default: return <MessageSquare size={18} />;
    }
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col md:flex-row gap-6 relative overflow-hidden">
      
      {/* Sidebar - Chats List */}
      <AnimatePresence>
        {(isSidebarOpen || window.innerWidth >= 1024) && (
          <motion.div 
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className={`
              absolute lg:relative z-20 w-full lg:w-80 h-full bg-secondary border border-white/5 rounded-[2.5rem] flex flex-col
              ${!isSidebarOpen ? 'hidden lg:flex' : 'flex'}
            `}
          >
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-xl font-black uppercase italic italic">Canais</h2>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-2 text-white/40 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4">
              <SearchBar 
                value={searchTerm} 
                onChange={setSearchTerm} 
                placeholder="BUSCAR CANAL..." 
                className="bg-white/5"
              />
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-2 space-y-1">
              {filteredChats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat)}
                  className={`
                    w-full flex items-center gap-4 p-4 rounded-3xl transition-all text-left
                    ${selectedChat?.id === chat.id 
                      ? 'bg-accent text-primary' 
                      : 'hover:bg-white/5 text-white/60'}
                  `}
                >
                  <div className={`
                    w-12 h-12 rounded-2xl flex items-center justify-center relative
                    ${selectedChat?.id === chat.id ? 'bg-primary/20' : 'bg-white/5'}
                  `}>
                    {getChatIcon(chat.tipo)}
                    {chat.online && (
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-secondary rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-black uppercase truncate">{chat.nome}</span>
                      <span className="text-[8px] font-bold opacity-60">{chat.horarioUltimaMensagem}</span>
                    </div>
                    <div className="flex items-center justify-between">
                       <p className="text-[9px] font-medium truncate opacity-60">{chat.ultimaMensagem}</p>
                       {chat.naoLidas > 0 && selectedChat?.id !== chat.id && (
                         <div className="min-w-[16px] h-4 px-1 rounded-full bg-accent text-primary text-[8px] font-black flex items-center justify-center">
                           {chat.naoLidas}
                         </div>
                       )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] overflow-hidden">
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <header className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-2 lg:hidden text-white/40 hover:text-white"
                >
                  <Menu size={20} />
                </button>
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-accent border border-white/5">
                  {getChatIcon(selectedChat.tipo)}
                </div>
                <div>
                  <h3 className="text-lg font-black uppercase italic italic leading-none mb-1">{selectedChat.nome}</h3>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Circle size={8} className="fill-emerald-500 text-emerald-500" />
                      <span className="text-[9px] font-black first-letter:uppercase text-emerald-400 tracking-widest">Online</span>
                    </div>
                    <span className="text-white/20 text-[9px]">•</span>
                    <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">{selectedChat.membros} Membros</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Search size={18} />
                </Button>
                <Button variant="secondary" size="icon" className="rounded-xl">
                  <MoreVertical size={18} />
                </Button>
              </div>
            </header>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-6">
              <div className="flex flex-col items-center py-10 opacity-20">
                 <div className="p-6 bg-white/5 rounded-full mb-4">
                    <Shield size={32} />
                 </div>
                 <p className="text-[10px] font-black uppercase tracking-[0.3em] text-center">
                    As mensagens são protegidas pela criptografia GOAT
                 </p>
                 <p className="text-[8px] font-bold uppercase mt-2">Padrão de segurança BrutaMed</p>
              </div>

              {messages.map((msg, idx) => {
                const isMine = msg.usuarioId === user.id;
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex gap-3 max-w-[80%] ${isMine ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className="w-8 h-8 rounded-xl bg-white/5 flex-shrink-0 flex items-center justify-center text-[10px] font-black text-accent uppercase border border-white/5">
                        {msg.usuario.charAt(0)}
                      </div>
                      <div>
                        {!isMine && (
                          <div className="flex items-center gap-2 ml-1 mb-1">
                            <span className="text-[8px] font-black uppercase text-accent">
                              {msg.usuario}
                            </span>
                            <Badge variant={getBadgeVariant(getMockUserGamification(msg.usuarioId).badge)} className="h-3 text-[5px] px-1 py-0 opacity-80">
                              {getMockUserGamification(msg.usuarioId).badge}
                            </Badge>
                          </div>
                        )}
                        <div className={`
                          p-4 rounded-3xl relative
                          ${isMine 
                            ? 'bg-accent text-primary rounded-tr-none' 
                            : 'bg-white/5 text-white/80 rounded-tl-none border border-white/5'}
                        `}>
                          <p className="text-[11px] font-medium leading-relaxed">{msg.mensagem}</p>
                          <div className={`flex items-center justify-end gap-1 mt-2 ${isMine ? 'text-primary/60' : 'text-white/20'}`}>
                            <span className="text-[7px] font-bold uppercase">{msg.horario}</span>
                            {isMine && <CheckCheck size={10} />}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <footer className="p-6 border-t border-white/5 bg-secondary/20">
              <form onSubmit={handleSendMessage} className="flex items-center gap-3 bg-secondary border border-white/5 rounded-full px-6 py-2">
                <Button variant="ghost" size="icon" type="button" className="text-white/20 hover:text-white">
                  <Smile size={20} />
                </Button>
                <Button variant="ghost" size="icon" type="button" className="text-white/20 hover:text-white">
                  <Paperclip size={20} />
                </Button>
                <input 
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="ENVIE UMA MENSAGEM PARA O CANAL..."
                  className="flex-1 bg-transparent text-white font-bold outline-none border-none py-3 text-[10px] uppercase placeholder:text-white/10"
                />
                <Button 
                  variant="accent" 
                  size="icon" 
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="shadow-lg shadow-accent/20"
                >
                  <Send size={18} />
                </Button>
              </form>
            </footer>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
            <div className="w-24 h-24 rounded-[2.5rem] bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-8 animate-pulse shadow-[0_0_50px_rgba(var(--accent-rgb),0.1)]">
              <MessageSquare size={40} />
            </div>
            <h3 className="text-4xl font-black uppercase italic italic mb-4">Escolha um <span className="text-outline text-transparent">Canal</span></h3>
            <p className="text-muted text-[10px] font-black uppercase tracking-[0.3em] max-w-xs leading-relaxed">
              Clique em um dos canais na lateral para iniciar a comunicação com sua modalidade ou diretoria.
            </p>
            
            <div className="mt-12 grid grid-cols-2 gap-4 w-full max-w-md">
               <Card className="p-6 border-dashed opacity-40">
                  <Shield size={24} className="text-accent mb-4 mx-auto" />
                  <p className="text-[8px] font-black uppercase tracking-widest">Segurança<br/>BrutaMed</p>
               </Card>
               <Card className="p-6 border-dashed opacity-40">
                  <Trophy size={24} className="text-accent mb-4 mx-auto" />
                  <p className="text-[8px] font-black uppercase tracking-widest">Chat da<br/>Modalidade</p>
               </Card>
            </div>
          </div>
        )}
      </div>

      {/* Floating Action Button for Mobile sidebar toggle */}
      {!isSidebarOpen && (
        <Button 
          onClick={() => setIsSidebarOpen(true)}
          className="fixed bottom-24 right-6 lg:hidden shadow-2xl z-30"
          size="icon"
        >
          <Menu size={24} />
        </Button>
      )}

      {/* Firebase Development Note Overlay */}
      <div className="absolute bottom-6 right-6 hidden xl:block pointer-events-none">
        <div className="bg-primary/80 backdrop-blur-md border border-white/5 rounded-3xl p-4 max-w-xs shadow-2xl">
          <p className="text-[8px] font-black text-accent uppercase tracking-widest mb-2">Futuro Firestore Realtime</p>
          <p className="text-[7px] font-bold text-white/30 uppercase tracking-widest leading-relaxed">
            • Implementar listeners (.onSnapshot) para sincronização instantânea.
            • Coleção 'chats' e subcoleção 'messages'.
            • Notificações push via Firebase Cloud Messaging.
          </p>
        </div>
      </div>
    </div>
  );
}
