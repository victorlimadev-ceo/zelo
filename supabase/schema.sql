-- =============================================
-- ZELO - Gestão Inteligente para Condomínios
-- Schema do banco de dados (Supabase/PostgreSQL)
-- =============================================

-- Tabela de perfis de usuario (vinculada ao auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  nome TEXT NOT NULL DEFAULT '',
  email TEXT,
  telefone TEXT,
  unidade TEXT,
  bloco TEXT,
  role TEXT NOT NULL DEFAULT 'USER' CHECK (role IN ('ADMIN', 'USER')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabela de avisos do mural
CREATE TABLE IF NOT EXISTS avisos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo TEXT NOT NULL,
  descricao TEXT NOT NULL,
  categoria TEXT NOT NULL DEFAULT 'geral' CHECK (categoria IN ('geral', 'urgente', 'manutencao', 'evento')),
  autor_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabela de areas comuns reservaveis
CREATE TABLE IF NOT EXISTS areas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  descricao TEXT,
  capacidade INTEGER,
  horario_inicio TIME,
  horario_fim TIME,
  ativa BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabela de reservas
CREATE TABLE IF NOT EXISTS reservas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  area_id UUID REFERENCES areas(id) ON DELETE CASCADE NOT NULL,
  morador_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  data DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'confirmada', 'cancelada', 'rejeitada')),
  observacoes TEXT,
  aprovado_por UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(area_id, data)
);

-- Tabela de boletos/cobrancas
CREATE TABLE IF NOT EXISTS boletos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  morador_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  valor DECIMAL(10,2) NOT NULL,
  vencimento DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'pago', 'vencido')),
  linha_digitavel TEXT,
  referencia TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabela de despesas do condominio
CREATE TABLE IF NOT EXISTS despesas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo TEXT NOT NULL,
  descricao TEXT,
  valor DECIMAL(10,2) NOT NULL,
  categoria TEXT NOT NULL DEFAULT 'geral',
  data DATE NOT NULL DEFAULT CURRENT_DATE,
  registrado_por UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================
-- Row Level Security (RLS)
-- =============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE avisos ENABLE ROW LEVEL SECURITY;
ALTER TABLE areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservas ENABLE ROW LEVEL SECURITY;
ALTER TABLE boletos ENABLE ROW LEVEL SECURITY;
ALTER TABLE despesas ENABLE ROW LEVEL SECURITY;

-- Politicas para profiles
CREATE POLICY "Usuarios podem ver todos os perfis" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Usuarios podem editar seu proprio perfil" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Politicas para avisos
CREATE POLICY "Todos podem ver avisos" ON avisos
  FOR SELECT USING (true);

CREATE POLICY "Apenas admins podem criar avisos" ON avisos
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'ADMIN')
  );

-- Politicas para areas
CREATE POLICY "Todos podem ver areas" ON areas
  FOR SELECT USING (true);

-- Politicas para reservas
CREATE POLICY "Usuarios podem ver suas reservas" ON reservas
  FOR SELECT USING (
    morador_id = auth.uid() OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'ADMIN')
  );

CREATE POLICY "Usuarios podem criar reservas" ON reservas
  FOR INSERT WITH CHECK (morador_id = auth.uid());

CREATE POLICY "Admins podem atualizar reservas" ON reservas
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'ADMIN')
  );

-- Politicas para boletos
CREATE POLICY "Usuarios podem ver seus boletos" ON boletos
  FOR SELECT USING (
    morador_id = auth.uid() OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'ADMIN')
  );

-- Politicas para despesas
CREATE POLICY "Admins podem ver e criar despesas" ON despesas
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'ADMIN')
  );

-- =============================================
-- Trigger para criar perfil automaticamente
-- =============================================

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, nome, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nome', ''),
    NEW.email,
    'USER'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- =============================================
-- Dados iniciais (areas comuns)
-- =============================================

INSERT INTO areas (nome, descricao, capacidade, horario_inicio, horario_fim) VALUES
  ('Churrasqueira', 'Área de churrasqueira coberta com mesas e cadeiras', 30, '08:00', '22:00'),
  ('Salão de Festas', 'Salão amplo para eventos e confraternizações', 80, '08:00', '23:00'),
  ('Quadra Esportiva', 'Quadra poliesportiva coberta', 20, '06:00', '22:00'),
  ('Piscina', 'Piscina adulto e infantil', 40, '08:00', '20:00');
