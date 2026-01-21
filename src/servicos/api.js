const API_BASE_URL = 'http://localhost:8000';

export const api = {
  // Health check
  async checkHealth() {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) throw new Error('Falha ao verificar status da API');
    return response.json();
  },

  // Predição
  async predictImage(file) {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/predicao`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Erro na predição');
    }

    return response.json();
  },

  // Informações do modelo
  async getModelInfo() {
    const response = await fetch(`${API_BASE_URL}/modelo/info`);
    if (!response.ok) throw new Error('Falha ao buscar informações do modelo');
    return response.json();
  },

  // Limitações
  async getLimitations() {
    const response = await fetch(`${API_BASE_URL}/limitacoes`);
    if (!response.ok) throw new Error('Falha ao buscar limitações');
    return response.json();
  },
};