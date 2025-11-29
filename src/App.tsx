import { useState } from 'react';
import Login from './Login';
import ClienteDashboard from './pages/cliente/ClienteDashboard';

function App() {
  // Temporário: toggle entre Login e Dashboard para visualizar
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <div>
      {/* Botão temporário para alternar entre telas */}
      <button
        onClick={() => setShowDashboard(!showDashboard)}
        className="fixed top-4 right-4 z-50 px-4 py-2 bg-purple-600 text-white rounded-lg shadow-lg hover:bg-purple-700 transition-colors text-sm font-medium"
      >
        {showDashboard ? '← Voltar para Login' : 'Ver Dashboard Cliente →'}
      </button>

      {showDashboard ? <ClienteDashboard /> : <Login />}
    </div>
  );
}

export default App;
