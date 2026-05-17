import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Clock, 
  MapPin, 
  Filter, 
  Trophy, 
  Users, 
  Gamepad2, 
  Bell,
  MoreVertical,
  Edit2,
  Trash2,
  Search,
  CalendarDays,
  LayoutGrid,
  List
} from "lucide-react";
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  isToday,
  parseISO,
  startOfDay,
  endOfDay
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { User, GoatActivity } from "../types";
import { isAdm, isDiretor, isDiretorDaCategoria, MOCK_MODALITIES } from "../constants";
import { 
  Button, 
  Card, 
  Badge, 
  Modal, 
  SectionHeader, 
  FilterBar
} from "../components/ui";

interface CalendarioPageProps {
  user: User;
}

const MOCK_ACTIVITIES: GoatActivity[] = [
  {
    id: "1",
    tipo: "treino",
    titulo: "Treino Futsal Masculino",
    modalidadeId: "futsal",
    categoria: "masculino",
    data: format(new Date(), "yyyy-MM-dd"), // Today
    horarioInicio: "19:00",
    horarioFim: "21:00",
    local: "Ginásio principal",
    descricao: "Treino tático focado em finalização."
  },
  {
    id: "2",
    tipo: "evento",
    titulo: "MedChurras",
    data: format(addMonths(new Date(), 0), "yyyy-MM-22"),
    horarioInicio: "18:00",
    horarioFim: "23:00",
    local: "Espaço Bruta",
    descricao: "Churrasco de integração da medicina."
  },
  {
    id: "3",
    tipo: "jogo",
    titulo: "Vôlei vs Engenharia",
    modalidadeId: "volei",
    categoria: "feminino",
    data: format(new Date(), "yyyy-MM-dd"), // Today
    horarioInicio: "14:00",
    horarioFim: "16:00",
    local: "Arena Central",
    descricao: "Amistoso preparatório."
  },
  {
    id: "4",
    tipo: "reunião",
    titulo: "Reunião de Diretoria",
    data: format(new Date(), "yyyy-MM-dd"), // Today
    horarioInicio: "08:00",
    horarioFim: "09:30",
    local: "Sala da Atlética",
    descricao: "Alinhamento semanal."
  },
  {
    id: "5",
    tipo: "aviso",
    titulo: "Inscrições Abertas JUMS",
    data: format(addMonths(new Date(), 0), "yyyy-MM-25"),
    horarioInicio: "00:00",
    horarioFim: "23:59",
    local: "Online",
    descricao: "Prazo final para inscrições no JUMS."
  }
];

type ViewMode = 'mes' | 'semana' | 'dia';

export default function CalendarioPage({ user }: CalendarioPageProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('mes');
  const [activities, setActivities] = useState<GoatActivity[]>(MOCK_ACTIVITIES);
  const [selectedActivity, setSelectedActivity] = useState<GoatActivity | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeType, setActiveType] = useState('todos');
  const [activeModality, setActiveModality] = useState('todas');

  // Permissions logic
  const canManageAll = isAdm(user.roles);
  const userDirectorates = user.diretoriasModalidades || [];
  
  const canCreate = canManageAll || userDirectorates.length > 0;

  // Filters
  const filteredActivities = useMemo(() => {
    return activities.filter(activity => {
      // Role-based visibility
      const isMyModality = user.modalidades?.some(m => m.modalidadeId === activity.modalidadeId && m.status === 'ativo');
      const isMyDirectorate = userDirectorates.some(d => d.modalidadeId === activity.activityModalityId);
      
      // Basic rule: Atleta sees their modalities + general events
      // Director sees their modality + events
      // ADM sees all
      let visible = false;
      if (canManageAll) visible = true;
      else if (activity.tipo === 'evento' || activity.tipo === 'aviso') visible = true;
      else if (activity.modalidadeId && isMyModality) visible = true;
      else if (activity.modalidadeId && isMyDirectorate) visible = true;

      if (!visible) return false;

      // User filters
      if (activeType !== 'todos' && activity.tipo !== activeType) return false;
      if (activeModality !== 'todas' && activity.modalidadeId !== activeModality) return false;

      return true;
    });
  }, [activities, activeType, activeModality, user, canManageAll, userDirectorates]);

  // Calendar logic
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const resetToToday = () => setCurrentDate(new Date());

  const getActivitiesForDay = (day: Date) => {
    return filteredActivities.filter(activity => isSameDay(parseISO(activity.data), day));
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'treino': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20';
      case 'evento': return 'bg-blue-500/20 text-blue-400 border-blue-500/20';
      case 'reunião': return 'bg-purple-500/20 text-purple-400 border-purple-500/20';
      case 'jogo': return 'bg-accent/20 text-accent border-accent/20';
      case 'aviso': return 'bg-orange-500/20 text-orange-400 border-orange-500/20';
      default: return 'bg-white/5 text-white/40 border-white/5';
    }
  };

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case 'treino': return Users;
      case 'evento': return CalendarIcon;
      case 'reunião': return Trophy;
      case 'jogo': return Gamepad2;
      case 'aviso': return Bell;
      default: return CalendarIcon;
    }
  };

  return (
    <div className="px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <SectionHeader 
          title={<>Agenda <span className="text-outline text-transparent">GOAT</span></> as unknown as string}
          subtitle="Calendário Feral"
        />
      </div>

      {/* Stats Summary - Mini */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {[
          { label: "Hoje", value: getActivitiesForDay(new Date()).length, icon: Clock },
          { label: "Treinos", value: filteredActivities.filter(a => a.tipo === 'treino').length, icon: Users },
          { label: "Jogos", value: filteredActivities.filter(a => a.tipo === 'jogo').length, icon: Gamepad2 },
          { label: "Eventos", value: filteredActivities.filter(a => a.tipo === 'evento').length, icon: CalendarIcon },
          { label: "Pendentes", value: 3, icon: Bell },
        ].map((stat, i) => (
          <Card key={i} className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent">
              <stat.icon size={18} />
            </div>
            <div>
              <div className="text-xl font-black">{stat.value}</div>
              <div className="text-[8px] font-black uppercase text-white/20 tracking-widest">{stat.label}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row gap-6 mb-8">
        <div className="flex-1 flex flex-wrap items-center gap-4">
          <FilterBar 
            activeFilter={activeType}
            onFilterChange={setActiveType}
            filters={[
              { id: 'todos', label: 'Todos' },
              { id: 'treino', label: 'Treinos' },
              { id: 'jogo', label: 'Jogos' },
              { id: 'evento', label: 'Eventos' },
              { id: 'reunião', label: 'Reuniões' },
            ]}
          />
          
          <select 
            value={activeModality}
            onChange={(e) => setActiveModality(e.target.value)}
            className="bg-secondary border border-white/5 rounded-full px-6 py-3 text-[9px] font-black uppercase tracking-widest text-white/60 outline-none focus:border-accent/30 appearance-none"
          >
            <option value="todas">Todas Modalidades</option>
            {MOCK_MODALITIES.map(m => (
              <option key={m.id} value={m.id}>{m.nome}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-4 bg-secondary p-2 rounded-3xl border border-white/5">
          <Button 
            variant={viewMode === 'mes' ? 'accent' : 'ghost'} 
            size="sm" 
            onClick={() => setViewMode('mes')}
            className="rounded-2xl"
          >
            <LayoutGrid size={16} className="mr-2" /> Mês
          </Button>
          <Button 
            variant={viewMode === 'semana' ? 'accent' : 'ghost'} 
            size="sm" 
            onClick={() => setViewMode('semana')}
            className="rounded-2xl"
          >
            <CalendarDays size={16} className="mr-2" /> Semana
          </Button>
          <Button 
            variant={viewMode === 'dia' ? 'accent' : 'ghost'} 
            size="sm" 
            onClick={() => setViewMode('dia')}
            className="rounded-2xl"
          >
            <List size={16} className="mr-2" /> Dia
          </Button>
        </div>

        {canCreate && (
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus size={18} className="mr-2" /> Criar Atividade
          </Button>
        )}
      </div>

      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6 bg-secondary/40 backdrop-blur-md p-6 rounded-[2rem] border border-white/5">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-black uppercase italic tracking-tighter">
            {format(currentDate, 'MMMM yyyy', { locale: ptBR })}
          </h2>
          <Badge variant="neutral">{filteredActivities.length} Itens</Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={prevMonth}>
            <ChevronLeft size={20} />
          </Button>
          <Button variant="secondary" size="sm" onClick={resetToToday} className="text-[10px] font-black uppercase tracking-widest">
            Hoje
          </Button>
          <Button variant="ghost" size="icon" onClick={nextMonth}>
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>

      {/* Calendar Views */}
      <div className="mb-20">
        {viewMode === 'mes' && (
          <div className="grid grid-cols-7 gap-px bg-white/5 rounded-[2.5rem] overflow-hidden border border-white/5">
            {/* Week days labels */}
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
              <div key={day} className="bg-primary/80 py-4 text-center text-[10px] font-black uppercase text-white/20 tracking-widest border-b border-white/5">
                {day}
              </div>
            ))}
            
            {/* Days */}
            {calendarDays.map((day, i) => {
              const dayActivities = getActivitiesForDay(day);
              const isCurrentMonth = isSameMonth(day, monthStart);
              
              return (
                <div 
                  key={i} 
                  className={`
                    min-h-[140px] p-2 flex flex-col gap-1 transition-colors
                    ${isCurrentMonth ? 'bg-primary' : 'bg-primary/40'}
                    hover:bg-white/[0.03]
                  `}
                >
                  <div className="flex justify-between items-center mb-1 px-2">
                    <span className={`
                      text-[10px] font-black 
                      ${isToday(day) ? 'bg-accent text-primary w-6 h-6 rounded-full flex items-center justify-center' : 
                        isCurrentMonth ? 'text-white/40' : 'text-white/10'}
                    `}>
                      {format(day, 'd')}
                    </span>
                  </div>
                  
                  <div className="space-y-1 overflow-y-auto max-h-[100px] no-scrollbar">
                    {dayActivities.slice(0, 3).map(activity => (
                      <div 
                        key={activity.id}
                        onClick={() => {
                          setSelectedActivity(activity);
                          setIsModalOpen(true);
                        }}
                        className={`px-2 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-tight cursor-pointer truncate transition-transform hover:scale-[1.02] ${getTipoColor(activity.tipo)}`}
                      >
                        {activity.horarioInicio} - {activity.titulo}
                      </div>
                    ))}
                    {dayActivities.length > 3 && (
                      <div className="text-[7px] font-black text-white/20 uppercase text-center py-1">
                        + {dayActivities.length - 3} mais
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {viewMode === 'semana' && (
           <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
              {eachDayOfInterval({
                start: startOfWeek(currentDate),
                end: endOfWeek(currentDate)
              }).map((day, i) => {
                const dayActivities = getActivitiesForDay(day);
                return (
                  <div key={i} className="flex flex-col gap-4">
                    <div className={`p-4 rounded-3xl border text-center ${isToday(day) ? 'bg-accent text-primary border-accent' : 'bg-secondary border-white/5'}`}>
                      <p className="text-[8px] font-black uppercase tracking-[0.2em] opacity-60">{format(day, 'EEE', { locale: ptBR })}</p>
                      <p className="text-xl font-black">{format(day, 'd')}</p>
                    </div>
                    <div className="space-y-3">
                      {dayActivities.length > 0 ? dayActivities.map(activity => (
                        <Card 
                          key={activity.id} 
                          className="p-4 cursor-pointer hover:border-white/20"
                          onClick={() => {
                            setSelectedActivity(activity);
                            setIsModalOpen(true);
                          }}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${getTipoColor(activity.tipo)}`}>
                            {React.createElement(getTipoIcon(activity.tipo), { size: 14 })}
                          </div>
                          <p className="text-[10px] font-black uppercase italic leading-tight mb-2 line-clamp-2">{activity.titulo}</p>
                          <div className="flex items-center gap-2 text-[8px] font-bold text-white/40 uppercase">
                            <Clock size={10} className="text-accent" />
                            {activity.horarioInicio}
                          </div>
                        </Card>
                      )) : (
                        <p className="text-[8px] font-bold text-white/10 uppercase tracking-widest text-center py-4">Sem itens</p>
                      )}
                    </div>
                  </div>
                );
              })}
           </div>
        )}

        {viewMode === 'dia' && (
          <div className="space-y-6">
            <div className="flex items-center gap-6 p-8 bg-secondary/40 backdrop-blur-md rounded-[2.5rem] border border-white/5">
              <div className="w-20 h-20 rounded-3xl bg-accent flex flex-col items-center justify-center text-primary">
                <span className="text-[10px] font-black uppercase tracking-widest">{format(currentDate, 'MMM', { locale: ptBR })}</span>
                <span className="text-3xl font-black">{format(currentDate, 'd')}</span>
              </div>
              <div>
                <h3 className="text-2xl font-black uppercase italic italic">{format(currentDate, 'EEEE', { locale: ptBR })}</h3>
                <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Confira a programação completa para hoje</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {getActivitiesForDay(currentDate).length > 0 ? (
                getActivitiesForDay(currentDate).map(activity => (
                  <Card key={activity.id} className="p-8 hover:border-white/20 transition-all group">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-center gap-6">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border ${getTipoColor(activity.tipo)}`}>
                          {React.createElement(getTipoIcon(activity.tipo), { size: 24 })}
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                             <Badge variant="neutral" className="bg-white/5 text-[8px]">{activity.tipo}</Badge>
                             <span className="text-xs font-black text-accent">{activity.horarioInicio} - {activity.horarioFim}</span>
                          </div>
                          <h4 className="text-xl font-black uppercase italic italic mb-1">{activity.titulo}</h4>
                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                             <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase">
                                <MapPin size={14} className="text-accent" />
                                {activity.local}
                             </div>
                             {activity.modalidadeId && (
                               <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase">
                                  <Trophy size={14} className="text-accent" />
                                  {activity.modalidadeId} {activity.categoria}
                               </div>
                             )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 self-end md:self-center">
                        <Button variant="ghost" size="sm" onClick={() => { setSelectedActivity(activity); setIsModalOpen(true); }}>
                          Detalhes
                        </Button>
                        {canManageAll && (
                          <Button variant="secondary" size="icon" className="rounded-xl">
                            <MoreVertical size={16} />
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="py-20 text-center bg-white/5 border border-dashed border-white/10 rounded-[3rem]">
                  <CalendarIcon size={48} className="mx-auto text-white/10 mb-4" />
                  <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Nenhuma atividade para este dia</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Activity Details / Create Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setSelectedActivity(null); }}
        title={selectedActivity ? "Detalhes da Atividade" : "Nova Atividade"}
        footer={
          selectedActivity ? (
            <div className="flex gap-2 w-full">
              {(canManageAll || (selectedActivity.modalidadeId && isDiretorDaCategoria(user, selectedActivity.modalidadeId, selectedActivity.categoria as any))) && (
                <>
                  <Button variant="danger" className="flex-1">Excluir</Button>
                  <Button variant="accent" className="flex-1">Editar</Button>
                </>
              )}
              {!selectedActivity.modalidadeId && canManageAll && (
                 <Button variant="accent" className="flex-1">Editar</Button>
              )}
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Fechar</Button>
            </div>
          ) : (
            <>
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
              <Button variant="accent">Salvar Atividade</Button>
            </>
          )
        }
      >
        {selectedActivity ? (
          <div className="space-y-8">
            <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 text-center">
              <div className={`w-20 h-20 rounded-3xl mx-auto mb-6 flex items-center justify-center border ${getTipoColor(selectedActivity.tipo)}`}>
                {React.createElement(getTipoIcon(selectedActivity.tipo), { size: 32 })}
              </div>
              <Badge variant="neutral" className="mb-4 uppercase">{selectedActivity.tipo}</Badge>
              <h3 className="text-3xl font-black uppercase italic italic mb-2">{selectedActivity.titulo}</h3>
              <p className="text-sm font-medium text-white/40 leading-relaxed italic px-4">
                {selectedActivity.descricao || "Sem decrição informada."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="p-6 bg-white/[0.03] border border-white/5 rounded-3xl">
                  <p className="text-[8px] font-black text-accent uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Clock size={12} /> Horário e Local
                  </p>
                  <p className="text-lg font-black text-white italic">{format(parseISO(selectedActivity.data), 'dd/MM/yyyy')}</p>
                  <p className="text-sm font-bold text-white/60 mb-3">{selectedActivity.horarioInicio} às {selectedActivity.horarioFim}</p>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase">
                    <MapPin size={14} className="text-accent" />
                    {selectedActivity.local}
                  </div>
               </div>

               <div className="p-6 bg-white/[0.03] border border-white/5 rounded-3xl">
                  <p className="text-[8px] font-black text-accent uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Trophy size={12} /> Modalidade
                  </p>
                  {selectedActivity.modalidadeId ? (
                    <>
                      <p className="text-xl font-black text-white italic uppercase">{selectedActivity.modalidadeId}</p>
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{selectedActivity.categoria}</p>
                    </>
                  ) : (
                    <p className="text-sm font-bold text-white/40 uppercase italic">Geral / Não vinculada</p>
                  )}
               </div>
            </div>

            {selectedActivity.tipo === 'treino' && (
              <Button variant="accent" className="w-full py-6 rounded-3xl">
                <Plus size={18} className="mr-2" /> Abrir Chamada de Presença
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="text-[10px] font-black text-accent uppercase tracking-widest mb-2 block ml-2">Tipo</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none text-white font-bold appearance-none">
                    <option value="treino">Treino</option>
                    <option value="jogo">Jogo</option>
                    <option value="evento">Evento</option>
                    <option value="reunião">Reunião</option>
                    <option value="aviso">Aviso</option>
                  </select>
               </div>
               <div>
                  <label className="text-[10px] font-black text-accent uppercase tracking-widest mb-2 block ml-2">Data</label>
                  <input type="date" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none text-white font-bold" />
               </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-accent uppercase tracking-widest mb-2 block ml-2">Título</label>
              <input type="text" placeholder="NOME DA ATIVIDADE..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none text-white font-bold uppercase" />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="text-[10px] font-black text-accent uppercase tracking-widest mb-2 block ml-2">Início</label>
                  <input type="time" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none text-white font-bold" />
               </div>
               <div>
                  <label className="text-[10px] font-black text-accent uppercase tracking-widest mb-2 block ml-2">Fim</label>
                  <input type="time" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none text-white font-bold" />
               </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-accent uppercase tracking-widest mb-2 block ml-2">Local</label>
              <input type="text" placeholder="ONDE SERÁ REALIZADO?" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none text-white font-bold uppercase" />
            </div>

            <div>
              <label className="text-[10px] font-black text-accent uppercase tracking-widest mb-2 block ml-2">Descrição</label>
              <textarea placeholder="DETALHES ADICIONAIS..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-6 outline-none text-white font-bold uppercase min-h-[100px] resize-none"></textarea>
            </div>
            
            <Badge variant="neutral" className="w-full py-4 bg-white/5 border-dashed border-white/10 opacity-50 justify-center">
              Futuramente: Integração com Notificações Push
            </Badge>
          </div>
        )}
      </Modal>

      {/* Development Note */}
      <div className="mt-20">
        <Card variant="outlined" className="bg-white/5 p-8">
          <h5 className="text-[10px] font-black text-accent uppercase tracking-[0.3em] mb-4">Notas de Desenvolvimento (Calendário)</h5>
          <ul className="text-[8px] font-bold text-white/30 uppercase tracking-[0.15em] space-y-2 leading-relaxed italic">
             <li>• Armazenamento: Coleção 'calendario' com campos de data indexados para queries por intervalo.</li>
             <li>• Visibilidade: Queries compostas usando 'diretoriasModalidades' do usuário logado.</li>
             <li>• Frequência: Ao abrir chamada de um treino, vincular o ID da atividade para relatórios precisos.</li>
             <li>• Cache: Implementar persistência local para visualização offline da agenda.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
