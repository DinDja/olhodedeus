# 🔮 O OLHO DE DEUS | Job Hunter AI Bot

> *"Vejo tudo, encontro tudo"* - Sistema cyberpunk de busca inteligente de vagas para programadores

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![Next.js](https://img.shields.io/badge/Next.js-15.3-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Vercel](https://img.shields.io/badge/deploy-Vercel-black)

## 🎯 Visão Geral

O **Olho de Deus** é um bot de IA com estética cyberpunk/Matrix que auxilia programadores a encontrar e aplicar em vagas de emprego de forma automatizada e inteligente. O sistema analisa o perfil do usuário e busca vagas compatíveis em múltiplas plataformas, oferecendo uma interface interativa de chat.

## ✨ Funcionalidades

### 🎨 **Frontend (Implementado)**

- ✅ **Interface Cyberpunk/Matrix**
  - Design futurista com cores neon (cyan, pink, green)
  - Animação Matrix Rain de fundo
  - Efeitos de glow e animações suaves com Framer Motion
  - Grid cyberpunk e visual "hacker"

- ✅ **Setup de Perfil Interativo**
  - Wizard multi-step para configuração
  - Coleta de dados: nome, cargo, skills, experiência, localização
  - Preferências de trabalho (remoto/híbrido/presencial)
  - Pretensão salarial

- ✅ **Interface de Chat**
  - Comunicação natural com o bot
  - Histórico de mensagens
  - Comandos para buscar e filtrar vagas
  - Feedback visual em tempo real

- ✅ **Listagem de Vagas**
  - Cards com informações detalhadas
  - Score de compatibilidade (%)
  - Ações rápidas (aplicar, visualizar)
  - Status de candidatura

- ✅ **Sistema de Notificações**
  - Toasts para feedback de ações
  - Animações suaves

### 🔧 **Backend (A Implementar)**

## 📊 Arquitetura do Projeto

```
olho-de-deus/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Layout principal
│   │   ├── page.tsx           # Página inicial
│   │   ├── globals.css        # Estilos globais cyberpunk
│   │   └── api/               # API Routes (Backend)
│   │       ├── chat/          # Endpoints do chat
│   │       ├── jobs/          # Endpoints de vagas
│   │       ├── profile/       # Gerenciamento de perfil
│   │       └── apply/         # Aplicação em vagas
│   │
│   ├── components/            # Componentes React
│   │   ├── MatrixRain.tsx    # Efeito visual de fundo
│   │   ├── ProfileSetup.tsx  # Wizard de perfil
│   │   ├── ChatInterface.tsx # Interface de chat
│   │   ├── JobsList.tsx      # Lista de vagas
│   │   └── ui/               # Componentes UI
│   │
│   ├── lib/                   # Bibliotecas e utilitários
│   │   ├── ai/               # Integração com IA
│   │   ├── scrapers/         # Web scrapers de vagas
│   │   ├── database/         # Cliente de banco de dados
│   │   └── utils/            # Funções utilitárias
│   │
│   └── types/                # Definições TypeScript
│
├── public/                   # Arquivos estáticos
├── tailwind.config.ts       # Configuração Tailwind
├── next.config.ts           # Configuração Next.js
└── package.json             # Dependências

```

## 🚀 Backend - Escopo Técnico

### 1. **API Routes (Next.js)**

#### **POST /api/chat**
- Recebe mensagens do usuário
- Processa comandos com IA (OpenAI/Anthropic)
- Retorna resposta formatada
- Mantém contexto da conversa

```typescript
// Exemplo de request
{
  "message": "buscar vagas de React em São Paulo",
  "sessionId": "uuid",
  "userProfile": { ... }
}
```

#### **GET /api/jobs**
- Lista vagas encontradas
- Filtros: tecnologia, localização, salário
- Paginação
- Score de compatibilidade

#### **POST /api/jobs/search**
- Dispara busca em múltiplas fontes
- Parâmetros baseados no perfil
- Retorna vagas em tempo real

#### **POST /api/jobs/apply**
- Automatiza aplicação em vagas
- Preenche formulários
- Anexa currículo/portfólio
- Tracking de candidaturas

#### **GET/POST /api/profile**
- CRUD de perfil do usuário
- Atualização de preferências
- Histórico de buscas

### 2. **Inteligração com IA**

```typescript
// lib/ai/chatbot.ts
import { OpenAI } from 'openai';

export async function processCommand(
  message: string,
  profile: UserProfile,
  context: ChatContext
) {
  // 1. Entender intenção do usuário
  const intent = await analyzeIntent(message);
  
  // 2. Executar ação correspondente
  switch(intent.action) {
    case 'search':
      return await searchJobs(intent.params, profile);
    case 'filter':
      return await filterJobs(intent.params);
    case 'apply':
      return await applyToJob(intent.jobId);
    // ...
  }
}
```

**Funcionalidades da IA:**
- Processamento de linguagem natural
- Extração de intenções e parâmetros
- Geração de respostas contextuais
- Recomendação de vagas
- Otimização de candidaturas

### 3. **Web Scrapers**

**Fontes de Vagas:**
- LinkedIn Jobs API
- Indeed API
- Gupy (scraping)
- Programathor
- GeekHunter
- Catho
- GitHub Jobs

```typescript
// lib/scrapers/linkedin.ts
export async function scrapeLinkedIn(params: SearchParams) {
  // 1. Autenticação
  // 2. Busca de vagas
  // 3. Extração de dados
  // 4. Normalização
  return jobs;
}
```

**Estratégia:**
- APIs oficiais quando disponíveis
- Puppeteer/Playwright para scraping
- Rate limiting e respeito aos robots.txt
- Cache de resultados
- Atualização periódica

### 4. **Banco de Dados**

**Recomendação: PostgreSQL (Vercel Postgres)**

**Schema Principal:**

```sql
-- Usuários
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  name VARCHAR(255),
  profile JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Vagas
CREATE TABLE jobs (
  id UUID PRIMARY KEY,
  title VARCHAR(255),
  company VARCHAR(255),
  description TEXT,
  location VARCHAR(255),
  salary_range VARCHAR(100),
  source VARCHAR(50),
  url TEXT,
  skills TEXT[],
  scraped_at TIMESTAMP,
  raw_data JSONB
);

-- Candidaturas
CREATE TABLE applications (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  job_id UUID REFERENCES jobs(id),
  status VARCHAR(50),
  applied_at TIMESTAMP,
  notes TEXT
);

-- Sessões de Chat
CREATE TABLE chat_sessions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  messages JSONB[],
  created_at TIMESTAMP
);
```

### 5. **Sistema de Aplicação Automática**

```typescript
// lib/automation/apply.ts
import { chromium } from 'playwright';

export async function autoApply(job: Job, profile: UserProfile) {
  const browser = await chromium.launch({ headless: true });
  
  // 1. Navegar até a página da vaga
  // 2. Preencher formulário automaticamente
  // 3. Anexar currículo/documentos
  // 4. Submeter candidatura
  // 5. Capturar confirmação
  
  return {
    success: boolean,
    confirmationId: string,
    screenshot: string
  };
}
```

**Recursos:**
- Playwright para automação de navegador
- Preenchimento inteligente de formulários
- Upload de arquivos (CV, portfólio)
- Captação de CAPTCHAs (com intervenção humana)
- Retry logic e error handling

### 6. **Sistema de Matching (Score)**

```typescript
// lib/matching/score.ts
export function calculateMatchScore(
  job: Job,
  profile: UserProfile
): number {
  let score = 0;
  
  // Skills (40%)
  const skillMatch = calculateSkillMatch(job.skills, profile.skills);
  score += skillMatch * 0.4;
  
  // Localização (20%)
  const locationMatch = calculateLocationMatch(job.location, profile);
  score += locationMatch * 0.2;
  
  // Salário (20%)
  const salaryMatch = calculateSalaryMatch(job.salary, profile.salary);
  score += salaryMatch * 0.2;
  
  // Experiência (20%)
  const expMatch = calculateExperienceMatch(job.level, profile.experience);
  score += expMatch * 0.2;
  
  return Math.round(score * 100);
}
```

## 🔐 Segurança e Privacidade

- **Autenticação:** NextAuth.js com OAuth (Google, GitHub)
- **Variáveis de ambiente:** `.env.local` para API keys
- **Rate Limiting:** Proteção contra abuso de APIs
- **Criptografia:** Dados sensíveis criptografados no DB
- **CORS:** Configuração adequada para produção

## 🌐 Deploy na Vercel

### Variáveis de Ambiente Necessárias:

```bash
# .env.local (não commitar!)
# IA
OPENAI_API_KEY=sk-...

# Database
DATABASE_URL=postgres://...

# APIs de Vagas
LINKEDIN_CLIENT_ID=...
LINKEDIN_CLIENT_SECRET=...
RAPIDAPI_KEY=...

# Autenticação
NEXTAUTH_URL=https://olho-de-deus.vercel.app
NEXTAUTH_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
```

### Configuração Vercel:

```json
// vercel.json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["gru1"]
}
```

## 📦 Dependências Principais

```json
{
  "dependencies": {
    "next": "^15.3.0",
    "react": "^19.0.0",
    "framer-motion": "^12.0.0",
    "lucide-react": "^0.460.0",
    "openai": "^4.0.0",
    "@vercel/postgres": "^0.5.0",
    "next-auth": "^4.24.0",
    "playwright": "^1.40.0",
    "cheerio": "^1.0.0",
    "axios": "^1.6.0",
    "zod": "^3.22.0"
  }
}
```

## 🛣️ Roadmap

### Fase 1: MVP (2-3 semanas) ✅ Frontend Completo
- [x] Setup do projeto Next.js
- [x] Design system cyberpunk
- [x] Interface de perfil
- [x] Chat interface
- [x] Listagem de vagas (mock)
- [ ] API básica de chat
- [ ] Integração com OpenAI
- [ ] Scraper simples (1-2 fontes)
- [ ] Deploy inicial na Vercel

### Fase 2: Core Features (3-4 semanas)
- [ ] Banco de dados PostgreSQL
- [ ] Múltiplos scrapers (5+ fontes)
- [ ] Sistema de matching avançado
- [ ] Autenticação de usuários
- [ ] Dashboard de candidaturas
- [ ] Notificações por email

### Fase 3: Automação (4-6 semanas)
- [ ] Sistema de aplicação automática
- [ ] Geração automática de currículos
- [ ] Cartas de apresentação personalizadas
- [ ] Integração com calendário (entrevistas)
- [ ] Analytics e relatórios

### Fase 4: Escala e Otimização (ongoing)
- [ ] Cache e performance
- [ ] Background jobs com Vercel Cron
- [ ] API pública
- [ ] Mobile app (React Native)
- [ ] Planos premium

## 🎨 Design System

### Cores Principais:
- **Cyber Blue:** `#00f0ff` - Principal, textos, bordas
- **Cyber Pink:** `#ff006e` - Destaques, CTAs
- **Cyber Green:** `#00ff41` - Sucesso, status ativo
- **Cyber Purple:** `#8b00ff` - Acentos, hover
- **Cyber Dark:** `#0a0e27` - Background secundário
- **Cyber Darker:** `#050814` - Background principal

### Tipografia:
- **Mono:** Courier New - Títulos, botões, comandos
- **Sans:** Inter/System - Textos longos, descrições

### Animações:
- **Glitch:** Efeito de falha/distorção
- **Matrix Rain:** Chuva de caracteres
- **Pulse Glow:** Brilho pulsante neon
- **Flicker:** Tremulação de luz

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

## 🎮 Como Rodar Localmente

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar servidor de produção
npm start
```

Acesse: `http://localhost:3000`

---

**Desenvolvido com 💚 por [Seu Nome]**
*"O futuro é agora, e ele é cyberpunk"*
