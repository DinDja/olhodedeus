# 🎨 Design System - O Olho de Deus

## Conceito Visual

Inspiração: **Cyberpunk 2077 + Matrix + Hackers** Aesthetic

Universo visual futurista com elementos neon, grid tecnológico, e estética hacker dos anos 90/2000 modernizada.

---

## 🎨 Paleta de Cores

### Cores Principais

```css
/* Neon Colors */
--cyber-blue: #00f0ff;      /* Cyan elétrico - Principal */
--cyber-pink: #ff006e;      /* Pink vibrante - Destaques */
--cyber-green: #00ff41;     /* Matrix green - Sucesso/Status */
--cyber-purple: #8b00ff;    /* Roxo neon - Acentos */

/* Backgrounds */
--cyber-darker: #050814;    /* Background principal */
--cyber-dark: #0a0e27;      /* Background secundário */
--cyber-medium: #1a1f3a;    /* Background elevado */

/* Semantic Colors */
--success: var(--cyber-green);
--error: var(--cyber-pink);
--warning: #ffd700;
--info: var(--cyber-blue);
```

### Uso das Cores

| Cor | Uso | Exemplos |
|-----|-----|----------|
| **Cyber Blue** | Primária, textos, bordas, links | Títulos, botões primários, borders |
| **Cyber Pink** | CTAs, alertas, highlights | Botões de ação, badges importantes |
| **Cyber Green** | Status positivo, confirmações | Indicadores "online", checkmarks |
| **Cyber Purple** | Hover states, gradientes | Estados hover, animações |

---

## 📝 Tipografia

### Fontes

```css
/* Monospace - Títulos e UI */
--font-mono: 'Courier New', 'Consolas', monospace;

/* Sans-serif - Corpo */
--font-sans: 'Inter', 'Segoe UI', system-ui, sans-serif;
```

### Hierarquia

```css
/* Headings */
h1 { font-size: 4rem; font-weight: 700; font-family: var(--font-mono); }
h2 { font-size: 3rem; font-weight: 700; font-family: var(--font-mono); }
h3 { font-size: 2rem; font-weight: 600; font-family: var(--font-mono); }
h4 { font-size: 1.5rem; font-weight: 600; }

/* Body */
body { font-size: 1rem; line-height: 1.6; }
small { font-size: 0.875rem; }
```

---

## 🧩 Componentes

### Botões

#### Primário (Cyber Button)
```tsx
<button className="btn-cyber">
  AÇÃO PRINCIPAL
</button>
```

**Estilo:**
- Border neon (2px)
- Hover: glow effect
- Font: Mono, uppercase, bold
- Padding: 0.75rem 1.5rem

#### Variantes
```tsx
// Sucesso
<button className="btn-cyber border-cyber-green text-cyber-green">
  CONFIRMAR
</button>

// Perigo
<button className="btn-cyber border-cyber-pink text-cyber-pink">
  DELETAR
</button>
```

### Cards

```tsx
<div className="card-cyber">
  {/* Conteúdo */}
</div>
```

**Características:**
- Background: semi-transparente
- Border: neon subtle
- Backdrop blur
- Hover: glow increase
- Transition: smooth (300ms)

### Inputs

```tsx
<input className="input-cyber" placeholder="Digite..." />
```

**Estilo:**
- Background: dark semi-transparent
- Border: cyan subtle
- Focus: glow effect + border bright
- Placeholder: texto opacity 50%
- Font: monospace

### Badges

```tsx
<span className="badge-cyber bg-cyber-green/20 border-cyber-green">
  NOVO
</span>
```

---

## ✨ Efeitos e Animações

### Text Glow

```css
.text-glow {
  text-shadow: 
    0 0 10px currentColor,
    0 0 20px currentColor,
    0 0 30px currentColor;
}
```

### Border Glow

```css
.border-glow {
  box-shadow: 
    0 0 10px currentColor,
    inset 0 0 10px currentColor;
}
```

### Glitch Effect

```css
@keyframes glitch {
  0%, 100% { transform: translate(0); }
  20% { transform: translate(-2px, 2px); }
  40% { transform: translate(-2px, -2px); }
  60% { transform: translate(2px, 2px); }
  80% { transform: translate(2px, -2px); }
}

.glitch {
  animation: glitch 1s linear infinite;
}
```

### Matrix Rain

- Canvas animation
- Falling characters: "01アイウエオカキクケコサシスセソタチツテト"
- Color: cyber green
- Opacity: 20%
- Speed: 33ms interval

### Pulse Glow

```css
@keyframes pulse-glow {
  0%, 100% { 
    opacity: 1;
    box-shadow: 0 0 20px rgba(0, 240, 255, 0.5);
  }
  50% { 
    opacity: 0.8;
    box-shadow: 0 0 40px rgba(0, 240, 255, 0.8);
  }
}
```

---

## 🖼️ Layouts

### Grid Cyberpunk

```css
.grid-cyber {
  background-image: 
    linear-gradient(rgba(0, 240, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 240, 255, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
}
```

### Container Padrão

```tsx
<div className="container mx-auto px-4 py-8">
  {/* Conteúdo */}
</div>
```

- Max-width: 1280px
- Padding horizontal: 1rem
- Centralized

---

## 📱 Responsividade

### Breakpoints

```typescript
const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};
```

### Mobile-First

Todos os componentes seguem abordagem mobile-first:

```tsx
// Mobile padrão
<div className="grid grid-cols-1 gap-4">
  
// Tablet
<div className="md:grid-cols-2">
  
// Desktop
<div className="lg:grid-cols-3">
```

---

## 🎭 Estados de UI

### Loading

```tsx
<Loader2 className="w-5 h-5 animate-spin text-cyber-blue" />
```

### Success

```tsx
<CheckCircle className="w-5 h-5 text-cyber-green" />
<span className="text-cyber-green">Sucesso!</span>
```

### Error

```tsx
<AlertCircle className="w-5 h-5 text-cyber-pink" />
<span className="text-cyber-pink">Erro!</span>
```

### Empty State

```tsx
<div className="text-center py-12">
  <Icon className="w-16 h-16 mx-auto text-cyber-blue/30 mb-4" />
  <p className="text-cyber-blue/50 font-mono">
    Nenhum resultado encontrado
  </p>
</div>
```

---

## 🔔 Notificações (Toasts)

### Posicionamento
- Fixed
- Bottom-right: 1rem
- z-index: 50

### Tipos

```tsx
// Success
<Toast type="success" message="Vaga aplicada com sucesso!" />

// Error
<Toast type="error" message="Erro ao aplicar na vaga" />

// Info
<Toast type="info" message="Nova vaga encontrada" />
```

### Animações
- Enter: slide from right + fade in
- Exit: slide to right + fade out
- Duration: 5000ms (5s)

---

## 🎬 Motion Design

### Princípios

1. **Suave mas Rápido:** Transições de 200-300ms
2. **Consistente:** Mesma curva de easing em componentes similares
3. **Purposeful:** Animação deve ter propósito, não ser decorativa apenas
4. **Performático:** Usar transform e opacity (GPU-accelerated)

### Easing Curves

```typescript
const easings = {
  smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  linear: 'linear',
};
```

### Variants do Framer Motion

```typescript
// Fade In
const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

// Slide Up
const slideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

// Scale
const scale = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};
```

---

## 🎨 Ícones

**Biblioteca:** Lucide React

### Ícones Principais

```tsx
import {
  Eye,           // Logo principal
  Search,        // Busca
  Bot,           // Assistente
  Terminal,      // Terminal/Chat
  Zap,           // Rápido/Ação
  BrainCircuit,  // IA
  Building2,     // Empresa
  MapPin,        // Localização
  DollarSign,    // Salário
  Briefcase,     // Trabalho
  Code,          // Código/Dev
  Send,          // Enviar
  ExternalLink,  // Link externo
  CheckCircle2,  // Sucesso
  AlertCircle,   // Erro/Alerta
  Loader2,       // Loading
} from "lucide-react";
```

### Tamanhos Padrão

```tsx
// Small
<Icon className="w-4 h-4" />

// Medium
<Icon className="w-5 h-5" />

// Large
<Icon className="w-6 h-6" />

// XL
<Icon className="w-8 h-8" />
```

---

## 🖱️ Interatividade

### Hover States

```css
/* Botão */
.btn-cyber:hover {
  background: rgba(0, 240, 255, 0.1);
  box-shadow: 0 0 20px rgba(0, 240, 255, 0.5);
}

/* Card */
.card-cyber:hover {
  border-color: rgba(0, 240, 255, 0.6);
  transform: translateY(-2px);
  box-shadow: 0 0 30px rgba(0, 240, 255, 0.3);
}

/* Link */
a:hover {
  text-shadow: 0 0 10px currentColor;
}
```

### Active States

```css
.btn-cyber:active {
  transform: scale(0.98);
}
```

### Focus States

```css
*:focus-visible {
  outline: 2px solid var(--cyber-blue);
  outline-offset: 2px;
}
```

---

## ♿ Acessibilidade

### Contraste

- Todos os textos têm contraste mínimo de 4.5:1
- Elementos interativos: 3:1

### Keyboard Navigation

- Tab order lógico
- Focus visible em todos os elementos interativos
- Atalhos de teclado para ações principais

### Screen Readers

```tsx
// Labels descritivos
<button aria-label="Buscar vagas de React">
  <Search />
</button>

// Estados
<div role="status" aria-live="polite">
  Buscando vagas...
</div>

// Landmarks
<main role="main">
<nav role="navigation">
<aside role="complementary">
```

---

## 📦 Assets

### Logos

- **Principal:** Ícone de olho (Eye)
- **Variante:** Com texto "O OLHO DE DEUS"
- **Favicon:** 32x32, 16x16

### Imagens

- **Formato:** WebP (fallback PNG)
- **Otimização:** Next.js Image component
- **Loading:** Lazy loading por padrão

### Fontes

- **Hosted:** Self-hosted para performance
- **Fallback:** System fonts

---

## 🎯 Exemplo de Página Completa

```tsx
export default function ExamplePage() {
  return (
    <main className="min-h-screen bg-cyber-darker">
      {/* Header */}
      <header className="border-b border-cyber-blue/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Eye className="w-8 h-8 text-cyber-blue animate-pulse-glow" />
            <h1 className="text-2xl font-mono font-bold text-glow">
              O OLHO DE <span className="text-cyber-pink">DEUS</span>
            </h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-cyber p-6"
        >
          <h2 className="text-2xl font-mono font-bold text-cyber-blue mb-4">
            TÍTULO DA SEÇÃO
          </h2>
          
          <input 
            type="text"
            placeholder="Digite algo..."
            className="input-cyber w-full mb-4"
          />
          
          <button className="btn-cyber">
            AÇÃO PRINCIPAL
          </button>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-cyber-blue/30 py-8 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-cyber-blue/50 font-mono text-sm">
            © 2026 O OLHO DE DEUS
          </p>
        </div>
      </footer>
    </main>
  );
}
```

---

## 🎨 Themes Futuros

### Dark Theme (Atual - Padrão)
- Background: Cyber Darker
- Neon highlights

### Light Theme (Futuro)
- Background: Branco/cinza muito claro
- Bordas em dark
- Manter neon para CTA

### High Contrast (Acessibilidade)
- Contraste máximo
- Cores mais vibrantes

---

**Mantido por:** Design System Team
**Última atualização:** 2026-05-15
**Versão:** 1.0.0
