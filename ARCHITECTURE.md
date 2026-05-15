# 🏗️ Arquitetura Técnica Detalhada

## Stack Tecnológico

### Frontend
- **Framework:** Next.js 15.3 (App Router)
- **Linguagem:** TypeScript 5.0
- **Styling:** Tailwind CSS 4.0
- **Animações:** Framer Motion 12.0
- **Ícones:** Lucide React
- **Build Tool:** Turbopack

### Backend (Next.js API Routes)
- **Runtime:** Node.js 20+
- **API:** Next.js Route Handlers
- **Validação:** Zod
- **HTTP Client:** Axios

### Banco de Dados
- **Primary:** Vercel Postgres (PostgreSQL)
- **ORM:** Prisma ou Drizzle ORM
- **Cache:** Vercel KV (Redis)

### IA e ML
- **LLM:** OpenAI GPT-4o ou Anthropic Claude
- **Embeddings:** OpenAI text-embedding-3
- **Vector DB:** Vercel Postgres com pgvector

### Automação
- **Browser Automation:** Playwright
- **Web Scraping:** Cheerio + Axios
- **Scheduling:** Vercel Cron Jobs

### Autenticação
- **Provider:** NextAuth.js v5
- **OAuth:** Google, GitHub, LinkedIn

### Deploy e Infraestrutura
- **Hosting:** Vercel
- **Region:** South America (São Paulo - GRU1)
- **CDN:** Vercel Edge Network
- **Monitoring:** Vercel Analytics

---

## 📐 Arquitetura de Sistema

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                            │
│                    (Next.js Client)                         │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Profile │  │   Chat   │  │   Jobs   │  │Dashboard │  │
│  │  Setup   │  │Interface │  │   List   │  │          │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP/REST
┌──────────────────────┴──────────────────────────────────────┐
│                      API LAYER                              │
│                 (Next.js API Routes)                        │
│                                                             │
│  /api/chat     /api/jobs      /api/profile   /api/apply   │
│      │             │                │              │       │
└──────┼─────────────┼────────────────┼──────────────┼───────┘
       │             │                │              │
       ▼             ▼                ▼              ▼
┌──────────────────────────────────────────────────────────────┐
│                    SERVICE LAYER                            │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │ AI Service  │  │   Scraper   │  │  Automation │       │
│  │  (OpenAI)   │  │   Service   │  │   Service   │       │
│  └─────────────┘  └─────────────┘  └─────────────┘       │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────────┐
│                    DATA LAYER                               │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │  Postgres   │  │  Redis      │  │  External   │       │
│  │  Database   │  │  Cache      │  │  APIs       │       │
│  └─────────────┘  └─────────────┘  └─────────────┘       │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Fluxo de Dados Principais

### 1. Busca de Vagas

```
[Usuário] → "buscar vagas de React"
    ↓
[Chat Interface] → POST /api/chat
    ↓
[AI Service] → Analisa intenção e extrai parâmetros
    ↓
[Job Search Service] → Dispara scrapers em paralelo
    ↓
[Scrapers] → LinkedIn, Indeed, Gupy, etc.
    ↓
[Matching Service] → Calcula score de compatibilidade
    ↓
[Database] → Salva vagas e rankings
    ↓
[Response] → Lista de vagas ordenadas por match
    ↓
[Chat Interface] → Exibe resultados
[Jobs List] → Atualiza cards
```

### 2. Aplicação Automática

```
[Usuário] → Clica em "APLICAR"
    ↓
[JobsList] → POST /api/jobs/apply
    ↓
[Automation Service] → Inicia Playwright
    ↓
[Browser Automation]:
  1. Navega até a vaga
  2. Detecta tipo de formulário
  3. Preenche campos
  4. Upload de currículo
  5. Submete aplicação
  6. Captura confirmação
    ↓
[Database] → Registra candidatura
    ↓
[Notification Service] → Envia confirmação
    ↓
[Response] → Status da aplicação
```

---

## 🧠 Detalhamento dos Serviços

### AI Service (`lib/ai/`)

**Responsabilidades:**
- Processar linguagem natural
- Gerar respostas contextuais
- Extrair entidades e intenções
- Recomendar vagas
- Otimizar candidaturas

**Módulos:**
```typescript
// lib/ai/chatbot.ts
export class AIService {
  async processMessage(message: string, context: Context): Promise<Response>
  async analyzeIntent(message: string): Promise<Intent>
  async generateResponse(data: any): Promise<string>
}

// lib/ai/matching.ts
export class MatchingEngine {
  calculateScore(job: Job, profile: Profile): number
  rankJobs(jobs: Job[], profile: Profile): RankedJob[]
  explainScore(score: number): string
}

// lib/ai/optimization.ts
export class ApplicationOptimizer {
  optimizeResume(resume: Resume, job: Job): Resume
  generateCoverLetter(profile: Profile, job: Job): string
  suggestImprovements(profile: Profile): Suggestion[]
}
```

### Scraper Service (`lib/scrapers/`)

**Estratégia de Scraping:**

```typescript
// lib/scrapers/base.ts
export abstract class BaseScraper {
  abstract source: string;
  abstract scrape(params: SearchParams): Promise<Job[]>;
  
  protected normalize(rawJob: any): Job {
    // Normalização de dados de diferentes fontes
  }
  
  protected handleRateLimit(): void {
    // Controle de taxa de requisições
  }
}

// lib/scrapers/linkedin.ts
export class LinkedInScraper extends BaseScraper {
  async scrape(params: SearchParams): Promise<Job[]> {
    // Implementação específica do LinkedIn
    // Pode usar API oficial ou scraping
  }
}

// lib/scrapers/orchestrator.ts
export class ScraperOrchestrator {
  private scrapers: BaseScraper[];
  
  async searchAll(params: SearchParams): Promise<Job[]> {
    // Executa todos os scrapers em paralelo
    const results = await Promise.allSettled(
      this.scrapers.map(s => s.scrape(params))
    );
    
    // Deduplica e consolida resultados
    return this.deduplicateJobs(results);
  }
}
```

**Fontes de Vagas (Prioridade):**

1. **LinkedIn Jobs** (API Oficial)
   - Melhor cobertura
   - API robusta
   - Dados estruturados

2. **Indeed** (Web Scraping)
   - Grande volume
   - Scraping com Playwright

3. **Gupy** (Web Scraping)
   - Muito usada no Brasil
   - Scraping + API reverse-engineered

4. **Programathor** (API/Scraping)
   - Focado em tech
   - Comunidade ativa

5. **GeekHunter** (API)
   - Tech brasileiro
   - Boas vagas

6. **GitHub Jobs / Remote.co**
   - Vagas remotas internacionais

### Automation Service (`lib/automation/`)

**Tipos de Automação:**

```typescript
// lib/automation/apply.ts
export class ApplicationAutomation {
  private browser: Browser;
  
  async initialize(): Promise<void> {
    this.browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox']
    });
  }
  
  async applyToJob(job: Job, profile: Profile): Promise<ApplicationResult> {
    const page = await this.browser.newPage();
    
    // 1. Detectar plataforma
    const platform = await this.detectPlatform(job.url);
    
    // 2. Usar estratégia específica
    const strategy = this.getStrategy(platform);
    
    // 3. Executar aplicação
    return await strategy.execute(page, job, profile);
  }
}

// Estratégias para diferentes plataformas
class GupyApplicationStrategy implements ApplicationStrategy {
  async execute(page: Page, job: Job, profile: Profile) {
    // Fluxo específico do Gupy
    await page.goto(job.url);
    await this.fillForm(page, profile);
    await this.uploadDocuments(page, profile);
    await this.submit(page);
    return this.getConfirmation(page);
  }
}
```

---

## 💾 Schema de Banco de Dados Completo

```sql
-- Extensões
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgvector";

-- Usuários
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  avatar_url TEXT,
  
  -- Profile data
  role VARCHAR(255),
  skills TEXT[],
  experience_level VARCHAR(50),
  location VARCHAR(255),
  work_mode VARCHAR(50),
  salary_range VARCHAR(100),
  
  -- Resume
  resume_url TEXT,
  portfolio_url TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login_at TIMESTAMP
);

-- Vagas
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Basic info
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Location
  location VARCHAR(255),
  work_mode VARCHAR(50),
  
  -- Compensation
  salary_min INTEGER,
  salary_max INTEGER,
  currency VARCHAR(10) DEFAULT 'BRL',
  
  -- Requirements
  skills TEXT[],
  experience_level VARCHAR(50),
  
  -- Source
  source VARCHAR(50) NOT NULL,
  external_id VARCHAR(255),
  url TEXT NOT NULL,
  
  -- Metadata
  posted_at TIMESTAMP,
  scraped_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  
  -- Raw data
  raw_data JSONB,
  
  -- Vector embedding para busca semântica
  embedding vector(1536),
  
  UNIQUE(source, external_id)
);

-- Índices para busca
CREATE INDEX idx_jobs_skills ON jobs USING GIN(skills);
CREATE INDEX idx_jobs_location ON jobs(location);
CREATE INDEX idx_jobs_active ON jobs(is_active, posted_at DESC);
CREATE INDEX idx_jobs_embedding ON jobs USING ivfflat(embedding vector_cosine_ops);

-- Candidaturas
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
  
  -- Application details
  status VARCHAR(50) DEFAULT 'pending',
  applied_at TIMESTAMP DEFAULT NOW(),
  
  -- Response tracking
  viewed_at TIMESTAMP,
  replied_at TIMESTAMP,
  interviewed_at TIMESTAMP,
  
  -- Documents
  resume_version TEXT,
  cover_letter TEXT,
  
  -- Automation
  is_automated BOOLEAN DEFAULT false,
  confirmation_id VARCHAR(255),
  screenshot_url TEXT,
  
  -- Notes
  notes TEXT,
  
  UNIQUE(user_id, job_id)
);

CREATE INDEX idx_applications_user ON applications(user_id, applied_at DESC);
CREATE INDEX idx_applications_status ON applications(status);

-- Chat Sessions
CREATE TABLE chat_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  started_at TIMESTAMP DEFAULT NOW(),
  last_message_at TIMESTAMP DEFAULT NOW(),
  
  -- Session metadata
  context JSONB
);

-- Chat Messages
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES chat_sessions(id) ON DELETE CASCADE,
  
  role VARCHAR(20) NOT NULL, -- 'user' or 'assistant'
  content TEXT NOT NULL,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  tokens_used INTEGER,
  
  -- Structured data
  intent VARCHAR(100),
  entities JSONB
);

CREATE INDEX idx_chat_messages_session ON chat_messages(session_id, created_at);

-- Search History
CREATE TABLE search_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  query TEXT NOT NULL,
  filters JSONB,
  results_count INTEGER,
  
  searched_at TIMESTAMP DEFAULT NOW()
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255),
  message TEXT,
  
  -- Links
  job_id UUID REFERENCES jobs(id),
  application_id UUID REFERENCES applications(id),
  
  -- Status
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id, is_read, created_at DESC);

-- API Keys (para integrações)
CREATE TABLE api_keys (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  name VARCHAR(255),
  key_hash VARCHAR(255) NOT NULL,
  
  -- Permissions
  scopes TEXT[],
  
  -- Limits
  rate_limit INTEGER DEFAULT 100,
  requests_count INTEGER DEFAULT 0,
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  last_used_at TIMESTAMP
);

-- Views úteis
CREATE VIEW user_stats AS
SELECT 
  u.id,
  u.name,
  COUNT(DISTINCT a.id) as total_applications,
  COUNT(DISTINCT CASE WHEN a.status = 'pending' THEN a.id END) as pending_applications,
  COUNT(DISTINCT CASE WHEN a.status = 'accepted' THEN a.id END) as accepted_applications,
  MAX(a.applied_at) as last_application
FROM users u
LEFT JOIN applications a ON u.id = a.user_id
GROUP BY u.id, u.name;
```

---

## 🔐 Segurança e Compliance

### Autenticação e Autorização

```typescript
// lib/auth/config.ts
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";

export const authOptions = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      // Adicionar dados do usuário na sessão
      session.user.id = token.sub;
      return session;
    },
  },
};
```

### Rate Limiting

```typescript
// lib/middleware/rateLimit.ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, "1 m"), // 10 req/min
});

export async function rateLimitMiddleware(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "anonymous";
  const { success } = await ratelimit.limit(ip);
  
  if (!success) {
    return new Response("Rate limit exceeded", { status: 429 });
  }
}
```

### Proteção de Dados

- **Criptografia em trânsito:** HTTPS obrigatório
- **Criptografia em repouso:** Postgres com encryption at rest
- **Sanitização:** Validação com Zod em todos os inputs
- **CORS:** Configuração restrita
- **CSP:** Content Security Policy headers
- **LGPD Compliance:** Opt-in explícito, direito ao esquecimento

---

## ⚡ Performance e Otimização

### Caching Strategy

```typescript
// lib/cache/strategy.ts
import { kv } from "@vercel/kv";

// Cache de vagas (5 minutos)
export async function getCachedJobs(key: string) {
  return await kv.get(`jobs:${key}`);
}

export async function setCachedJobs(key: string, jobs: Job[]) {
  await kv.setex(`jobs:${key}`, 300, JSON.stringify(jobs));
}

// Cache de profile (1 hora)
export async function getCachedProfile(userId: string) {
  return await kv.get(`profile:${userId}`);
}
```

### Background Jobs

```typescript
// app/api/cron/scrape/route.ts
export async function GET(request: Request) {
  // Verificar autenticação (Vercel Cron Secret)
  if (
    request.headers.get("Authorization") !== 
    `Bearer ${process.env.CRON_SECRET}`
  ) {
    return new Response("Unauthorized", { status: 401 });
  }
  
  // Executar scraping periódico
  await scrapeAllSources();
  
  return new Response("OK");
}
```

**Vercel Cron Jobs:**
```json
// vercel.json
{
  "crons": [
    {
      "path": "/api/cron/scrape",
      "schedule": "0 */4 * * *" // A cada 4 horas
    },
    {
      "path": "/api/cron/cleanup",
      "schedule": "0 2 * * *" // 2h da manhã, diariamente
    }
  ]
}
```

---

## 📊 Monitoring e Analytics

```typescript
// lib/analytics/tracker.ts
export async function trackEvent(event: {
  userId: string;
  action: string;
  metadata?: any;
}) {
  // Vercel Analytics
  await fetch("/__analytics__", {
    method: "POST",
    body: JSON.stringify(event),
  });
  
  // Custom DB tracking
  await db.insert(analytics_events).values(event);
}

// Métricas importantes:
// - Vagas encontradas por busca
// - Taxa de aplicação
// - Taxa de resposta
// - Tempo médio de resposta
// - Satisfação do usuário
```

---

## 🧪 Testing Strategy

```typescript
// __tests__/ai/matching.test.ts
import { calculateMatchScore } from "@/lib/ai/matching";

describe("Matching Engine", () => {
  it("should calculate high score for perfect match", () => {
    const job = {
      skills: ["React", "TypeScript", "Node.js"],
      location: "São Paulo, SP",
      salary_max: 15000,
    };
    
    const profile = {
      skills: ["React", "TypeScript", "Node.js"],
      location: "São Paulo, SP",
      salary: "R$ 12.000 - R$ 18.000",
    };
    
    const score = calculateMatchScore(job, profile);
    expect(score).toBeGreaterThan(90);
  });
});
```

---

## 🚀 Próximos Passos

1. **Configurar Vercel Project**
   - Criar projeto na Vercel
   - Configurar variáveis de ambiente
   - Conectar repositório GitHub

2. **Setup de Banco de Dados**
   - Provisionar Vercel Postgres
   - Executar migrations
   - Seed com dados de teste

3. **Implementar API Chat Básica**
   - Integração OpenAI
   - Processamento de comandos simples
   - Resposta contextual

4. **Primeiro Scraper**
   - Começar com LinkedIn ou Indeed
   - Implementar normalização
   - Testar e validar dados

5. **Deploy e Testes**
   - Deploy na Vercel
   - Testes de integração
   - Ajustes de performance

---

**Status:** 🟡 Frontend completo, Backend em planejamento
**Próximo milestone:** API de chat funcional + primeiro scraper
