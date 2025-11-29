import SmileIcon from './components/SmileIcon';

const Login = () => {
  return (
    <div className="h-screen bg-gradient-to-br from-[#5B6FD8] to-[#7B8FE8] relative overflow-hidden flex flex-col">
      {/* Background Image - Full Width on Desktop, Hidden on Mobile */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/bg-login.png')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a237e]/70 via-[#283593]/60 to-[#3949ab]/50"></div>
      </div>

      {/* Header - 80px */}
      <header className="relative z-30 h-20 flex items-center justify-between px-4 sm:px-6 lg:px-8 flex-shrink-0">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>
        <div className="flex items-center gap-3 sm:gap-6">
          <a href="#" className="text-white text-xs sm:text-sm font-medium hover:text-white/90 transition-colors">
            Planos
          </a>
          <button className="px-4 sm:px-6 py-2 sm:py-2.5 border-2 border-white text-white rounded-full text-xs sm:text-sm font-medium hover:bg-white hover:text-[#5B6FD8] transition-all duration-200">
            Criar nova conta
          </button>
        </div>
      </header>

      {/* Content Container */}
      <div className="relative z-20 flex-1 flex flex-col lg:flex-row items-center lg:items-end justify-center lg:justify-between px-4 sm:px-6 lg:px-16 overflow-hidden">
        
        {/* Left Side - Text (Desktop Only) */}
        <div className="hidden lg:flex items-end max-w-2xl pb-16 gap-6">
          <div>
            <h1 className="text-white text-3xl font-bold leading-tight">
              Todos os processos da<br />
              sua agência organizados<br />
              <span className="text-[#A5B4FF]">em apenas um clique.</span>
            </h1>
          </div>
          <div className="flex-shrink-0 pb-1">
            <svg className="w-[72px] h-[72px] text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
            </svg>
          </div>
        </div>

        {/* Right Side - Login Card */}
        <div className="w-full max-w-[400px] lg:max-w-[420px] lg:pb-10">
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10">
          {/* Icon */}
          <div className="flex justify-center mb-5">
            <SmileIcon />
          </div>

          {/* Title */}
          <h2 className="text-center text-xl sm:text-2xl font-bold text-gray-900 mb-1.5 leading-tight">
            Entre na sua conta
          </h2>
          <p className="text-center text-xs sm:text-sm text-gray-600 mb-6">
            Não tem uma conta? <a href="#" className="text-[#6B7FE8] hover:text-[#5B6FD8] font-semibold transition-colors">Inscreva-se</a>
          </p>

          {/* Email Input */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
              E-mail
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6B7FE8] focus:border-transparent transition-all text-sm"
              placeholder="leo@dondigital.com.br"
            />
          </div>

          {/* Password Input */}
          <div className="mb-3">
            <label htmlFor="password" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
              Senha
            </label>
            <div className="relative">
              <input
                type="password"
                id="password"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6B7FE8] focus:border-transparent pr-12 transition-all text-sm"
                placeholder="••••••••••••••"
              />
              <button className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-right mb-6">
            <a href="#" className="text-xs sm:text-sm text-[#6B7FE8] hover:text-[#5B6FD8] font-semibold transition-colors">
              Esqueci a minha senha
            </a>
          </div>

          {/* Login Button */}
          <button className="w-full bg-[#1F2937] text-white py-2.5 px-4 rounded-xl hover:bg-[#111827] focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 font-semibold transition-all duration-200 shadow-lg text-sm sm:text-base">
            Fazer login
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
