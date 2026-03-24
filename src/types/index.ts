export interface Profile {
  id: string;
  phone_number: string;
  full_name: string;
  profile_picture: string;
  user_level: 'Beginner' | 'Professional' | 'Expert';
  points: number;
  created_at: string;
  updated_at: string;
}

export interface Device {
  id: string;
  name: string;
  category: string;
  manufacturer: string;
  image_url: string;
  short_description: string;
  overview: string;
  technical_specs: Record<string, unknown>;
  created_at: string;
}

export interface DeviceDetails {
  id: string;
  device_id: string;
  common_faults: Fault[];
  repairs_maintenance: MaintenanceItem[];
  problems_troubleshooting: TroubleshootingItem[];
  technical_info: Record<string, unknown>;
}

export interface Fault {
  id: string;
  title: string;
  description: string;
  symptoms: string[];
  causes: string[];
}

export interface MaintenanceItem {
  id: string;
  title: string;
  description: string;
  steps: string[];
  tools_required: string[];
  safety_warnings: string[];
}

export interface TroubleshootingItem {
  id: string;
  problem: string;
  possible_causes: string[];
  solutions: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Video {
  id: string;
  user_id: string;
  device_id: string | null;
  video_url: string;
  thumbnail_url: string;
  title: string;
  description: string;
  likes_count: number;
  views_count: number;
  created_at: string;
  user?: Profile;
}

export interface Question {
  id: string;
  user_id: string;
  device_id: string | null;
  title: string;
  content: string;
  images: string[];
  answers_count: number;
  created_at: string;
  user?: Profile;
  device?: Device;
}

export interface Answer {
  id: string;
  question_id: string;
  user_id: string;
  content: string;
  images: string[];
  is_accepted: boolean;
  created_at: string;
  user?: Profile;
}

export interface MarketplaceItem {
  id: string;
  admin_id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  status: 'active' | 'sold';
  created_at: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
