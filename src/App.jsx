import { useState, useEffect } from "react";
import { Activity, Info, AlertTriangle, Upload, X } from "lucide-react";
import { api } from "./servicos/api";
import Cabecalho from "./componentes/Cabecalho";
import UploadZone from "./componentes/Upload";
import ResultoCard from "./componentes/ResultoCard";
import InfoModal from "./componentes/InfoModal";
import LimitacoesModal from "./componentes/LimitacoesModal";

function App() {
  const [isHealthy, setIsHealthy] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showLimitacoesModal, setShowLimitacoesModal] = useState(false);

  useEffect(() => {
    checkApiHealth();
  }, []);

  const checkApiHealth = async () => {
    try {
      await api.checkHealth();
      setIsHealthy(true);
    } catch (err) {
      setIsHealthy(false);
    }
  };

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await api.predictImage(selectedFile);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Cabecalho
        isHealthy={isHealthy}
        onInfoClick={() => setShowInfoModal(true)}
        onLimitationsClick={() => setShowLimitacoesModal(true)}
      />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
            Análise de Raio-X Pulmonar
          </h2>

          {!preview ? (
            <UploadZone onFileSelect={handleFileSelect} />
          ) : (
            <div className="space-y-6">
              <div className="relative">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full max-h-96 object-contain rounded-lg border-2 border-gray-200"
                />
                <button
                  onClick={handleRemoveFile}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Analisando...</span>
                  </>
                ) : (
                  <>
                    <Activity size={20} />
                    <span>Analisar Imagem</span>
                  </>
                )}
              </button>
            </div>
          )}

          {error && (
            <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertTriangle className="text-red-500 flex-shrink-0" size={20} />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {result && <ResultoCard result={result} />}
        </div>

        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
          <AlertTriangle
            className="text-yellow-600 flex-shrink-0 mt-0.5"
            size={20}
          />
          <p className="text-sm text-yellow-800">
            <strong>Aviso Legal:</strong> Esta ferramenta é apenas para fins
            educacionais e de pesquisa. Não substitui diagnóstico médico
            profissional. Sempre consulte um médico qualificado.
          </p>
        </div>
      </main>

      {showInfoModal && <InfoModal onClose={() => setShowInfoModal(false)} />}

      {showLimitacoesModal && (
        <LimitacoesModal onClose={() => setShowLimitacoesModal(false)} />
      )}
    </div>
  );
}

export default App;
