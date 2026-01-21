import { useState, useEffect } from "react";
import { X, Loader } from "lucide-react";
import { api } from "../servicos/api";

function InfoModal({ onClose }) {
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInfo();
  }, []);

  const fetchInfo = async () => {
    try {
      const data = await api.getModelInfo();
      setInfo(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            Informações do Modelo
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader className="animate-spin text-indigo-600" size={48} />
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
              {error}
            </div>
          )}

          {info && (
            <div className="space-y-4">
              {info.nome && (
                <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                  <h3 className="font-semibold text-indigo-900 mb-2">
                    {info.nome}
                  </h3>
                  {info.descricao && (
                    <p className="text-sm text-indigo-800">{info.descricao}</p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {info.arquitetura && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">Arquitetura</p>
                    <p className="font-semibold text-gray-800">
                      {info.arquitetura}
                    </p>
                  </div>
                )}

                {info.versao && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">Versão</p>
                    <p className="font-semibold text-gray-800">{info.versao}</p>
                  </div>
                )}

                {info.metricas?.acuracia && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">Acurácia</p>
                    <p className="font-semibold text-gray-800">
                      {(info.metricas.acuracia * 100).toFixed(1)}%
                    </p>
                  </div>
                )}

                {info.metricas?.f1_score && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">F1-Score</p>
                    <p className="font-semibold text-gray-800">
                      {(info.metricas.f1_score * 100).toFixed(1)}%
                    </p>
                  </div>
                )}
              </div>

              {info.classes && info.classes.length > 0 && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-3">
                    Classes Detectadas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {info.classes.map((cls, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm capitalize"
                      >
                        {cls}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {info.dataset && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Dataset</h4>
                  <p className="text-sm text-gray-700">{info.dataset}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default InfoModal;
