import { backend } from './backend';

export async function getNotes() {
  const { data, error } = await backend()
    .from('notes')
    .select('id, body, created_at');

  if (error) {
    throw error;
  }

  return data;
}

export async function createNote(body) {
  const { data, error } = await backend()
    .from('notes')
    .insert([{ body }])
    .select();

  if (error) {
    throw error;
  }

  return data;
}