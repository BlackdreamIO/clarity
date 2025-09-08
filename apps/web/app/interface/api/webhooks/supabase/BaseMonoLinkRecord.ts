
export interface ISupabaseWebhookMonoLinkRecord {
    id: string;
    url: string;
    tags: string[];
    title: string;
    user_id: string;
    synced_at: string | null;
    created_at: string;
    section_id: string;
    updated_at: string;
    view_count: number;
    sync_status: 'synced' | 'pending' | 'failed';
}