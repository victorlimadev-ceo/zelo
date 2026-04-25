# 🏠 Zelo - Gestão Inteligente para Condomínios

Aplicativo mobile SaaS para gestão de condomínios de pequeno porte, focado em simplicidade e usabilidade.

## 📱 Stack Tecnológica

- **Framework:** React Native com Expo (Managed Workflow)
- **Estilização:** StyleSheet nativo + NativeWind (Tailwind CSS)
- **Banco de Dados & Auth:** Supabase (PostgreSQL)
- **Ícones:** Lucide React Native
- **Gráficos:** React Native Chart Kit
- **Calendário:** React Native Calendars
- **Navegação:** React Navigation (Bottom Tabs + Native Stack)

## 🏗️ Estrutura do Projeto

```
zelo/
├── App.js                        # Componente raiz
├── assets/                       # Logo e imagens
├── supabase/
│   └── schema.sql                # Schema do banco de dados
├── src/
│   ├── components/               # Componentes reutilizáveis
│   │   ├── BotaoAcao.js          # Botão de ação rápida
│   │   ├── Card.js               # Card base reutilizável
│   │   ├── CardAviso.js          # Card de aviso do mural
│   │   ├── CardResumo.js         # Card de resumo financeiro
│   │   └── LoadingSpinner.js     # Indicador de carregamento
│   ├── contexts/
│   │   └── AuthContext.js        # Contexto de autenticação e RBAC
│   ├── navigation/
│   │   └── AppNavigator.js       # Navegação principal com tabs
│   ├── screens/
│   │   ├── LoginScreen.js        # Tela de login/registro
│   │   ├── DashboardAdminScreen.js # Dashboard do Síndico
│   │   ├── HomeMoradorScreen.js  # Home do Morador
│   │   ├── ReservasScreen.js     # Tela de reservas
│   │   ├── AvisosScreen.js       # Mural de avisos
│   │   └── PerfilScreen.js       # Perfil do usuário
│   ├── services/
│   │   ├── supabase.js           # Cliente Supabase
│   │   └── auth.js               # Serviços de autenticação
│   └── utils/
│       └── colors.js             # Paleta de cores do app
├── tailwind.config.js            # Configuração do Tailwind/NativeWind
└── package.json
```

## 🔐 Arquitetura de Usuários (RBAC)

| Role | Tipo | Acesso |
|------|------|--------|
| **ADMIN** | Síndico | Dashboard Financeiro, Gestão de Inadimplência, Criação de Avisos, Aprovação de Reservas |
| **USER** | Morador | Mural de Avisos, Visualização de Boletos, Solicitação de Reservas |

A diferenciação é feita através da coluna `role` na tabela `profiles` do Supabase.

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+
- Expo CLI
- Conta no [Supabase](https://supabase.com)

### Instalação

```bash
# Instalar dependências
npm install

# Configurar Supabase
# 1. Crie um projeto no Supabase
# 2. Execute o schema.sql no SQL Editor do Supabase
# 3. Atualize as credenciais em src/services/supabase.js

# Iniciar o app
npx expo start
```

### Configuração do Supabase

1. Crie um novo projeto em [supabase.com](https://supabase.com)
2. Vá em **SQL Editor** e execute o conteúdo de `supabase/schema.sql`
3. Copie a **URL** e **anon key** do projeto (Settings > API)
4. Atualize as credenciais em `src/services/supabase.js`:

```javascript
const SUPABASE_URL = 'https://seu-projeto.supabase.co';
const SUPABASE_ANON_KEY = 'sua-chave-anon';
```

## 🎨 Design System

- **Fundo:** `#F9FAFB` (cinza muito claro)
- **Cartões:** `#FFFFFF` com `border-radius: 16px` e sombras leves
- **Cor Primária:** `#2E7D32` (Verde Esmeralda)
- **Tipografia:** Sans-serif limpa (sistema padrão)
- **Layout:** Bottom Tab Navigation com 4 abas

## 📋 Telas do MVP

1. **Login** - Autenticação email/senha via Supabase Auth
2. **Dashboard Admin** - Resumo financeiro, gráfico de barras, ações rápidas
3. **Home Morador** - Mural de avisos, boleto em destaque, reservas
4. **Reservas** - Calendário funcional, seleção de áreas, verificação de disponibilidade
5. **Avisos** - Mural completo com busca e criação (admin)
6. **Perfil** - Informações do usuário e logout

## 📄 Licença

Projeto privado - Todos os direitos reservados.
