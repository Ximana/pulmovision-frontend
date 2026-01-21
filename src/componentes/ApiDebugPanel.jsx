import { useState } from "react";
import { Bug, RefreshCw } from "lucide-react";
import { api } from "../servicos/api";

function ApiDebugPanel() {
  const [modelInfo, setModelInfo] = useState(null);
  const [limitations, setLimitations] = useState(null);
  const [loading, setLoading] = useState(false);

  const testModelInfo = async () => {
    setLoading(true);
    try {
      const data = await api.getModelInfo();
      console.log("MODEL INFO:", data);
      setModelInfo(data);
    } catch (err) {
      console.error("ERRO MODEL INFO:", err);
      setModelInfo({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  const testLimitations = async () => {
    setLoading(true);
    try {
      const data = await api.getLimitations();
      console.log("LIMITATIONS:", data);
      setLimitations(data);
    } catch (err) {
      console.error("ERRO LIMITATIONS:", err);
      setLimitations({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 bg-gray-900 text-white rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        <Bug size={20} />
        <h3 className="font-bold">Debug API</h3>
      </div>

      <div className="space-y-4">
        <div>
          <button
            onClick={testModelInfo}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-600"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Testar /modelo/info
          </button>
          {modelInfo && (
            <pre className="mt-2 bg-gray-800 p-3 rounded text-xs overflow-auto max-h-64">
              {JSON.stringify(modelInfo, null, 2)}
            </pre>
          )}
        </div>

        <div>
          <button
            onClick={testLimitations}
            disabled={loading}
            className="flex items-center gap-2 bg-orange-600 px-4 py-2 rounded hover:bg-orange-700 disabled:bg-gray-600"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Testar /limitacoes
          </button>
          {limitations && (
            <pre className="mt-2 bg-gray-800 p-3 rounded text-xs overflow-auto max-h-64">
              {JSON.stringify(limitations, null, 2)}
            </pre>
          )}
        </div>
      </div>

      <div className="mt-4 text-xs text-gray-400">
        <p>Verifique o console do navegador (F12) para mais detalhes</p>
      </div>
    </div>
  );
}

export default ApiDebugPanel;
