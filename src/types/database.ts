export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          phone_number: string;
          full_name: string;
          profile_picture: string;
          user_level: string;
          points: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          phone_number: string;
          full_name: string;
          profile_picture?: string;
          user_level?: string;
          points?: number;
        };
        Update: {
          full_name?: string;
          profile_picture?: string;
          user_level?: string;
          points?: number;
        };
      };
      devices: {
        Row: {
          id: string;
          name: string;
          category: string;
          manufacturer: string;
          image_url: string;
          short_description: string;
          overview: string;
          technical_specs: Record<string, unknown>;
          created_at: string;
        };
        Insert: {
          name: string;
          category: string;
          manufacturer?: string;
          image_url?: string;
          short_description?: string;
          overview?: string;
          technical_specs?: Record<string, unknown>;
        };
        Update: {
          name?: string;
          category?: string;
          manufacturer?: string;
          image_url?: string;
          short_description?: string;
          overview?: string;
          technical_specs?: Record<string, unknown>;
        };
      };
      device_details: {
        Row: {
          id: string;
          device_id: string;
          common_faults: unknown[];
          repairs_maintenance: unknown[];
          problems_troubleshooting: unknown[];
          technical_info: Record<string, unknown>;
        };
      };
      videos: {
        Row: {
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
        };
      };
      questions: {
        Row: {
          id: string;
          user_id: string;
          device_id: string | null;
          title: string;
          content: string;
          images: string[];
          answers_count: number;
          created_at: string;
        };
      };
      answers: {
        Row: {
          id: string;
          question_id: string;
          user_id: string;
          content: string;
          images: string[];
          is_accepted: boolean;
          created_at: string;
        };
      };
      marketplace_items: {
        Row: {
          id: string;
          admin_id: string;
          title: string;
          description: string;
          price: number;
          images: string[];
          category: string;
          status: string;
          created_at: string;
        };
      };
      bookmarks: {
        Row: {
          user_id: string;
          device_id: string;
          created_at: string;
        };
      };
      user_notes: {
        Row: {
          id: string;
          user_id: string;
          device_id: string;
          content: string;
          created_at: string;
          updated_at: string;
        };
      };
    };
  };
}
