// Generated from public table definitions in 202612220001_initial_schema.sql.
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Optional extends keyof Row, Relationships> = {
  Row: Row;
  Insert: Omit<Row, Optional> & Partial<Pick<Row, Optional>>;
  Update: Partial<Row>;
  Relationships: Relationships;
};

export type Database = {
  public: {
    Tables: {
      admin_profiles: Table<{
          user_id: string;
          role: string;
          display_name: string | null;
          created_at: string;
      }, 'display_name' | 'created_at', []>;
      product_tracks: Table<{
          id: string;
          slug: string;
          name_i18n: Json;
          description_i18n: Json;
          icon_name: string;
          status: string;
          sort_order: number;
          created_at: string;
          updated_at: string;
      }, 'id' | 'status' | 'sort_order' | 'created_at' | 'updated_at', []>;
      media_assets: Table<{
          id: string;
          r2_key: string;
          public_url: string;
          mime_type: string;
          size_bytes: number;
          width: number | null;
          height: number | null;
          alt_text_i18n: Json;
          uploaded_by: string | null;
          created_at: string;
      }, 'id' | 'width' | 'height' | 'alt_text_i18n' | 'uploaded_by' | 'created_at', []>;
      design_trends: Table<{
          id: string;
          slug: string;
          title_i18n: Json;
          summary_i18n: Json;
          description_i18n: Json;
          style_category: string;
          website_types: string[];
          color_mood: string;
          complexity: string;
          preview_media_id: string | null;
          gallery_media_ids: string[];
          design_tokens: Json;
          prompt_pack: Json;
          dos_and_donts_i18n: Json;
          reference_url: string | null;
          is_featured: boolean;
          status: string;
          sort_order: number;
          created_at: string;
          updated_at: string;
      }, 'id' | 'website_types' | 'preview_media_id' | 'gallery_media_ids' | 'dos_and_donts_i18n' | 'reference_url' | 'is_featured' | 'status' | 'sort_order' | 'created_at' | 'updated_at', [
          { foreignKeyName: 'design_trends_preview_media_id_fkey'; columns: ['preview_media_id']; isOneToOne: false; referencedRelation: 'media_assets'; referencedColumns: ['id'] }
      ]>;
      hosting_providers: Table<{
          id: string;
          slug: string;
          name: string;
          category: string;
          tagline_i18n: Json;
          pricing_tier: string;
          free_tier_limits_i18n: Json;
          starting_price_usd: number;
          supports_ssr: boolean;
          supports_db: boolean;
          setup_difficulty: number;
          best_for_project_types: string[];
          recommender_tags: string[];
          pros_i18n: Json;
          cons_i18n: Json;
          docs_url: string;
          status: string;
          sort_order: number;
          created_at: string;
          updated_at: string;
      }, 'id' | 'starting_price_usd' | 'supports_ssr' | 'supports_db' | 'best_for_project_types' | 'recommender_tags' | 'status' | 'sort_order' | 'created_at' | 'updated_at', []>;
      deploy_playbooks: Table<{
          id: string;
          track_id: string;
          slug: string;
          stage_key: string;
          title_i18n: Json;
          summary_i18n: Json;
          steps_i18n: Json;
          checklist_items_i18n: Json;
          sort_order: number;
          status: string;
          created_at: string;
          updated_at: string;
      }, 'id' | 'sort_order' | 'status' | 'created_at' | 'updated_at', [
          { foreignKeyName: 'deploy_playbooks_track_id_fkey'; columns: ['track_id']; isOneToOne: false; referencedRelation: 'product_tracks'; referencedColumns: ['id'] }
      ]>;
      prompt_snippets: Table<{
          id: string;
          slug: string;
          title_i18n: Json;
          description_i18n: Json;
          category: string;
          content: string;
          file_name: string | null;
          target_tools: string[];
          tags: string[];
          status: string;
          sort_order: number;
          created_at: string;
          updated_at: string;
      }, 'id' | 'file_name' | 'target_tools' | 'tags' | 'status' | 'sort_order' | 'created_at' | 'updated_at', []>;
      design_trend_tracks: Table<{
          design_trend_id: string;
          track_id: string;
      }, never, [
          { foreignKeyName: 'design_trend_tracks_design_trend_id_fkey'; columns: ['design_trend_id']; isOneToOne: false; referencedRelation: 'design_trends'; referencedColumns: ['id'] },
          { foreignKeyName: 'design_trend_tracks_track_id_fkey'; columns: ['track_id']; isOneToOne: false; referencedRelation: 'product_tracks'; referencedColumns: ['id'] }
      ]>;
      hosting_provider_tracks: Table<{
          hosting_provider_id: string;
          track_id: string;
      }, never, [
          { foreignKeyName: 'hosting_provider_tracks_hosting_provider_id_fkey'; columns: ['hosting_provider_id']; isOneToOne: false; referencedRelation: 'hosting_providers'; referencedColumns: ['id'] },
          { foreignKeyName: 'hosting_provider_tracks_track_id_fkey'; columns: ['track_id']; isOneToOne: false; referencedRelation: 'product_tracks'; referencedColumns: ['id'] }
      ]>;
      prompt_snippet_tracks: Table<{
          prompt_snippet_id: string;
          track_id: string;
      }, never, [
          { foreignKeyName: 'prompt_snippet_tracks_prompt_snippet_id_fkey'; columns: ['prompt_snippet_id']; isOneToOne: false; referencedRelation: 'prompt_snippets'; referencedColumns: ['id'] },
          { foreignKeyName: 'prompt_snippet_tracks_track_id_fkey'; columns: ['track_id']; isOneToOne: false; referencedRelation: 'product_tracks'; referencedColumns: ['id'] }
      ]>;
    };
    Views: Record<never, never>;
    Functions: Record<never, never>;
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
};

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];
export type TablesInsert<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert'];
export type TablesUpdate<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update'];
