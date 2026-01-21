import { useState, useEffect } from "react";
import { X, Loader2, AlertTriangle } from "lucide-react";
import { api } from "../servicos/api";

function LimitationsModal({ onClose }) {
  const [limitations, setLimitations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLimitations();
  }, []);

  const fetchLimitations = async () => {
    try {
      const data = await api.getLimitations();

      // 🔥 NORMALIZAÇÃO DOS DADOS (ESSENCIAL)
      const normalized = {
        aviso: data.aviso || "",
        limitacoes: Array.isArray(data.limitacoes) ? data.limitacoes : [],
      };

      setLimitations(normalized);
    } catch (err) {
      setError(err?.message || "Erro ao carregar limitações");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            Limitações do Modelo
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Fechar modal"
          >
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Loading */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="animate-spin text-indigo-600" size={48} />
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
              {error}
            </div>
          )}

          {/* Data */}
          {!loading && !error && limitations && (
            <div className="space-y-6">
              {/* Aviso */}
              {limitations.aviso && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertTriangle
                    className="text-yellow-600 flex-shrink-0 mt-0.5"
                    size={20}
                  />
                  <p className="text-sm text-yellow-800">{limitations.aviso}</p>
                </div>
              )}

              {/* Lista de limitações */}
              {limitations.limitacoes.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    Limitações
                  </h3>

                  <ul className="space-y-2">
                    {limitations.limitacoes.map((item, index) => (
                      <li
                        key={index}
                        className="bg-gray-50 rounded-lg text-sm text-gray-700 flex items-start gap-2"
                      >
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LimitationsModal;
