import { Color } from '../common/types';
import { backend } from './backend';

export async function getColors() {
  const { data, error } = await backend()
    .from('colors')
    .select('code, hex_code, name, family, order');

  if (error) {
    throw error;
  }

  return data;
}

export async function createColor(color: Color) {
  const { data, error } = await backend()
    .from('colors')
    .insert([color])
    .select();

  if (error) {
    throw error;
  }

  return data;
}