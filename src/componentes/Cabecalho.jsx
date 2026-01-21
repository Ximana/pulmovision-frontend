import { Activity, Info, AlertCircle } from 'lucide-react';

function Header({ isHealthy, onInfoClick, onLimitationsClick }) {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Activity className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                PulmoVision
              </h1>
              <p className="text-sm text-gray-600">Análise de Raio-X Torácico</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isHealthy !== null && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium">
                <div
                  className={`w-2 h-2 rounded-full ${
                    isHealthy ? 'bg-green-500' : 'bg-red-500'
                  }`}
                ></div>
                <span className={isHealthy ? 'text-green-700' : 'text-red-700'}>
                  {isHealthy ? 'API Online' : 'API Offline'}
                </span>
              </div>
            )}

            <button
              onClick={onInfoClick}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title="Informações do Modelo"
            >
              <Info size={20} className="text-gray-600" />
            </button>

            <button
              onClick={onLimitationsClick}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title="Limitações"
            >
              <AlertCircle size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;