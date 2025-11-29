import { useState } from 'react';
import { Bell, ChevronDown, ArrowLeft, FileText, Calendar, PlusCircle, Facebook, Instagram, Youtube } from 'lucide-react';
import LinkIcon from '../../components/icons/LinkIcon';

const ClienteDashboard = () => {
  const [activeTab, setActiveTab] = useState('inicio');
  const [selectedCycle, setSelectedCycle] = useState('Ciclo 1 - 04 Abril a 05 de Maio 2024');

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
      <header className="bg-white border-b border-gray-200 h-[68px] px-20 py-4 flex items-center justify-between gap-2">
        {/* Voltar */}
        <button className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium">
          <ArrowLeft className="w-4 h-4" />
          Voltar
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
        <div className="px-20 pt-6 pb-6 -mt-16 relative z-10">
          <div className="flex items-start justify-between">
            {/* Left: Photo, Name, Social */}
            <div className="flex items-start gap-4">
              {/* Client Photo - 150px com margem negativa */}
              {cliente.foto ? (
                <img 
                  src={cliente.foto} 
                  alt={cliente.nome} 
                  className="w-[150px] h-[150px] rounded-full border-4 border-white shadow-lg relative z-20" 
                />
              ) : (
                <div className="w-[150px] h-[150px] bg-indigo-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white text-5xl font-bold relative z-20">
                  {getInitials(cliente.nome)}
                </div>
              )}

              {/* Name and Social */}
              <div className="pt-16">
                <div className="flex items-center gap-4">
                  <h1 className="text-2xl font-bold text-gray-900">{cliente.nome}</h1>
                  <div className="flex items-center gap-3">
                    <a href={cliente.redes.facebook} className="text-gray-400 hover:text-indigo-600 transition-colors">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href={cliente.redes.instagram} className="text-gray-400 hover:text-indigo-600 transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href={cliente.redes.youtube} className="text-gray-400 hover:text-indigo-600 transition-colors">
                      <Youtube className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Cycle Selector */}
            <div className="relative pt-16">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-sm text-gray-700">{selectedCycle}</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="px-20 border-b-2 border-[#E7E9F0]">
          <div className="flex items-center justify-between">
            {/* Tabs */}
            <div className="flex items-center gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      flex items-center gap-2 px-4 py-4 border-b-2 -mb-[2px] transition-colors relative
                      ${isActive 
                        ? 'border-indigo-600 text-indigo-600' 
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{tab.label}</span>
                    {tab.badge && (
                      <span className="ml-1 px-2 py-0.5 bg-red-500 text-white text-xs font-semibold rounded-full">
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
        <div className="px-20 py-8">
          {activeTab === 'inicio' && (
            <div className="space-y-8">
              {/* Sobre o cliente & Entregas */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center">
                {/* Card 1 */}
                <div className="rounded-xl p-6 text-center bg-[#5E5FF60D] border border-[#5E5FF626] h-[140px] flex flex-col items-center justify-center">
                  <div className="text-5xl font-bold text-indigo-600 mb-2">180</div>
                  <div className="text-sm text-gray-600">
                    Total de conteúdos<br />entregues
                  </div>
                </div>

                {/* Card 2 */}
                <div className="rounded-xl p-6 text-center bg-[#5E5FF60D] border border-[#5E5FF626] h-[140px] flex flex-col items-center justify-center">
                  <div className="text-5xl font-bold text-indigo-600 mb-2">64</div>
                  <div className="text-sm text-gray-600">
                    Total de demandas<br />extras
                  </div>
                </div>

                {/* Card 3 - Progress Circle */}
                <div className="flex items-center justify-center">
                  <div className="relative w-80 h-80">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="160"
                        cy="160"
                        r="140"
                        stroke="#e5e7eb"
                        strokeWidth="24"
                        fill="none"
                      />
                      <circle
                        cx="160"
                        cy="160"
                        r="140"
                        stroke="#22c55e"
                        strokeWidth="24"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 140}`}
                        strokeDashoffset={`${2 * Math.PI * 140 * (1 - 0.75)}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-6xl font-bold text-green-600">75%</div>
                      <div className="text-sm text-gray-600 text-center mt-2">
                        de conteúdo aprovado<br />do ciclo atual
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Solicitar demanda extra */}
              <div className="flex justify-center">
                <button className="flex items-center gap-2 px-6 py-3 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-medium">
                  <PlusCircle className="w-5 h-5" />
                  Solicitar demanda extra
                </button>
              </div>
            </div>
          )}

          {activeTab === 'conteudo' && (
            <div className="text-center py-12">
              <p className="text-gray-500">Conteúdo em desenvolvimento...</p>
            </div>
          )}

          {activeTab === 'demandas' && (
            <div className="text-center py-12">
              <p className="text-gray-500">Demandas extras em desenvolvimento...</p>
            </div>
          )}

          {activeTab === 'calendario' && (
            <div className="text-center py-12">
              <p className="text-gray-500">Calendário em desenvolvimento...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClienteDashboard;
