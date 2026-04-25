import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../services/supabase';
import { getProfile } from '../services/auth';

const AuthContext = createContext({});

/**
 * Provider de autenticacao que gerencia sessao e perfil do usuario
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Busca a sessao atual ao iniciar
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        carregarPerfil(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Observa mudancas no estado de autenticacao
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        if (session?.user) {
          await carregarPerfil(session.user.id);
        } else {
          setProfile(null);
          setLoading(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  /**
   * Carrega o perfil do usuario do banco de dados
   */
  async function carregarPerfil(userId) {
    try {
      const perfil = await getProfile(userId);
      setProfile(perfil);
    } catch (error) {
      console.log('Erro ao carregar perfil:', error.message);
      // Se o perfil nao existe ainda, cria um perfil padrao como USER
      setProfile({
        id: userId,
        role: 'USER',
        nome: session?.user?.user_metadata?.nome || 'Morador',
      });
    } finally {
      setLoading(false);
    }
  }

  const value = {
    session,
    profile,
    loading,
    isAdmin: profile?.role === 'ADMIN',
    isUser: profile?.role === 'USER',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook para acessar o contexto de autenticacao
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}
