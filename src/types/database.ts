export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          avatar_url: string | null;
          bio: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          username: string;
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string;
        };
        Update: {
          username?: string;
          avatar_url?: string | null;
          bio?: string | null;
        };
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string;
          movie_id: number;
          user_id: string;
          title: string;
          content: string;
          rating: number;
          contains_spoiler: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          movie_id: number;
          user_id: string;
          title: string;
          content: string;
          rating: number;
          contains_spoiler?: boolean;
          created_at?: string;
        };
        Update: {
          title?: string;
          content?: string;
          rating?: number;
          contains_spoiler?: boolean;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
