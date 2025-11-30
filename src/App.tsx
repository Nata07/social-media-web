import { useState } from 'react';
import Login from './Login';
import ClienteDashboard from './pages/cliente/ClienteDashboard';

type View = 'login' | 'dashboard';

function App() {
  const [currentView, setCurrentView] = useState<View>('login');

  return (
    <div>
      {/* Botões temporários para alternar entre telas */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <button
          onClick={() => setCurrentView('login')}
          className={`px-4 py-2 rounded-lg shadow-lg transition-colors text-sm font-medium ${
            currentView === 'login' 
              ? 'bg-purple-600 text-white' 
              : 'bg-white text-purple-600 border border-purple-600'
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setCurrentView('dashboard')}
          className={`px-4 py-2 rounded-lg shadow-lg transition-colors text-sm font-medium ${
            currentView === 'dashboard' 
              ? 'bg-purple-600 text-white' 
              : 'bg-white text-purple-600 border border-purple-600'
          }`}
        >
          Dashboard Cliente
        </button>
      </div>

      {currentView === 'login' && <Login />}
      {currentView === 'dashboard' && <ClienteDashboard />}
    </div>
  );
}

export default App;
