import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://uitwkvgrxehlullvptmh.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpdHdrdmdyeGVobHVsbHZwdG1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1OTM2NjYsImV4cCI6MjA5MDE2OTY2Nn0.c-AJZxluKyIgSOLYjYhTr04_Py50HS312Uu3nvXmBnE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const STORAGE_BUCKET = 'images';

export interface UploadResult {
  url: string;
  path: string;
}

export async function uploadImage(file: File): Promise<UploadResult> {
  // Generate a unique filename
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 10);
  const extension = file.name.split('.').pop();
  const fileName = `${timestamp}-${random}.${extension}`;
  const filePath = `uploads/${fileName}`;

  // Upload to Supabase Storage
  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`Upload failed: ${uploadError.message}`);
  }

  // Get the public URL
  const { data: { publicUrl } } = supabase.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(filePath);

  return {
    url: publicUrl,
    path: filePath,
  };
}

export async function deleteImage(path: string): Promise<void> {
  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .remove([path]);

  if (error) {
    throw new Error(`Delete failed: ${error.message}`);
  }
}
