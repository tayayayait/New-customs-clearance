-- RLS 활성화 및 공개 접근 정책 (인증 기능 추가 전까지 임시)
ALTER TABLE public.customs_declarations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.automation_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.processing_history ENABLE ROW LEVEL SECURITY;

-- 공개 읽기/쓰기 정책 (인증 구현 시 업데이트 필요)
CREATE POLICY "Allow public read customs_declarations" ON public.customs_declarations FOR SELECT USING (true);
CREATE POLICY "Allow public insert customs_declarations" ON public.customs_declarations FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update customs_declarations" ON public.customs_declarations FOR UPDATE USING (true);
CREATE POLICY "Allow public delete customs_declarations" ON public.customs_declarations FOR DELETE USING (true);

CREATE POLICY "Allow public read agents" ON public.agents FOR SELECT USING (true);
CREATE POLICY "Allow public insert agents" ON public.agents FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update agents" ON public.agents FOR UPDATE USING (true);
CREATE POLICY "Allow public delete agents" ON public.agents FOR DELETE USING (true);

CREATE POLICY "Allow public read automation_rules" ON public.automation_rules FOR SELECT USING (true);
CREATE POLICY "Allow public insert automation_rules" ON public.automation_rules FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update automation_rules" ON public.automation_rules FOR UPDATE USING (true);
CREATE POLICY "Allow public delete automation_rules" ON public.automation_rules FOR DELETE USING (true);

CREATE POLICY "Allow public read system_logs" ON public.system_logs FOR SELECT USING (true);
CREATE POLICY "Allow public insert system_logs" ON public.system_logs FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read system_settings" ON public.system_settings FOR SELECT USING (true);
CREATE POLICY "Allow public update system_settings" ON public.system_settings FOR UPDATE USING (true);

CREATE POLICY "Allow public read processing_history" ON public.processing_history FOR SELECT USING (true);
CREATE POLICY "Allow public insert processing_history" ON public.processing_history FOR INSERT WITH CHECK (true);

-- search_path 수정
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;