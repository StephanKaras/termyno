import { supabase } from './supabase';
import { LEGAL_DOCS_VERSION } from './constants';

export async function logConsent(params: {
  userId: string;
  consentType: string;
  granted: boolean;
  version?: string;
}) {
  const { error } = await supabase.from('consent_logs').insert({
    user_id: params.userId,
    consent_type: params.consentType,
    granted: params.granted,
    version: params.version ?? LEGAL_DOCS_VERSION,
  });
  if (error) throw error;
}

export async function requestDataExport(userId: string) {
  const { error } = await supabase.from('data_export_requests').insert({
    user_id: userId,
    status: 'pending',
  });
  if (error) throw error;
}

export async function requestAccountDeletion(userId: string, reason?: string) {
  const { error } = await supabase.from('data_deletion_requests').insert({
    user_id: userId,
    status: 'pending',
    reason: reason ?? null,
  });
  if (error) throw error;
}

export async function getCurrentLegalDocVersion(
  type: string,
  language: string
): Promise<string | null> {
  const { data } = await supabase
    .from('legal_documents')
    .select('version')
    .eq('type', type)
    .eq('language', language)
    .eq('is_current', true)
    .single();
  return data?.version ?? null;
}

export async function getLegalDocument(type: string, language: string): Promise<string | null> {
  const { data } = await supabase
    .from('legal_documents')
    .select('content')
    .eq('type', type)
    .eq('language', language)
    .eq('is_current', true)
    .single();
  return data?.content ?? null;
}
