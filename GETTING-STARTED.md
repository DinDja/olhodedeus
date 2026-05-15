# O Olho de Deus - Job Hunter AI

## 🚀 Início Rápido

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Copie o arquivo de exemplo:

```bash
cp .env.example .env.local
```

Preencha as variáveis necessárias em `.env.local`:

**Mínimo para rodar em dev:**
- `OPENAI_API_KEY` - Para o chatbot IA
- `NEXTAUTH_SECRET` - Gere com: `openssl rand -base64 32`
- `NEXTAUTH_URL=http://localhost:3000`

**Para produção completa:**
- Todas as variáveis listadas em `.env.example`

### 3. Rodar em Desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

### 4. Build para Produção

```bash
npm run build
npm start
```

---

## 📁 Estrutura do Projeto

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout global
│   ├── page.tsx           # Página principal
│   ├── globals.css        # Estilos cyberpunk
│   └── api/               # Backend API Routes (a implementar)
│       ├── chat/          # Chatbot endpoints
│       ├── jobs/          # Busca de vagas
│       ├── profile/       # Perfil do usuário
│       └── apply/         # Aplicação automática
│
├── components/            # Componentes React
│   ├── MatrixRain.tsx    # Efeito visual Matrix
│   ├── ProfileSetup.tsx  # Wizard de configuração
│   ├── ChatInterface.tsx # Interface de chat
│   ├── JobsList.tsx      # Lista de vagas
│   └── ui/               # Componentes de UI
│
└── lib/                   # Bibliotecas (a implementar)
    ├── ai/               # Serviços de IA
    ├── scrapers/         # Web scrapers
    ├── database/         # Cliente de DB
    └── utils/            # Utilitários
```

---

## 🎨 Design System

Veja [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) para detalhes completos.

**Cores Principais:**
- Cyber Blue: `#00f0ff`
- Cyber Pink: `#ff006e`
- Cyber Green: `#00ff41`

**Componentes:**
- `.btn-cyber` - Botões com efeito neon
- `.card-cyber` - Cards com borda brilhante
- `.input-cyber` - Inputs com foco cyberpunk

---

## 🏗️ Próximos Passos de Desenvolvimento

### Fase 1: Backend Básico (2-3 dias)

1. **API de Chat (`/api/chat`)**
   ```bash
   npm install openai
   ```
   - Integrar OpenAI GPT-4
   - Processar comandos do usuário
   - Retornar respostas contextuais

2. **API de Perfil (`/api/profile`)**
   - CRUD de perfil do usuário
   - Salvar em localStorage inicialmente
   - Migrar para DB depois

3. **Mock de Vagas**
   - Criar dados fake de vagas
   - Implementar filtros básicos

### Fase 2: Scrapers (1 semana)

```bash
npm install playwright cheerio axios
```

1. **LinkedIn Scraper**
   - Busca por keywords
   - Extração de dados

2. **Indeed Scraper**
   - Busca brasileira
   - Normalização de dados

3. **Orchestrator**
   - Executar scrapers em paralelo
   - Deduplicação de vagas

### Fase 3: Banco de Dados (2-3 dias)

```bash
npm install @vercel/postgres drizzle-orm
```

1. **Setup Vercel Postgres**
   - Criar DB na Vercel
   - Configurar schema
   - Migrations

2. **Implementar Queries**
   - Busca de vagas
   - Histórico de aplicações
   - Cache de resultados

### Fase 4: Automação (1-2 semanas)

```bash
npm install playwright
```

1. **Detecção de Plataformas**
   - Identificar site de vaga
   - Estratégia por plataforma

2. **Auto-apply**
   - Preencher formulários
   - Upload de currículo
   - Confirmaçãode envio

---

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento com Turbopack
npm run dev

# Build de produção
npm run build

# Servidor de produção
npm start

# Linting
npm run lint

# Type checking
npx tsc --noEmit

# Testes (quando implementado)
npm test
```

---

## 🚀 Deploy na Vercel

### 1. Conectar Repositório

1. Faça push do código para GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Clique em "Import Project"
4. Conecte seu repositório

### 2. Configurar Variáveis de Ambiente

No dashboard da Vercel:
1. Settings → Environment Variables
2. Adicione todas as variáveis do `.env.example`

### 3. Adicionar Banco de Dados

1. Storage → Create Database → Postgres
2. Variáveis serão adicionadas automaticamente

### 4. Adicionar Cache (Redis)

1. Storage → Create Database → KV
2. Variáveis serão adicionadas automaticamente

### 5. Deploy!

O deploy acontece automaticamente a cada push na branch `main`.

---

## 📚 Recursos e Documentação

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [OpenAI API](https://platform.openai.com/docs)
- [Vercel Docs](https://vercel.com/docs)

---

## 🐛 Troubleshooting

### Erro: "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Erro de TypeScript
```bash
npx tsc --noEmit
```

### Erro no Build
```bash
rm -rf .next
npm run build
```

### Estilos não aplicando
1. Verifique se `globals.css` está importado em `layout.tsx`
2. Restart do dev server
3. Limpe o cache: `rm -rf .next`

---

## 💡 Dicas de Desenvolvimento

### Hot Reload

O Turbopack oferece hot reload ultra-rápido. Mudanças são refletidas instantaneamente.

### Console Errors

Sempre cheque o console do browser e do terminal para erros.

### Componentes

Crie componentes pequenos e reutilizáveis. Siga o padrão:
```tsx
// src/components/MeuComponente.tsx
export default function MeuComponente() {
  return <div>...</div>;
}
```

### API Routes

Sempre valide inputs com Zod:
```typescript
import { z } from 'zod';

const schema = z.object({
  message: z.string().min(1),
});

const body = schema.parse(await request.json());
```

---

## 🤝 Contribuindo

1. Crie uma branch: `git checkout -b feature/nova-feature`
2. Commit: `git commit -am 'Adiciona nova feature'`
3. Push: `git push origin feature/nova-feature`
4. Abra um Pull Request

---

## 📧 Suporte

Encontrou um bug? Tem uma sugestão?
- Abra uma issue no GitHub
- Entre em contato: [seu-email@example.com]

---

**Desenvolvido com 💚 e muito café ☕**
