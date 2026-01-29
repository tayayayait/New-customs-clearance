export interface CustomsDeclaration {
  id: string;
  declaration_number: string;
  declaration_type: 'import' | 'export';
  status: 'pending' | 'processing' | 'completed' | 'rejected';
  
  // 신고인 정보
  declarant_name: string | null;
  declarant_business_number: string | null;
  declarant_address: string | null;
  
  // 납세 의무자 정보
  taxpayer_name: string | null;
  taxpayer_business_number: string | null;
  taxpayer_address: string | null;
  
  // 물품 정보
  hs_code: string | null;
  product_name: string | null;
  origin_country: string | null;
  quantity: number | null;
  unit: string | null;
  weight_kg: number | null;
  
  // 금액 정보
  currency: string | null;
  declared_value: number | null;
  exchange_rate: number | null;
  krw_value: number | null;
  
  // 세금 정보
  customs_duty: number | null;
  vat: number | null;
  special_tax: number | null;
  total_tax: number | null;
  
  // 운송 정보
  transport_type: 'air' | 'sea' | 'land' | null;
  bl_number: string | null;
  vessel_name: string | null;
  departure_port: string | null;
  arrival_port: string | null;
  arrival_date: string | null;
  
  // XML 원본 데이터
  original_xml: string | null;
  
  // 메타데이터
  created_at: string;
  updated_at: string;
  processed_at: string | null;
  processed_by: string | null;
}

export interface Agent {
  id: string;
  name: string;
  description: string | null;
  agent_type: 'classifier' | 'validator' | 'processor' | 'notifier';
  status: 'active' | 'inactive' | 'error';
  config: Record<string, unknown>;
  total_processed: number;
  success_count: number;
  error_count: number;
  avg_processing_time_ms: number;
  created_at: string;
  updated_at: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  description: string | null;
  agent_id: string | null;
  trigger_condition: Record<string, unknown>;
  action_type: 'auto_approve' | 'flag_review' | 'send_notification' | 'reject';
  action_config: Record<string, unknown>;
  priority: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SystemLog {
  id: string;
  log_level: 'debug' | 'info' | 'warn' | 'error' | 'critical';
  category: 'agent' | 'declaration' | 'system' | 'automation';
  message: string;
  details: Record<string, unknown> | null;
  declaration_id: string | null;
  agent_id: string | null;
  created_at: string;
}

export interface SystemSetting {
  id: string;
  setting_key: string;
  setting_value: unknown;
  description: string | null;
  category: 'general' | 'agent' | 'notification' | 'integration';
  created_at: string;
  updated_at: string;
}

export interface ProcessingHistory {
  id: string;
  declaration_id: string;
  agent_id: string | null;
  action_type: string;
  previous_status: string | null;
  new_status: string | null;
  notes: string | null;
  created_at: string;
}

// 대시보드 통계 타입
export interface DashboardStats {
  totalDeclarations: number;
  pendingCount: number;
  processingCount: number;
  completedCount: number;
  rejectedCount: number;
  todayCount: number;
  monthlyCount: number;
  avgProcessingTimeStr: string;
  successRate: number;
  totalTaxAmount?: number;
  schemaMissing?: boolean;
}

export type UserRole = 'admin' | 'manager' | 'viewer';

export interface UserProfile {
  id: string;
  email: string | null;
  role: UserRole;
  full_name: string | null;
  created_at: string;
  updated_at: string;
}
