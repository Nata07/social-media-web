import { useState } from 'react';
import { ArrowLeft, Bell, FileText, Calendar, PlusCircle, Instagram, Facebook, Youtube, ChevronDown, X, AlertCircle, Check, Link as LinkIcon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ImageModal } from '../../components/ImageModal';
import { PostDetailModal } from '../../components/PostDetailModal';

type PostStatus = 'em_aprovacao' | 'reprovados' | 'em_ajuste' | 'aprovado' | 'todos';

interface Post {
  id: string;
  data: string;
  hora: string;
  diaSemana: string;
  redeSocial: 'facebook' | 'instagram' | 'tiktok' | 'linkedin';
  status: 'em_aprovacao' | 'reprovados' | 'em_ajuste' | 'aprovado';
  imagem: string;
  legenda: string;
  tipo: 'Reels' | 'Post' | 'Story';
  tags: string[];
  acaoData?: string;
  acaoHora?: string;
  categoria: 'Reels' | 'Carrousel' | 'Stories' | 'Card' | 'Foto';
  dia: number; // Dia do mês para o calendário
}

const ClienteDashboard = () => {
  const [activeTab, setActiveTab] = useState<'inicio' | 'conteudo' | 'demandas' | 'calendario'>('inicio');
  const [selectedCycle, setSelectedCycle] = useState('Ciclo 1 - 04 Abril a 05 de Maio 2024');
  const [activeStatus, setActiveStatus] = useState<PostStatus>('todos');
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [postDetailModalOpen, setPostDetailModalOpen] = useState(false);
  const [selectedPostIndex, setSelectedPostIndex] = useState(0);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [dayModalOpen, setDayModalOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  // Gerar calendário do mês atual
  const generateCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Primeiro dia do mês
    const firstDay = new Date(year, month, 1);
    // Último dia do mês
    const lastDay = new Date(year, month + 1, 0);
    
    // Dia da semana do primeiro dia (0 = Domingo, 1 = Segunda, etc.)
    const firstDayOfWeek = firstDay.getDay();
    // Ajustar para Segunda = 0
    const startOffset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;
    
    // Total de dias no mês
    const daysInMonth = lastDay.getDate();
    
    // Calcular dias do mês anterior para preencher
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const daysInPrevMonth = new Date(prevYear, prevMonth + 1, 0).getDate();
    
    const calendar: Array<{ day: number; isCurrentMonth: boolean; date: Date }> = [];
    
    // Adicionar dias do mês anterior
    for (let i = startOffset - 1; i >= 0; i--) {
      calendar.push({
        day: daysInPrevMonth - i,
        isCurrentMonth: false,
        date: new Date(prevYear, prevMonth, daysInPrevMonth - i)
      });
    }
    
    // Adicionar dias do mês atual
    for (let day = 1; day <= daysInMonth; day++) {
      calendar.push({
        day,
        isCurrentMonth: true,
        date: new Date(year, month, day)
      });
    }
    
    // Adicionar dias do próximo mês para completar 35 células (5 semanas)
    const remainingCells = 35 - calendar.length;
    for (let day = 1; day <= remainingCells; day++) {
      const nextMonth = month === 11 ? 0 : month + 1;
      const nextYear = month === 11 ? year + 1 : year;
      calendar.push({
        day,
        isCurrentMonth: false,
        date: new Date(nextYear, nextMonth, day)
      });
    }
    
    return calendar;
  };

  const calendarDays = generateCalendar();
  
  // Obter nome do mês e ano atuais
  const monthName = currentDate.toLocaleDateString('pt-BR', { month: 'long' });
  const monthNameCapitalized = monthName.charAt(0).toUpperCase() + monthName.slice(1);
  const yearNumber = currentDate.getFullYear();

  // Funções de navegação do calendário
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const handleImageClick = (images: string[], index: number = 0) => {
    setSelectedImages(images);
    setSelectedImageIndex(index);
    setImageModalOpen(true);
  };

  const handlePostDetailClick = (index: number) => {
    setSelectedPostIndex(index);
    setPostDetailModalOpen(true);
  };

  // Dados mockados do cliente
  const cliente = {
    nome: 'Don Comunicação Digital',
    foto: null, // Se null, usa inicial
    banner: null, // Se null, usa banner padrão
    redes: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
    }
  };

  const statusConfig = {
    em_aprovacao: { label: 'Em aprovação', color: '#5E5FF6', bgColor: '#5E5FF60D', bgSelected: 'rgba(94, 95, 246, 0.05)', count: 10 },
    reprovados: { label: 'Reprovados', color: '#E43434', bgColor: '#E434340D', bgSelected: 'rgba(228, 52, 52, 0.05)', count: 2 },
    em_ajuste: { label: 'Em ajuste', color: '#F0AC28', bgColor: '#F0AC280D', bgSelected: 'rgba(240, 172, 40, 0.05)', count: 5 },
    aprovado: { label: 'Aprovado', color: '#50B421', bgColor: '#50B4210D', bgSelected: 'rgba(80, 180, 33, 0.05)', count: 15 },
    todos: { label: 'Todos os conteúdos', color: '#323232', bgColor: '#3232320D', bgSelected: 'rgba(50, 50, 50, 0.05)', count: 32 },
  };

  const categoriaConfig = {
    Reels: { label: 'Reels', color: '#2FA4E4' },
    Carrousel: { label: 'Carrousel', color: '#B08943' },
    Stories: { label: 'Stories', color: '#317113' },
    Card: { label: 'Card', color: '#1A1A38' },
    Foto: { label: 'Foto', color: '#4D41EA' },
  };

  const posts: Post[] = [
    {
      id: '1',
      data: '01/04',
      hora: '10:00am',
      diaSemana: 'Seg',
      redeSocial: 'instagram',
      status: 'em_aprovacao',
      imagem: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      legenda: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      tipo: 'Story',
      tags: ['Promocional', 'Trend'],
      categoria: 'Stories',
      dia: 1,
    },
    {
      id: '2',
      data: '01/04',
      hora: '10:00am',
      diaSemana: 'Seg',
      redeSocial: 'facebook',
      status: 'em_aprovacao',
      imagem: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400',
      legenda: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      tipo: 'Post',
      tags: ['Promocional', 'Trend'],
      categoria: 'Carrousel',
      dia: 1,
    },
    {
      id: '3',
      data: '03/04',
      hora: '10:00am',
      diaSemana: 'Qua',
      redeSocial: 'instagram',
      status: 'aprovado',
      imagem: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400',
      legenda: 'Conteúdo aprovado para publicação.',
      tipo: 'Story',
      tags: ['Trend'],
      acaoData: '04/04/2024',
      acaoHora: '09:18',
      categoria: 'Stories',
      dia: 3,
    },
    {
      id: '4',
      data: '04/04',
      hora: '10:00am',
      diaSemana: 'Qui',
      redeSocial: 'facebook',
      status: 'reprovados',
      imagem: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      legenda: 'Este conteúdo foi reprovado.',
      tipo: 'Post',
      tags: ['Promocional'],
      acaoData: '04/04/2024',
      acaoHora: '09:18',
      categoria: 'Card',
      dia: 4,
    },
    {
      id: '5',
      data: '04/04',
      hora: '10:00am',
      diaSemana: 'Qui',
      redeSocial: 'instagram',
      status: 'em_ajuste',
      imagem: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400',
      legenda: 'Conteúdo em processo de ajuste.',
      tipo: 'Reels',
      tags: ['Promocional', 'Trend'],
      acaoData: '04/04/2024',
      acaoHora: '09:18',
      categoria: 'Reels',
      dia: 4,
    },
    {
      id: '6',
      data: '05/04',
      hora: '10:00am',
      diaSemana: 'Sex',
      redeSocial: 'facebook',
      status: 'aprovado',
      imagem: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400',
      legenda: 'Conteúdo aprovado.',
      tipo: 'Post',
      tags: ['Trend'],
      acaoData: '04/04/2024',
      acaoHora: '09:18',
      categoria: 'Carrousel',
      dia: 5,
    },
    {
      id: '7',
      data: '09/04',
      hora: '10:00am',
      diaSemana: 'Ter',
      redeSocial: 'instagram',
      status: 'em_aprovacao',
      imagem: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      legenda: 'Novo conteúdo.',
      tipo: 'Reels',
      tags: ['Promocional'],
      categoria: 'Reels',
      dia: 9,
    },
    {
      id: '8',
      data: '11/04',
      hora: '10:00am',
      diaSemana: 'Qui',
      redeSocial: 'facebook',
      status: 'aprovado',
      imagem: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400',
      legenda: 'Post aprovado.',
      tipo: 'Post',
      tags: ['Trend'],
      acaoData: '10/04/2024',
      acaoHora: '14:30',
      categoria: 'Carrousel',
      dia: 11,
    },
    {
      id: '9',
      data: '12/04',
      hora: '10:00am',
      diaSemana: 'Sex',
      redeSocial: 'instagram',
      status: 'aprovado',
      imagem: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400',
      legenda: 'Stories do dia.',
      tipo: 'Story',
      tags: ['Trend'],
      acaoData: '11/04/2024',
      acaoHora: '16:00',
      categoria: 'Stories',
      dia: 12,
    },
    {
      id: '10',
      data: '15/04',
      hora: '10:00am',
      diaSemana: 'Seg',
      redeSocial: 'facebook',
      status: 'em_aprovacao',
      imagem: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      legenda: 'Foto especial.',
      tipo: 'Post',
      tags: ['Promocional'],
      categoria: 'Foto',
      dia: 15,
    },
  ];

  const tabs = [
    { id: 'inicio', label: 'Início', icon: FileText },
    { id: 'conteudo', label: 'Conteúdo', icon: FileText, badge: 10 },
    { id: 'demandas', label: 'Demandas extras', icon: PlusCircle, badge: 2 },
    { id: 'calendario', label: 'Calendário de conteúdo', icon: Calendar },
  ];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <div className="min-h-screen bg-[#F7F8FB]">
      {/* Topbar */}
      <header className="bg-white border-b border-gray-200 h-[68px] px-4 sm:px-8 lg:px-20 py-4 flex items-center justify-between gap-2">
        {/* Voltar */}
        <button className="flex items-center gap-1 sm:gap-2 text-indigo-600 hover:text-indigo-700 font-medium text-sm sm:text-base">
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Voltar</span>
        </button>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Add Button */}
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
            <PlusCircle className="w-5 h-5 text-gray-600" />
          </button>

          {/* Notifications */}
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors relative">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Avatar */}
          <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-amber-700 font-semibold text-sm">
            M
          </div>
        </div>
      </header>

      {/* Main Content - Max Width 1440px */}
      <div className="max-w-[1440px] mx-auto">
        {/* Banner */}
        <div className="relative h-48 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-50">
          {cliente.banner ? (
            <img src={cliente.banner} alt="Banner" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full" style={{ 
              backgroundImage: "url('/src/assets/banner-cliente.png')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }} />
          )}
        </div>

        {/* Client Info */}
        <div className="px-4 sm:px-8 lg:px-20 pt-6 pb-6 -mt-16 relative z-10">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
            {/* Left: Photo, Name, Social */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 w-full sm:w-auto">
              {/* Client Photo - 150px com margem negativa */}
              {cliente.foto ? (
                <img 
                  src={cliente.foto} 
                  alt={cliente.nome} 
                  className="w-24 h-24 sm:w-32 sm:h-32 lg:w-[150px] lg:h-[150px] rounded-full border-4 border-white shadow-lg relative z-20 object-cover flex-shrink-0" 
                />
              ) : (
                <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-[150px] lg:h-[150px] bg-indigo-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white text-3xl sm:text-4xl lg:text-5xl font-bold relative z-20 flex-shrink-0">
                  {getInitials(cliente.nome)}
                </div>
              )}

              {/* Name and Social */}
              <div className="pt-0 sm:pt-12 lg:pt-16 text-center sm:text-left w-full sm:w-auto">
                <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-4">
                  <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{cliente.nome}</h1>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <a href={cliente.redes.facebook} className="text-gray-400 hover:text-indigo-600 transition-colors">
                      <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                    <a href={cliente.redes.instagram} className="text-gray-400 hover:text-indigo-600 transition-colors">
                      <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                    <a href={cliente.redes.youtube} className="text-gray-400 hover:text-indigo-600 transition-colors">
                      <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                  </div>
                </div>
                
                {/* Action Buttons - Mobile Only */}
                <div className="flex lg:hidden items-center gap-2 mt-4 justify-center">
                  <button className="flex items-center gap-2 px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors text-sm font-medium">
                    Planejamento
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors text-sm font-medium">
                    Google Drive
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Cycle Selector - Desktop */}
            <div className="hidden lg:block relative pt-12 lg:pt-16">
              <button className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-sm text-gray-700">{selectedCycle}</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Cycle Selector - Mobile (Below everything) */}
          <div className="lg:hidden flex justify-center mt-4">
            <button className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors bg-white">
              <span className="text-sm text-gray-700">{selectedCycle}</span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Tabs Navigation - Desktop Only */}
        <div className="hidden lg:block px-4 sm:px-8 lg:px-20 border-b-2 border-[#E7E9F0]">
          <div className="flex items-center justify-between gap-4">
            {/* Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      flex items-center gap-2 px-4 py-4 border-b-2 -mb-[2px] transition-colors relative whitespace-nowrap flex-shrink-0
                      ${isActive 
                        ? 'border-indigo-600 text-indigo-600' 
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{tab.label}</span>
                    {tab.badge && (
                      <span className="ml-1 px-2 py-0.5 bg-[#FF6A55] text-white text-xs font-semibold rounded-full">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 py-2 flex-shrink-0">
              <button className="flex items-center gap-3 px-3 py-1.5 h-9 border-2 border-gray-200 rounded-xl hover:border-indigo-600 hover:bg-indigo-50 transition-colors">
                <LinkIcon className="w-6 h-6 flex-shrink-0" />
                <span className="text-indigo-600 font-semibold text-[15px] tracking-[-0.01em] whitespace-nowrap">
                  Planejamento
                </span>
              </button>
              <button className="flex items-center gap-3 px-3 py-1.5 h-9 border-2 border-gray-200 rounded-xl hover:border-indigo-600 hover:bg-indigo-50 transition-colors">
                <LinkIcon className="w-6 h-6 flex-shrink-0" />
                <span className="text-indigo-600 font-semibold text-[15px] tracking-[-0.01em] whitespace-nowrap">
                  Google Drive
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="px-4 sm:px-8 lg:px-20 py-6 sm:py-8 pb-24 lg:pb-8">
          {activeTab === 'inicio' && (
            <div className="space-y-6 md:space-y-8">
              {/* Sobre o cliente & Entregas - Desktop */}
              <div className="hidden lg:grid grid-cols-2 gap-6">
                {/* Sobre o cliente */}
                <div className="rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-4 h-4 text-indigo-600" />
                    </div>
                    <h2 className="text-lg font-bold text-gray-900">Sobre o cliente:</h2>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>

                {/* Entregas do contrato */}
                <div className="rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-4 h-4 text-indigo-600" />
                    </div>
                    <h2 className="text-lg font-bold text-gray-900">Entregas do contrato:</h2>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="text-indigo-600">→</span>
                      <span>30 stories por mês</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="text-indigo-600">→</span>
                      <span>30 posts por mês</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="text-indigo-600">→</span>
                      <span>Conteúdo estratégico</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sobre o cliente & Entregas - Mobile (Accordions) */}
              <div className="lg:hidden space-y-3">
                {/* Sobre o cliente - Accordion */}
                <details className="group">
                  <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-indigo-600" />
                      </div>
                      <h2 className="text-base font-bold text-gray-900">Sobre o cliente</h2>
                    </div>
                    <ChevronDown className="w-5 h-5 text-indigo-600 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-4 pb-4">
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                  </div>
                </details>

                {/* Entregas do contrato - Accordion */}
                <details className="group">
                  <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-indigo-600" />
                      </div>
                      <h2 className="text-base font-bold text-gray-900">Entregas do Contrato</h2>
                    </div>
                    <ChevronDown className="w-5 h-5 text-indigo-600 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-4 pb-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="text-indigo-600">→</span>
                        <span>30 stories por mês</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="text-indigo-600">→</span>
                        <span>30 posts por mês</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="text-indigo-600">→</span>
                        <span>Conteúdo estratégico</span>
                      </div>
                    </div>
                  </div>
                </details>
              </div>

              {/* Progress Circle - Mobile First, Desktop Last */}
              <div className="flex items-center justify-center lg:hidden">
                <div className="relative w-64 h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Aprovado', value: 75 },
                          { name: 'Restante', value: 25 }
                        ]}
                        cx="50%"
                        cy="50%"
                        startAngle={90}
                        endAngle={-270}
                        innerRadius="85%"
                        outerRadius="95%"
                        dataKey="value"
                        stroke="none"
                      >
                        <Cell fill="#22c55e" />
                        <Cell fill="#e5e7eb" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-5xl font-bold text-green-600">75%</div>
                    <div className="text-xs text-gray-600 text-center mt-2 px-4 leading-tight">
                      de conteúdo aprovado<br />do ciclo atual
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Cards - Mobile: 2 cols, Desktop: 2 cards + circle */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-center">
                {/* Card 1 */}
                <div className="rounded-xl p-4 md:p-6 text-center bg-[#5E5FF60D] border border-[#5E5FF626] h-[120px] md:h-[140px] flex flex-col items-center justify-center">
                  <div className="text-3xl md:text-5xl font-bold text-indigo-600 mb-1 md:mb-2">180</div>
                  <div className="text-xs md:text-sm text-gray-600 leading-tight">
                    Total de conteúdos<br />entregues
                  </div>
                </div>

                {/* Card 2 */}
                <div className="rounded-xl p-4 md:p-6 text-center bg-[#5E5FF60D] border border-[#5E5FF626] h-[120px] md:h-[140px] flex flex-col items-center justify-center">
                  <div className="text-3xl md:text-5xl font-bold text-indigo-600 mb-1 md:mb-2">64</div>
                  <div className="text-xs md:text-sm text-gray-600 leading-tight">
                    Total de demandas<br />extras
                  </div>
                </div>

                {/* Card 3 - Progress Circle - Desktop Only */}
                <div className="hidden lg:flex items-center justify-center">
                  <div className="relative w-80 h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Aprovado', value: 75 },
                            { name: 'Restante', value: 25 }
                          ]}
                          cx="50%"
                          cy="50%"
                          startAngle={90}
                          endAngle={-270}
                          innerRadius="85%"
                          outerRadius="95%"
                          dataKey="value"
                          stroke="none"
                        >
                          <Cell fill="#22c55e" />
                          <Cell fill="#e5e7eb" />
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-6xl font-bold text-green-600">75%</div>
                      <div className="text-sm text-gray-600 text-center mt-2">
                        de conteúdo aprovado<br />do ciclo atual
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ciclos entregues e Objetivos do cliente - Desktop Only */}
              <div className="hidden lg:grid grid-cols-2 gap-6">
                {/* Ciclos entregues */}
                <div 
                  className="rounded-xl p-6"
                  style={{ 
                    backgroundColor: '#A5A1B20D',
                    minWidth: '636px',
                    height: '368px',
                    gap: '40px',
                    borderRadius: '12px',
                    padding: '24px'
                  }}
                >
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z" stroke="#5E5FF6" strokeWidth="1.5"/>
                        <path d="M8 5V8L10 10" stroke="#5E5FF6" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900">Ciclos entregues</h2>
                  </div>

                  <div className="space-y-4">
                    {/* Ciclo 3 */}
                    <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Ciclo 3</div>
                        <div className="text-xs text-gray-500">04 de Abril a 05 de Maio 2024</div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div className="text-center">
                          <div className="text-indigo-600 font-bold">30</div>
                          <div className="text-gray-500 text-xs">conteúdos</div>
                        </div>
                        <div className="text-center">
                          <div className="text-indigo-600 font-bold">2</div>
                          <div className="text-gray-500 text-xs">extras</div>
                        </div>
                        <div className="text-center">
                          <div className="text-green-600 font-bold">99,8%</div>
                          <div className="text-gray-500 text-xs">aprovação geral</div>
                        </div>
                      </div>
                    </div>

                    {/* Ciclo 2 */}
                    <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Ciclo 2</div>
                        <div className="text-xs text-gray-500">04 de Abril a 05 de Maio 2024</div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div className="text-center">
                          <div className="text-indigo-600 font-bold">30</div>
                          <div className="text-gray-500 text-xs">conteúdos</div>
                        </div>
                        <div className="text-center">
                          <div className="text-indigo-600 font-bold">7</div>
                          <div className="text-gray-500 text-xs">extras</div>
                        </div>
                        <div className="text-center">
                          <div className="text-green-600 font-bold">100%</div>
                          <div className="text-gray-500 text-xs">aprovação geral</div>
                        </div>
                      </div>
                    </div>

                    {/* Ciclo 1 */}
                    <div className="flex items-center justify-between pb-4">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Ciclo 1</div>
                        <div className="text-xs text-gray-500">04 de Abril a 05 de Maio 2024</div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div className="text-center">
                          <div className="text-indigo-600 font-bold">30</div>
                          <div className="text-gray-500 text-xs">conteúdos</div>
                        </div>
                        <div className="text-center">
                          <div className="text-indigo-600 font-bold">1</div>
                          <div className="text-gray-500 text-xs">extras</div>
                        </div>
                        <div className="text-center">
                          <div className="text-green-600 font-bold">100%</div>
                          <div className="text-gray-500 text-xs">aprovação geral</div>
                        </div>
                      </div>
                    </div>

                    {/* Carregar mais */}
                    <button className="flex items-center gap-2 text-indigo-600 text-sm font-medium hover:text-indigo-700 transition-colors mt-4">
                      Carregar mais
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 4V12M4 8H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Objetivos do cliente */}
                <div 
                  className="rounded-xl p-6"
                  style={{ 
                    backgroundColor: '#A5A1B20D',
                    minWidth: '636px',
                    height: '368px',
                    gap: '40px',
                    borderRadius: '12px',
                    padding: '24px'
                  }}
                >
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 2L9.5 6H13.5L10.5 8.5L11.5 12.5L8 10L4.5 12.5L5.5 8.5L2.5 6H6.5L8 2Z" stroke="#5E5FF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900">Objetivos do cliente:</h2>
                  </div>

                  <div className="space-y-6">
                    {/* Objetivo 1 */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 2L7 5H10L7.5 7L8.5 10L6 8L3.5 10L4.5 7L2 5H5L6 2Z" fill="#5E5FF6"/>
                          </svg>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">Aumentar 1.000 seguidores</span>
                      </div>
                      <div className="relative">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-500">44%</span>
                          <span className="text-xs text-gray-900 font-medium">1.000</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-600 rounded-full" style={{ width: '44%' }}></div>
                        </div>
                      </div>
                    </div>

                    {/* Objetivo 2 */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 2L7 5H10L7.5 7L8.5 10L6 8L3.5 10L4.5 7L2 5H5L6 2Z" fill="#5E5FF6"/>
                          </svg>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">Aumentar + 5.000 alcance mensal</span>
                      </div>
                      <div className="relative">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-500">10%</span>
                          <span className="text-xs text-gray-900 font-medium">5.000</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-600 rounded-full" style={{ width: '10%' }}></div>
                        </div>
                      </div>
                    </div>

                    {/* Objetivo 3 */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 2L7 5H10L7.5 7L8.5 10L6 8L3.5 10L4.5 7L2 5H5L6 2Z" fill="#5E5FF6"/>
                          </svg>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">Aumentar 300 likes no mês</span>
                      </div>
                      <div className="relative">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-500">50%</span>
                          <span className="text-xs text-gray-900 font-medium">300</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-600 rounded-full" style={{ width: '50%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Solicitar demanda extra */}
              <div className="flex justify-center px-4">
                <button 
                  className="w-full md:w-auto flex items-center justify-center gap-2 text-indigo-600 rounded-xl border-2 border-indigo-600 hover:bg-indigo-50 transition-colors py-4 md:py-6 px-8 md:px-12"
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 600,
                    fontSize: '15px',
                    lineHeight: '24px',
                    letterSpacing: '-0.01em'
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-7 md:h-7">
                    <path fillRule="evenodd" clipRule="evenodd" d="M7.00065 2.33301H21.0007C23.578 2.33301 25.6673 4.42235 25.6673 6.99967V20.9997C25.6673 23.577 23.578 25.6663 21.0007 25.6663H7.00065C4.42332 25.6663 2.33398 23.577 2.33398 20.9997V6.99967C2.33398 4.42235 4.42332 2.33301 7.00065 2.33301ZM14.0007 8.45801C14.4839 8.45801 14.8757 8.84976 14.8757 9.33301V13.1247H18.6673C19.1506 13.1247 19.5423 13.5164 19.5423 13.9997C19.5423 14.4829 19.1506 14.8747 18.6673 14.8747H14.8757V18.6663C14.8757 19.1496 14.4839 19.5413 14.0007 19.5413C13.5174 19.5413 13.1257 19.1496 13.1257 18.6663V14.8747H9.33398C8.85073 14.8747 8.45898 14.4829 8.45898 13.9997C8.45898 13.5164 8.85073 13.1247 9.33398 13.1247H13.1257V9.33301C13.1257 8.84976 13.5174 8.45801 14.0007 8.45801Z" fill="#5E5FF6"/>
                  </svg>
                  <span className="text-sm md:text-base">Solicitar demanda extra</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'conteudo' && (
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 max-w-full overflow-hidden lg:justify-between">
              {/* Coluna Esquerda - Status da Publicação */}
              <div className="flex-1 lg:max-w-3xl w-full min-w-0">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 bg-indigo-600 rounded-full"></div>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900">Status da publicação:</h2>
                </div>

                {/* Tabs de Status */}
                <div className="flex items-center gap-1 mb-6 overflow-x-auto">
                  {Object.entries(statusConfig).map(([key, config], index) => (
                    <>
                      <button
                        key={key}
                        onClick={() => setActiveStatus(key as PostStatus)}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap flex-shrink-0"
                        style={
                          activeStatus === key 
                            ? { 
                                color: config.color,
                                backgroundColor: config.bgSelected,
                                fontFamily: 'Inter',
                                fontWeight: 600,
                                fontSize: '14px',
                                lineHeight: '24px',
                                letterSpacing: '-0.01em',
                                verticalAlign: 'middle'
                              }
                            : { 
                                color: config.color,
                                fontFamily: 'Inter',
                                fontWeight: 600,
                                fontSize: '14px',
                                lineHeight: '24px',
                                letterSpacing: '-0.01em',
                                verticalAlign: 'middle'
                              }
                        }
                      >
                        <span>{config.label}</span>
                        <span 
                          className="bg-[#FF6A55] text-white rounded-full flex items-center justify-center flex-shrink-0"
                          style={{
                            width: '24px',
                            height: '24px',
                            fontFamily: 'Inter',
                            fontWeight: 700,
                            fontSize: '12px',
                            lineHeight: '16px',
                            letterSpacing: '-0.01em'
                          }}
                        >
                          {config.count}
                        </span>
                      </button>
                      {index < Object.entries(statusConfig).length - 1 && (
                        <div className="h-6 w-[2px] bg-[#E7E9F0] flex-shrink-0"></div>
                      )}
                    </>
                  ))}
                </div>

                {/* Lista de Posts */}
                <div className="space-y-6">
                  {posts.filter(p => activeStatus === 'todos' || p.status === activeStatus).map((post, index) => (
                    <div 
                      key={post.id}
                      className="bg-[#A5A1B20D] border-2 border-[#D5D9E780] rounded-xl p-4 md:p-5"
                    >
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm text-gray-700 font-medium whitespace-nowrap">
                            {post.data} • {post.diaSemana} - {post.hora}
                          </span>
                          {post.redeSocial === 'facebook' && <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" />}
                          {post.redeSocial === 'instagram' && <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600 flex-shrink-0" />}
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3">
                          <span 
                            className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-semibold text-white whitespace-nowrap"
                            style={{ 
                              backgroundColor: statusConfig[post.status].color
                            }}
                          >
                            {statusConfig[post.status].label}
                          </span>
                          <button 
                            onClick={() => handlePostDetailClick(index)}
                            className="flex items-center gap-1 text-indigo-600 text-xs sm:text-sm font-medium whitespace-nowrap hover:text-indigo-700 transition-colors"
                          >
                            Ver detalhes →
                          </button>
                        </div>
                      </div>

                      <div className="border-t-2 border-[#D5D9E780] my-4"></div>

                      {/* Conteúdo */}
                      <div className="flex flex-col md:flex-row gap-5">
                        <div 
                          className="relative flex-shrink-0 cursor-pointer group"
                          onClick={() => handleImageClick([post.imagem])}
                        >
                          <img 
                            src={post.imagem} 
                            alt="Post" 
                            className="w-full md:w-[238px] h-[238px] object-cover rounded-lg transition-transform group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-lg" />
                          <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs">
                            {post.tipo}
                          </div>
                        </div>

                        <div className="flex-1 flex flex-col min-w-0">
                          <div className="mb-4">
                            <h3 className="font-bold text-gray-900 mb-2">📄 Legenda da publicação:</h3>
                            <p className="text-sm text-gray-600 line-clamp-4">{post.legenda}</p>
                            <button className="text-indigo-600 text-sm font-medium mt-1">Ver mais</button>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.map((tag, i) => (
                              <span key={i} className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs whitespace-nowrap">
                                🏷️ {tag}
                              </span>
                            ))}
                          </div>

                          {/* Botões de ação - apenas para posts em aprovação */}
                          {post.status === 'em_aprovacao' && (
                            <div className="flex flex-wrap items-center gap-2 mt-auto">
                              <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-red-600 hover:bg-red-50 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap">
                                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                <span>Reprovar</span>
                              </button>
                              <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-yellow-600 hover:bg-yellow-50 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap">
                                <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                <span>Solicitar ajustes</span>
                              </button>
                              <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap sm:ml-auto">
                                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                <span>Aprovar</span>
                              </button>
                            </div>
                          )}

                          {/* Footer com informações de status */}
                          {post.status === 'reprovados' && post.acaoData && (
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200">
                              <span className="text-sm text-gray-600">
                                Reprovação realizada em {post.acaoData} às {post.acaoHora}
                              </span>
                              <button className="flex items-center gap-1.5 text-red-600 hover:text-red-700 text-sm font-medium whitespace-nowrap">
                                <X className="w-4 h-4" />
                                Cancelar reprovação
                              </button>
                            </div>
                          )}

                          {post.status === 'em_ajuste' && post.acaoData && (
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200">
                              <span className="text-sm text-gray-600">
                                Ajuste solicitado em {post.acaoData} às {post.acaoHora}
                              </span>
                              <button className="flex items-center gap-1.5 text-yellow-600 hover:text-yellow-700 text-sm font-medium whitespace-nowrap">
                                <X className="w-4 h-4" />
                                Cancelar solicitação
                              </button>
                            </div>
                          )}

                          {post.status === 'aprovado' && post.acaoData && (
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200">
                              <span className="text-sm text-gray-600">
                                Aprovação realizada em {post.acaoData} às {post.acaoHora}
                              </span>
                              <button className="flex items-center gap-1.5 text-green-600 hover:text-green-700 text-sm font-medium whitespace-nowrap">
                                <X className="w-4 h-4" />
                                Cancelar aprovação
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coluna Direita - Feed do Instagram */}
              <div className="lg:sticky lg:top-8 lg:self-start flex-shrink-0 w-full lg:w-[390px] max-w-[390px] mx-auto lg:mx-0">
                <div className="flex items-center gap-2 mb-4 sm:mb-6">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Instagram className="w-3 h-3 sm:w-4 sm:h-4 text-indigo-600" />
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-gray-900">Visualização do Feed</h2>
                </div>

                <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden w-full">
                  <div className="bg-white border-b px-4 py-6 flex items-center justify-between">
                    <span 
                      style={{
                        fontFamily: 'Inter',
                        fontWeight: 700,
                        fontSize: '21px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        verticalAlign: 'middle'
                      }}
                    >
                      🔒 dondigital
                    </span>
                    <div className="flex gap-2 text-xs">📶 🔋</div>
                  </div>

                  <div className="pt-[34px]">
                    <div className="grid grid-cols-3 gap-1 p-1">
                    {posts.filter(p => p.status === 'aprovado').map((post, i) => (
                      <div key={i} className="relative aspect-square">
                        <img src={post.imagem} alt="" className="w-full h-full object-cover" />
                        <div className="absolute top-2 right-2 w-5 h-5 bg-white/90 rounded flex items-center justify-center text-xs">
                          📹
                        </div>
                      </div>
                    ))}
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div key={`m-${i}`} className="relative aspect-square bg-gray-200">
                        <img 
                          src={`https://images.unsplash.com/photo-${1506905925346 + i}?w=200`}
                          alt=""
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200';
                          }}
                        />
                      </div>
                    ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'demandas' && (
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 max-w-full overflow-hidden lg:justify-between">
              {/* Coluna Esquerda - Status da Publicação */}
              <div className="flex-1 lg:max-w-3xl w-full min-w-0">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 bg-indigo-600 rounded-full"></div>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900">Status da publicação:</h2>
                </div>

                {/* Tabs de Status */}
                <div className="flex items-center gap-1 mb-6 overflow-x-auto scrollbar-hide">
                  {Object.entries(statusConfig).map(([key, config], index) => (
                    <>
                      <button
                        key={key}
                        onClick={() => setActiveStatus(key as PostStatus)}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap flex-shrink-0"
                        style={{
                          color: config.color,
                          backgroundColor: activeStatus === key ? config.bgSelected : 'transparent',
                          fontFamily: 'Inter',
                          fontWeight: 600,
                          fontSize: '14px',
                          lineHeight: '24px',
                          letterSpacing: '-0.01em',
                          verticalAlign: 'middle'
                        }}
                      >
                        <span>{config.label}</span>
                        <span 
                          className="bg-[#FF6A55] text-white rounded-full flex items-center justify-center flex-shrink-0"
                          style={{
                            width: '24px',
                            height: '24px',
                            fontFamily: 'Inter',
                            fontWeight: 700,
                            fontSize: '12px',
                            lineHeight: '16px',
                            letterSpacing: '-0.01em'
                          }}
                        >
                          {config.count}
                        </span>
                      </button>
                      {index < Object.entries(statusConfig).length - 1 && (
                        <div className="h-6 w-[2px] bg-[#E7E9F0] flex-shrink-0"></div>
                      )}
                    </>
                  ))}
                </div>

                {/* Lista de Posts - Demandas Extras */}
                <div className="space-y-6">
                  {posts.filter(p => activeStatus === 'todos' || p.status === activeStatus).map((post, index) => (
                    <div 
                      key={post.id}
                      className="bg-[#A5A1B20D] border-2 border-[#D5D9E780] rounded-xl p-4 md:p-5"
                    >
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm text-gray-700 font-medium whitespace-nowrap">
                            {post.data} • {post.diaSemana} - {post.hora}
                          </span>
                          {post.redeSocial === 'facebook' && <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" />}
                          {post.redeSocial === 'instagram' && <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600 flex-shrink-0" />}
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3">
                          <span 
                            className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-semibold text-white whitespace-nowrap"
                            style={{ 
                              backgroundColor: statusConfig[post.status].color
                            }}
                          >
                            {statusConfig[post.status].label}
                          </span>
                          <button 
                            onClick={() => handlePostDetailClick(index)}
                            className="flex items-center gap-1 text-indigo-600 text-xs sm:text-sm font-medium whitespace-nowrap hover:text-indigo-700 transition-colors"
                          >
                            Ver detalhes →
                          </button>
                        </div>
                      </div>

                      <div className="border-t-2 border-[#D5D9E780] my-4"></div>

                      {/* Conteúdo */}
                      <div className="flex flex-col md:flex-row gap-5">
                        <div 
                          className="relative flex-shrink-0 cursor-pointer group"
                          onClick={() => handleImageClick([post.imagem])}
                        >
                          <img 
                            src={post.imagem} 
                            alt="Post" 
                            className="w-full md:w-[238px] h-[238px] object-cover rounded-lg transition-transform group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-lg" />
                          <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs">
                            {post.tipo}
                          </div>
                        </div>

                        <div className="flex-1 flex flex-col min-w-0">
                          <div className="mb-4">
                            <h3 className="font-bold text-gray-900 mb-2">📄 Legenda da publicação:</h3>
                            <p className="text-sm text-gray-600 line-clamp-4">{post.legenda}</p>
                            <button className="text-indigo-600 text-sm font-medium mt-1">Ver mais</button>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.map((tag, i) => (
                              <span key={i} className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs whitespace-nowrap">
                                🏷️ {tag}
                              </span>
                            ))}
                          </div>

                          {/* Botões de ação - apenas para posts em aprovação */}
                          {post.status === 'em_aprovacao' && (
                            <div className="flex flex-wrap items-center gap-2 mt-auto">
                              <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-red-600 hover:bg-red-50 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap">
                                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                <span>Reprovar</span>
                              </button>
                              <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-yellow-600 hover:bg-yellow-50 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap">
                                <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                <span>Solicitar ajustes</span>
                              </button>
                              <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap sm:ml-auto">
                                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                <span>Aprovar</span>
                              </button>
                            </div>
                          )}

                          {/* Footer com informações de status */}
                          {post.status === 'reprovados' && post.acaoData && (
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200">
                              <span className="text-sm text-gray-600">
                                Reprovação realizada em {post.acaoData} às {post.acaoHora}
                              </span>
                              <button className="flex items-center gap-1.5 text-red-600 hover:text-red-700 text-sm font-medium whitespace-nowrap">
                                <X className="w-4 h-4" />
                                Cancelar reprovação
                              </button>
                            </div>
                          )}

                          {post.status === 'em_ajuste' && post.acaoData && (
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200">
                              <span className="text-sm text-gray-600">
                                Ajuste solicitado em {post.acaoData} às {post.acaoHora}
                              </span>
                              <button className="flex items-center gap-1.5 text-yellow-600 hover:text-yellow-700 text-sm font-medium whitespace-nowrap">
                                <X className="w-4 h-4" />
                                Cancelar solicitação
                              </button>
                            </div>
                          )}

                          {post.status === 'aprovado' && post.acaoData && (
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200">
                              <span className="text-sm text-gray-600">
                                Aprovação realizada em {post.acaoData} às {post.acaoHora}
                              </span>
                              <button className="flex items-center gap-1.5 text-green-600 hover:text-green-700 text-sm font-medium whitespace-nowrap">
                                <X className="w-4 h-4" />
                                Cancelar aprovação
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coluna Direita - Botão Solicitar Demanda Extra */}
              <div className="lg:sticky lg:top-8 lg:self-start flex-shrink-0 w-full lg:w-[390px] max-w-[390px] mx-auto lg:mx-0 flex items-start justify-center">
                <button 
                  className="flex items-center justify-center gap-2 border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 transition-colors rounded-xl"
                  style={{
                    height: '76px',
                    paddingTop: '24px',
                    paddingRight: '48px',
                    paddingBottom: '24px',
                    paddingLeft: '48px',
                    fontFamily: 'Inter',
                    fontWeight: 600,
                    fontSize: '15px',
                    lineHeight: '24px',
                    letterSpacing: '-0.01em'
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M7.00065 2.33301H21.0007C23.578 2.33301 25.6673 4.42235 25.6673 6.99967V20.9997C25.6673 23.577 23.578 25.6663 21.0007 25.6663H7.00065C4.42332 25.6663 2.33398 23.577 2.33398 20.9997V6.99967C2.33398 4.42235 4.42332 2.33301 7.00065 2.33301ZM14.0007 8.45801C14.4839 8.45801 14.8757 8.84976 14.8757 9.33301V13.1247H18.6673C19.1506 13.1247 19.5423 13.5164 19.5423 13.9997C19.5423 14.4829 19.1506 14.8747 18.6673 14.8747H14.8757V18.6663C14.8757 19.1496 14.4839 19.5413 14.0007 19.5413C13.5174 19.5413 13.1257 19.1496 13.1257 18.6663V14.8747H9.33398C8.85073 14.8747 8.45898 14.4829 8.45898 13.9997C8.45898 13.5164 8.85073 13.1247 9.33398 13.1247H13.1257V9.33301C13.1257 8.84976 13.5174 8.45801 14.0007 8.45801Z" fill="#5E5FF6"/>
                  </svg>
                  Solicitar demanda extra
                </button>
              </div>
            </div>
          )}

          {activeTab === 'calendario' && (
            <div className="space-y-6">
              {/* Categorias da publicação - Desktop Only */}
              <div className="hidden lg:flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12.5751 3.50011C11.4036 3.41786 10.2476 3.85219 9.41071 4.68911L2.84535 11.2545C1.26201 12.8378 1.24479 15.3877 2.80688 16.9498L7.04952 21.1924C8.61162 22.7545 11.1615 22.7373 12.7448 21.154L19.3102 14.5886C20.1471 13.7517 20.5814 12.5958 20.4992 11.4242L20.2209 7.45987C20.0819 5.48041 18.5189 3.91741 16.5394 3.77844L12.5751 3.50011ZM13.4134 10.5859C14.1945 11.367 15.4608 11.367 16.2418 10.5859C17.0229 9.80485 17.0229 8.53852 16.2418 7.75748C15.4608 6.97643 14.1945 6.97643 13.4134 7.75748C12.6324 8.53852 12.6324 9.80485 13.4134 10.5859Z" fill="#5E5FF6"/>
                  </svg>
                </div>
                <h2 className="text-lg font-bold text-gray-900">Categorias da publicação:</h2>
              </div>

              {/* Tags de Categorias - Desktop Only */}
              <div className="hidden lg:flex flex-wrap items-center gap-4 mb-8">
                {Object.entries(categoriaConfig).map(([key, config]) => (
                  <div key={key} className="flex items-center gap-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12.5751 3.50011C11.4036 3.41786 10.2476 3.85219 9.41071 4.68911L2.84535 11.2545C1.26201 12.8378 1.24479 15.3877 2.80688 16.9498L7.04952 21.1924C8.61162 22.7545 11.1615 22.7373 12.7448 21.154L19.3102 14.5886C20.1471 13.7517 20.5814 12.5958 20.4992 11.4242L20.2209 7.45987C20.0819 5.48041 18.5189 3.91741 16.5394 3.77844L12.5751 3.50011ZM13.4134 10.5859C14.1945 11.367 15.4608 11.367 16.2418 10.5859C17.0229 9.80485 17.0229 8.53852 16.2418 7.75748C15.4608 6.97643 14.1945 6.97643 13.4134 7.75748C12.6324 8.53852 12.6324 9.80485 13.4134 10.5859Z" fill={config.color}/>
                    </svg>
                    <span className="text-sm font-medium text-gray-700">{config.label}</span>
                  </div>
                ))}
              </div>

              {/* Mobile Calendar View */}
              <div className="lg:hidden space-y-4">
                {/* Categorias - Mobile */}
                <div className="flex items-center gap-2 px-4">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12.5751 3.50011C11.4036 3.41786 10.2476 3.85219 9.41071 4.68911L2.84535 11.2545C1.26201 12.8378 1.24479 15.3877 2.80688 16.9498L7.04952 21.1924C8.61162 22.7545 11.1615 22.7373 12.7448 21.154L19.3102 14.5886C20.1471 13.7517 20.5814 12.5958 20.4992 11.4242L20.2209 7.45987C20.0819 5.48041 18.5189 3.91741 16.5394 3.77844L12.5751 3.50011ZM13.4134 10.5859C14.1945 11.367 15.4608 11.367 16.2418 10.5859C17.0229 9.80485 17.0229 8.53852 16.2418 7.75748C15.4608 6.97643 14.1945 6.97643 13.4134 7.75748C12.6324 8.53852 12.6324 9.80485 13.4134 10.5859Z" fill="#5E5FF6"/>
                    </svg>
                  </div>
                  <h2 className="text-base font-bold text-gray-900">Categorias da publicação:</h2>
                </div>

                {/* Tags de Categorias - Mobile */}
                <div className="flex flex-wrap items-center gap-3 px-4">
                  {Object.entries(categoriaConfig).map(([key, config]) => (
                    <div key={key} className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: config.color }}></div>
                      <span className="text-xs font-medium text-gray-700">{config.label}</span>
                    </div>
                  ))}
                </div>

                {/* Month Navigation */}
                <div className="flex items-center justify-between px-4 py-4">
                  <button 
                    onClick={goToPreviousMonth}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronDown className="w-5 h-5 text-gray-600 rotate-90" />
                  </button>
                  <button 
                    onClick={goToToday}
                    className="text-center hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors"
                  >
                    <h2 className="text-lg font-semibold text-gray-900">{monthNameCapitalized}</h2>
                    <p className="text-sm text-gray-500">{yearNumber}</p>
                  </button>
                  <button 
                    onClick={goToNextMonth}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronDown className="w-5 h-5 text-gray-600 -rotate-90" />
                  </button>
                </div>

                {/* Calendar Grid - Mobile */}
                <div className="bg-white rounded-xl overflow-hidden">
                  {/* Days Header */}
                  <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
                    {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'].map((dia) => (
                      <div key={dia} className="p-2 text-center text-xs font-medium text-gray-500">
                        {dia}
                      </div>
                    ))}
                  </div>

                  {/* Days Grid */}
                  <div className="grid grid-cols-7">
                    {calendarDays.map((dayInfo, index) => {
                      const dayPosts = posts.filter(p => p.dia === dayInfo.day && dayInfo.isCurrentMonth);
                      const hasContent = dayPosts.length > 0;
                      const isSelected = selectedDay === dayInfo.day;
                      
                      return (
                        <button
                          key={`day-${index}`}
                          onClick={() => {
                            if (dayInfo.isCurrentMonth && hasContent) {
                              setSelectedDay(dayInfo.day);
                              setDayModalOpen(true);
                            }
                          }}
                          className={`
                            relative p-2 min-h-[60px] border-r border-b border-gray-100 flex flex-col items-center justify-start
                            ${!dayInfo.isCurrentMonth ? 'bg-gray-50' : 'bg-white'}
                            ${hasContent && dayInfo.isCurrentMonth ? 'cursor-pointer hover:bg-indigo-50' : ''}
                            ${isSelected ? 'bg-indigo-100' : ''}
                          `}
                          disabled={!dayInfo.isCurrentMonth}
                        >
                          <span className={`
                            text-sm font-medium mb-1
                            ${!dayInfo.isCurrentMonth ? 'text-gray-300' : isSelected ? 'text-indigo-600 font-bold' : 'text-gray-900'}
                            ${hasContent && dayInfo.isCurrentMonth ? 'bg-indigo-600 text-white w-7 h-7 rounded-full flex items-center justify-center' : ''}
                          `}>
                            {dayInfo.day}
                          </span>
                          {hasContent && dayInfo.isCurrentMonth && (
                            <div className="flex gap-0.5 flex-wrap justify-center">
                              {dayPosts.slice(0, 3).map((post, i) => (
                                <div
                                  key={i}
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{ backgroundColor: categoriaConfig[post.categoria].color }}
                                />
                              ))}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Calendário - Desktop Only */}
              <div className="hidden lg:block bg-white rounded-xl border border-gray-200 overflow-hidden">
                {/* Month Navigation - Desktop */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
                  <button 
                    onClick={goToPreviousMonth}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    <ChevronDown className="w-5 h-5 text-gray-600 rotate-90" />
                  </button>
                  <button 
                    onClick={goToToday}
                    className="text-center hover:bg-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <h2 className="text-lg font-bold text-gray-900">{monthNameCapitalized} {yearNumber}</h2>
                  </button>
                  <button 
                    onClick={goToNextMonth}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    <ChevronDown className="w-5 h-5 text-gray-600 -rotate-90" />
                  </button>
                </div>

                {/* Header do Calendário */}
                <div className="grid grid-cols-7 border-b border-gray-200">
                  {['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'].map((dia) => (
                    <div key={dia} className="p-4 text-center text-sm font-semibold text-gray-600 border-r border-gray-200 last:border-r-0">
                      {dia}
                    </div>
                  ))}
                </div>

                {/* Grid de Dias */}
                <div className="grid grid-cols-7">
                  {calendarDays.map((dayInfo, index) => {
                    const isLastRow = index >= 28;
                    const isLastCol = (index + 1) % 7 === 0;
                    
                    return (
                      <div 
                        key={`day-${index}`} 
                        className={`border-r p-2 min-h-[120px] ${!isLastRow ? 'border-b' : ''} ${isLastCol ? 'border-r-0' : ''} ${!dayInfo.isCurrentMonth ? 'bg-gray-50' : ''} border-gray-200`}
                      >
                        <div className={`text-sm font-semibold mb-2 ${!dayInfo.isCurrentMonth ? 'text-gray-400' : 'text-gray-900'}`}>
                          {dayInfo.day}
                        </div>
                        {dayInfo.isCurrentMonth && (
                          <div className="space-y-2">
                            {posts.filter(p => p.dia === dayInfo.day).map((post) => (
                              <div
                                key={post.id}
                                className="rounded-lg p-2 flex items-start gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                                style={{ backgroundColor: categoriaConfig[post.categoria].color + '33' }}
                                onClick={() => handlePostDetailClick(posts.indexOf(post))}
                              >
                                <img 
                                  src={post.imagem} 
                                  alt="" 
                                  className="w-10 h-10 rounded object-cover flex-shrink-0"
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="text-xs font-semibold text-gray-900">{post.hora}</div>
                                  <div className="text-xs text-gray-700 truncate">{post.categoria}</div>
                                </div>
                                {post.redeSocial === 'instagram' && (
                                  <Instagram className="w-4 h-4 text-pink-600 flex-shrink-0" />
                                )}
                                {post.redeSocial === 'facebook' && (
                                  <Facebook className="w-4 h-4 text-blue-600 flex-shrink-0" />
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      <ImageModal
        images={selectedImages}
        initialIndex={selectedImageIndex}
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
      />

      {/* Post Detail Modal */}
      <PostDetailModal
        posts={posts.filter(p => activeStatus === 'todos' || p.status === activeStatus)}
        initialIndex={selectedPostIndex}
        isOpen={postDetailModalOpen}
        onClose={() => setPostDetailModalOpen(false)}
      />

      {/* Day Posts Modal - Mobile Only */}
      {dayModalOpen && selectedDay && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-[60] flex items-end" onClick={() => setDayModalOpen(false)}>
          <div 
            className="bg-white rounded-t-[32px] w-full h-[50vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white rounded-t-[32px] px-6 pt-3 pb-4">
              {/* Handle bar */}
              <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-normal text-gray-500">{monthNameCapitalized}</h3>
                </div>
                <div className="text-5xl font-normal text-gray-900">{selectedDay}</div>
              </div>
              
              {/* Divider */}
              <div className="h-px bg-gray-200 mt-4"></div>
            </div>

            {/* Posts List */}
            <div className="flex-1 overflow-y-auto px-6 pb-6">
              <div className="space-y-3 pt-4">
                {posts
                  .filter(p => p.dia === selectedDay)
                  .map((post) => (
                    <div
                      key={post.id}
                      className="rounded-2xl p-4 flex items-center gap-3 cursor-pointer active:opacity-80 transition-opacity"
                      style={{ 
                        backgroundColor: categoriaConfig[post.categoria].color + '20'
                      }}
                      onClick={() => {
                        setDayModalOpen(false);
                        handlePostDetailClick(posts.indexOf(post));
                      }}
                    >
                      <img 
                        src={post.imagem} 
                        alt="" 
                        className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-base font-semibold text-gray-900 mb-0.5">{post.hora}</div>
                        <div className="text-sm text-gray-700">{post.categoria}</div>
                      </div>
                      <div className="flex-shrink-0">
                        {post.redeSocial === 'instagram' && (
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-full flex items-center justify-center shadow-sm">
                            <Instagram className="w-5 h-5 text-white" />
                          </div>
                        )}
                        {post.redeSocial === 'facebook' && (
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-sm">
                            <Facebook className="w-5 h-5 text-white fill-current" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                {posts.filter(p => p.dia === selectedDay).length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    Nenhum post agendado para este dia
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation - Mobile Only */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 safe-area-bottom">
        <div className="flex items-center justify-around px-2 py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors relative min-w-[60px]
                  ${isActive 
                    ? 'text-indigo-600' 
                    : 'text-gray-500'
                  }
                `}
              >
                <div className="relative">
                  <Icon className="w-6 h-6" />
                  {tab.badge && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF6A55] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-medium leading-tight">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default ClienteDashboard;
