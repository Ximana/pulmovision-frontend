import { CheckCircle, AlertTriangle, Activity } from 'lucide-react';

function ResultCard({ result }) {
  const { resultado, probabilidades, modelo } = result;

  const getStatusColor = (label) => {
    if (label === 'normal') return 'text-green-600 bg-green-50 border-green-200';
    if (label === 'tuberculose') return 'text-red-600 bg-red-50 border-red-200';
    return 'text-orange-600 bg-orange-50 border-orange-200';
  };

  const getIcon = (label) => {
    if (label === 'normal') return <CheckCircle size={24} />;
    if (label === 'tuberculose') return <AlertTriangle size={24} />;
    return <Activity size={24} />;
  };

  const formatProbability = (prob) => {
    return (prob * 100).toFixed(1) + '%';
  };

  return (
    <div className="mt-6 space-y-4">
      <div className={`rounded-lg border-2 p-6 ${getStatusColor(resultado.rotulo)}`}>
        <div className="flex items-center gap-3 mb-4">
          {getIcon(resultado.rotulo)}
          <div>
            <h3 className="text-lg font-bold capitalize">
              Resultado: {resultado.rotulo}
            </h3>
            <p className="text-sm opacity-90">
              Confiança: {formatProbability(resultado.confianca)}
            </p>
          </div>
        </div>

        <div className="w-full bg-white bg-opacity-50 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-current rounded-full transition-all duration-500"
            style={{ width: `${resultado.confianca * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h4 className="font-semibold text-gray-800 mb-4">
          Probabilidades por Classe
        </h4>
        <div className="space-y-3">
          {Object.entries(probabilidades)
            .sort(([, a], [, b]) => b - a)
            .map(([label, prob]) => (
              <div key={label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="capitalize font-medium text-gray-700">
                    {label}
                  </span>
                  <span className="text-gray-600">
                    {formatProbability(prob)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                    style={{ width: `${prob * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2 text-sm">
          Informações do Modelo
        </h4>
        <div className="text-xs text-blue-800 space-y-1">
          <p>
            <strong>Nome:</strong> {modelo.nome}
          </p>
          <p>
            <strong>Arquitetura:</strong> {modelo.arquitetura}
          </p>
          <p>
            <strong>Versão:</strong> {modelo.versao}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResultCard;