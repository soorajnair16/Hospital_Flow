export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: string;
  is_active: boolean;
}

export interface Appointment {
  id: string;
  department_id: string;
  scheduled_at: string;
  status: string;
  token: string;
  instructions?: string;
}

export interface QueueStatus {
  department_id: string;
  department_name: string;
  current_token: number;
  queued_count: number;
  average_wait_seconds: number;
  priority_buffer: number;
  updated_at: string;
}

export interface LiveQueueResponse {
  queues: QueueStatus[];
  alerts: string[];
}

export interface DashboardSummary {
  total_patients: number;
  active_appointments: number;
  average_wait: number;
  occupancy_rate: number;
  department_load: Array<{department_name: string; active_queue: number; occupancy: number; wait_minutes: number}>;
}
