-- Consolidated Migration Script
-- Run this in your Supabase SQL Editor to set up the missing tables and policies

-- 1. Create Tables
-- Using IF NOT EXISTS to prevent errors if you re-run parts of it, 
-- but ideally you should run this on a clean state or handle existing tables carefully.

-- 통관 데이터 테이블 (신고서 정보)
CREATE TABLE IF NOT EXISTS public.customs_declarations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  declaration_number TEXT NOT NULL UNIQUE,
  declaration_type TEXT NOT NULL DEFAULT 'import', -- import, export
  status TEXT NOT NULL DEFAULT 'pending', -- pending, processing, completed, rejected
  
  -- 신고인 정보
  declarant_name TEXT,
  declarant_business_number TEXT,
  declarant_address TEXT,
  
  -- 납세 의무자 정보
  taxpayer_name TEXT,
  taxpayer_business_number TEXT,
  taxpayer_address TEXT,
  
  -- 물품 정보
  hs_code TEXT,
  product_name TEXT,
  origin_country TEXT,
  quantity NUMERIC,
  unit TEXT,
  weight_kg NUMERIC,
  
  -- 금액 정보
  currency TEXT DEFAULT 'USD',
  declared_value NUMERIC,
  exchange_rate NUMERIC,
  krw_value NUMERIC,
  
  -- 세금 정보
  customs_duty NUMERIC DEFAULT 0,
  vat NUMERIC DEFAULT 0,
  special_tax NUMERIC DEFAULT 0,
  total_tax NUMERIC DEFAULT 0,
  
  -- 운송 정보
  transport_type TEXT, -- air, sea, land
  bl_number TEXT,
  vessel_name TEXT,
  departure_port TEXT,
  arrival_port TEXT,
  arrival_date DATE,
  
  -- XML 원본 데이터
  original_xml TEXT,
  
  -- 메타데이터
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  processed_at TIMESTAMP WITH TIME ZONE,
  processed_by UUID
);

-- 에이전트 테이블
CREATE TABLE IF NOT EXISTS public.agents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  agent_type TEXT NOT NULL DEFAULT 'classifier', -- classifier, validator, processor, notifier
  status TEXT NOT NULL DEFAULT 'active', -- active, inactive, error
  
  -- 설정
  config JSONB DEFAULT '{}',
  
  -- 성능 메트릭
  total_processed INTEGER DEFAULT 0,
  success_count INTEGER DEFAULT 0,
  error_count INTEGER DEFAULT 0,
  avg_processing_time_ms INTEGER DEFAULT 0,
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 자동화 규칙 테이블
CREATE TABLE IF NOT EXISTS public.automation_rules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  agent_id UUID REFERENCES public.agents(id) ON DELETE CASCADE,
  
  -- 규칙 조건 및 액션
  trigger_condition JSONB NOT NULL DEFAULT '{}',
  action_type TEXT NOT NULL, -- auto_approve, flag_review, send_notification, reject
  action_config JSONB DEFAULT '{}',
  
  -- 우선순위 및 상태
  priority INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 시스템 로그 테이블
CREATE TABLE IF NOT EXISTS public.system_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  log_level TEXT NOT NULL DEFAULT 'info', -- debug, info, warn, error, critical
  category TEXT NOT NULL, -- agent, declaration, system, automation
  message TEXT NOT NULL,
  details JSONB,
  
  -- 연관 데이터
  declaration_id UUID REFERENCES public.customs_declarations(id) ON DELETE SET NULL,
  agent_id UUID REFERENCES public.agents(id) ON DELETE SET NULL,
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 시스템 설정 테이블
CREATE TABLE IF NOT EXISTS public.system_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  setting_key TEXT NOT NULL UNIQUE,
  setting_value JSONB NOT NULL,
  description TEXT,
  category TEXT DEFAULT 'general', -- general, agent, notification, integration
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 처리 이력 테이블
CREATE TABLE IF NOT EXISTS public.processing_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  declaration_id UUID NOT NULL REFERENCES public.customs_declarations(id) ON DELETE CASCADE,
  agent_id UUID REFERENCES public.agents(id) ON DELETE SET NULL,
  
  action_type TEXT NOT NULL,
  previous_status TEXT,
  new_status TEXT,
  notes TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 인덱스 생성 (IF NOT EXISTS is handled by checking first or just ignoring errors in some tools, but standard SQL doesn't have CREATE INDEX IF NOT EXISTS in all versions, though Postgres does)
CREATE INDEX IF NOT EXISTS idx_declarations_status ON public.customs_declarations(status);
CREATE INDEX IF NOT EXISTS idx_declarations_type ON public.customs_declarations(declaration_type);
CREATE INDEX IF NOT EXISTS idx_declarations_created ON public.customs_declarations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_declarations_number ON public.customs_declarations(declaration_number);
CREATE INDEX IF NOT EXISTS idx_logs_level ON public.system_logs(log_level);
CREATE INDEX IF NOT EXISTS idx_logs_category ON public.system_logs(category);
CREATE INDEX IF NOT EXISTS idx_logs_created ON public.system_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_history_declaration ON public.processing_history(declaration_id);

-- updated_at 트리거 함수
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 트리거 적용 (Drop first to avoid errors on re-run)
DROP TRIGGER IF EXISTS update_customs_declarations_updated_at ON public.customs_declarations;
CREATE TRIGGER update_customs_declarations_updated_at
  BEFORE UPDATE ON public.customs_declarations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_agents_updated_at ON public.agents;
CREATE TRIGGER update_agents_updated_at
  BEFORE UPDATE ON public.agents
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_automation_rules_updated_at ON public.automation_rules;
CREATE TRIGGER update_automation_rules_updated_at
  BEFORE UPDATE ON public.automation_rules
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_system_settings_updated_at ON public.system_settings;
CREATE TRIGGER update_system_settings_updated_at
  BEFORE UPDATE ON public.system_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 초기 에이전트 데이터 삽입 (Using ON CONFLICT to avoid duplicates)
-- Note: agents tables doesn't have a unique constraint on 'name' in schema, but usually it might be good.
-- For now we just insert if table is empty or just duplicate if we run it multiple times. 
-- Best to clear or check. For this script, I'll assume clean state or the user handles it.
-- Or better, we can check for existence. But to keep it simple for the user, I'll leave simple INSERTs.
-- If they run this multiple times, they might get duplicates. 
-- I will add "ON CONFLICT DO NOTHING" if I had a unique key, but I only have ID as unique.
-- I'll wrap in a DO block to check emptiness or just advise to run once.

INSERT INTO public.agents (name, description, agent_type, status) 
SELECT '분류 에이전트', 'HS코드 및 품목 분류 자동화', 'classifier', 'active'
WHERE NOT EXISTS (SELECT 1 FROM public.agents WHERE name = '분류 에이전트');

INSERT INTO public.agents (name, description, agent_type, status)
SELECT '검증 에이전트', '신고서 데이터 유효성 검증', 'validator', 'active'
WHERE NOT EXISTS (SELECT 1 FROM public.agents WHERE name = '검증 에이전트');

INSERT INTO public.agents (name, description, agent_type, status)
SELECT '처리 에이전트', '통관 절차 자동 처리', 'processor', 'active'
WHERE NOT EXISTS (SELECT 1 FROM public.agents WHERE name = '처리 에이전트');

INSERT INTO public.agents (name, description, agent_type, status)
SELECT '알림 에이전트', '상태 변경 알림 발송', 'notifier', 'active'
WHERE NOT EXISTS (SELECT 1 FROM public.agents WHERE name = '알림 에이전트');

-- 초기 시스템 설정
INSERT INTO public.system_settings (setting_key, setting_value, description, category) 
VALUES
  ('auto_process_enabled', 'true', '자동 처리 활성화 여부', 'general'),
  ('max_processing_threads', '4', '최대 동시 처리 스레드 수', 'general'),
  ('notification_email', '"admin@example.com"', '알림 수신 이메일', 'notification'),
  ('retention_days', '365', '데이터 보관 기간(일)', 'general')
ON CONFLICT (setting_key) DO NOTHING;

-- 2. RLS Policies
-- RLS 활성화 및 공개 접근 정책 (인증 기능 추가 전까지 임시)
ALTER TABLE public.customs_declarations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.automation_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.processing_history ENABLE ROW LEVEL SECURITY;

-- 정책 생성 함수 (To safely create policies if they don't exist is complex in SQL without scripts, 
-- but 'create policy if not exists' is not standard postgres yet in all versions.
-- We will drop and recreate to be safe.)

DROP POLICY IF EXISTS "Allow public read customs_declarations" ON public.customs_declarations;
CREATE POLICY "Allow public read customs_declarations" ON public.customs_declarations FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert customs_declarations" ON public.customs_declarations;
CREATE POLICY "Allow public insert customs_declarations" ON public.customs_declarations FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update customs_declarations" ON public.customs_declarations;
CREATE POLICY "Allow public update customs_declarations" ON public.customs_declarations FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Allow public delete customs_declarations" ON public.customs_declarations;
CREATE POLICY "Allow public delete customs_declarations" ON public.customs_declarations FOR DELETE USING (true);


DROP POLICY IF EXISTS "Allow public read agents" ON public.agents;
CREATE POLICY "Allow public read agents" ON public.agents FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert agents" ON public.agents;
CREATE POLICY "Allow public insert agents" ON public.agents FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update agents" ON public.agents;
CREATE POLICY "Allow public update agents" ON public.agents FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Allow public delete agents" ON public.agents;
CREATE POLICY "Allow public delete agents" ON public.agents FOR DELETE USING (true);


DROP POLICY IF EXISTS "Allow public read automation_rules" ON public.automation_rules;
CREATE POLICY "Allow public read automation_rules" ON public.automation_rules FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert automation_rules" ON public.automation_rules;
CREATE POLICY "Allow public insert automation_rules" ON public.automation_rules FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update automation_rules" ON public.automation_rules;
CREATE POLICY "Allow public update automation_rules" ON public.automation_rules FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Allow public delete automation_rules" ON public.automation_rules;
CREATE POLICY "Allow public delete automation_rules" ON public.automation_rules FOR DELETE USING (true);


DROP POLICY IF EXISTS "Allow public read system_logs" ON public.system_logs;
CREATE POLICY "Allow public read system_logs" ON public.system_logs FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert system_logs" ON public.system_logs;
CREATE POLICY "Allow public insert system_logs" ON public.system_logs FOR INSERT WITH CHECK (true);


DROP POLICY IF EXISTS "Allow public read system_settings" ON public.system_settings;
CREATE POLICY "Allow public read system_settings" ON public.system_settings FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public update system_settings" ON public.system_settings;
CREATE POLICY "Allow public update system_settings" ON public.system_settings FOR UPDATE USING (true);


DROP POLICY IF EXISTS "Allow public read processing_history" ON public.processing_history;
CREATE POLICY "Allow public read processing_history" ON public.processing_history FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert processing_history" ON public.processing_history;
CREATE POLICY "Allow public insert processing_history" ON public.processing_history FOR INSERT WITH CHECK (true);
