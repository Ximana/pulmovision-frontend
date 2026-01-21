# PulmoVision - Cliente Web

Interface web moderna e responsiva para análise de raio-X pulmonar usando o modelo PulmoVision.

## Repositórios Relacionados

Este projeto faz parte de um ecossistema composto por três componentes principais:

### Modelo de Inteligência Artificial
- **Descrição:** Treinamento e validação do modelo de Deep Learning
- **Repositório:** https://github.com/Ximana/pulmovision-modelo

### ⚙️ Backend – PulmoVision API
- **Descrição:** API REST responsável por servir o modelo treinado
- **Repositório:** https://github.com/Ximana/pulmovision-api

### Frontend – Aplicação Web
- **Descrição:** Interface web para upload de imagens e visualização dos resultados
- **Repositório:** Este repositório 

## Tecnologias

- **React 18** - Biblioteca UI
- **Vite** - Build tool
- **TailwindCSS** - Estilização
- **Lucide React** - Ícones
- **JavaScript** - Linguagem

## Pré-requisitos

- Node.js 16+ instalado
- API PulmoVision rodando em `http://localhost:8000`

## Instalação

1. Copie todos os arquivos para uma pasta do projeto

2. Instale as dependências:
```bash
npm install
```

## ▶Executar

Modo desenvolvimento:
```bash
npm run dev
```

Build para produção:
```bash
npm run build
```

Preview da build:
```bash
npm run preview
```

## Estrutura de Arquivos

```
pulmovision-client/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── servicos/
    │   └── api.js
    └── componentes/
        ├── Cabecalho.jsx
        ├── Upload.jsx
        ├── ResultoCard.jsx
        ├── InfoModal.jsx
        └── LimitacoesModal.jsx
```

## Funcionalidades

- Upload de imagens (drag & drop ou seleção)
- Análise de raio-X pulmonar
- Visualização de resultados com confiança
- Probabilidades por classe
- Informações do modelo
- Limitações e avisos legais
- Status da API em tempo real
- Design responsivo para mobile/desktop

## Endpoints Consumidos

- `GET /health` - Verificação de status
- `POST /predicao` - Análise de imagem
- `GET /modelo/info` - Informações do modelo
- `GET /limitacoes` - Limitações técnicas

## Configuração da API

Por padrão, o cliente se conecta à API em `http://localhost:8000`. Para alterar, edite o arquivo `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://seu-servidor:porta';
```

## Responsividade

O aplicativo é totalmente responsivo e funciona em:
- Smartphones (320px+)
- Tablets (768px+)
- Desktops (1024px+)

## Avisos Importantes

- Esta ferramenta é apenas para fins educacionais
- Não substitui diagnóstico médico profissional
- Sempre consulte um médico qualificado

## Licença

Projeto educacional - PulmoVision