import { supabase } from './supabase';

/**
 * Realiza o login do usuario com email e senha
 */
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

/**
 * Registra um novo usuario com email e senha
 */
export async function signUp(email, password, nome) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { nome },
    },
  });
  if (error) throw error;
  return data;
}

/**
 * Realiza o logout do usuario
 */
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

/**
 * Busca o perfil do usuario logado incluindo a role (ADMIN/USER)
 */
export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error) throw error;
  return data;
}

/**
 * Observa mudancas no estado de autenticacao
 */
export function onAuthStateChange(callback) {
  return supabase.auth.onAuthStateChange(callback);
}
