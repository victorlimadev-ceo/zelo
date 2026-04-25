import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { signIn, signUp } from '../services/auth';
import { COLORS } from '../utils/colors';

/**
 * Tela de Login - Autenticacao via email/senha com Supabase
 */
export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [modoRegistro, setModoRegistro] = useState(false);
  const [nome, setNome] = useState('');

  async function handleLogin() {
    if (!email || !senha) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    setCarregando(true);
    try {
      if (modoRegistro) {
        await signUp(email, senha, nome);
        Alert.alert(
          'Cadastro realizado!',
          'Verifique seu email para confirmar o cadastro.'
        );
      } else {
        await signIn(email, senha);
      }
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo e titulo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.subtitulo}>
            Gestão Inteligente e Humanizada
          </Text>
        </View>

        {/* Formulario */}
        <View style={styles.formContainer}>
          <Text style={styles.titulo}>
            {modoRegistro ? 'Criar Conta' : 'Bem-vindo de volta'}
          </Text>
          <Text style={styles.descricao}>
            {modoRegistro
              ? 'Preencha os dados para se cadastrar'
              : 'Faça login para acessar seu condomínio'}
          </Text>

          {/* Campo nome (apenas no registro) */}
          {modoRegistro && (
            <View style={styles.inputContainer}>
              <View style={styles.inputIcone}>
                <Mail size={20} color={COLORS.textMuted} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Seu nome completo"
                placeholderTextColor={COLORS.textMuted}
                value={nome}
                onChangeText={setNome}
                autoCapitalize="words"
              />
            </View>
          )}

          {/* Campo email */}
          <View style={styles.inputContainer}>
            <View style={styles.inputIcone}>
              <Mail size={20} color={COLORS.textMuted} />
            </View>
            <TextInput
              style={styles.input}
              placeholder="Seu email"
              placeholderTextColor={COLORS.textMuted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Campo senha */}
          <View style={styles.inputContainer}>
            <View style={styles.inputIcone}>
              <Lock size={20} color={COLORS.textMuted} />
            </View>
            <TextInput
              style={styles.input}
              placeholder="Sua senha"
              placeholderTextColor={COLORS.textMuted}
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!mostrarSenha}
            />
            <TouchableOpacity
              style={styles.olhoBtn}
              onPress={() => setMostrarSenha(!mostrarSenha)}
            >
              {mostrarSenha
                ? <EyeOff size={20} color={COLORS.textMuted} />
                : <Eye size={20} color={COLORS.textMuted} />
              }
            </TouchableOpacity>
          </View>

          {/* Botao de login */}
          <TouchableOpacity
            style={[styles.botao, carregando && styles.botaoDesabilitado]}
            onPress={handleLogin}
            disabled={carregando}
            activeOpacity={0.8}
          >
            {carregando ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.botaoTexto}>
                {modoRegistro ? 'Cadastrar' : 'Entrar'}
              </Text>
            )}
          </TouchableOpacity>

          {/* Link para alternar entre login e registro */}
          <TouchableOpacity
            style={styles.linkContainer}
            onPress={() => setModoRegistro(!modoRegistro)}
          >
            <Text style={styles.linkTexto}>
              {modoRegistro
                ? 'Já tem uma conta? '
                : 'Não tem uma conta? '}
            </Text>
            <Text style={styles.linkDestaque}>
              {modoRegistro ? 'Faça login' : 'Cadastre-se'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 200,
    height: 100,
  },
  subtitulo: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 8,
  },
  formContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 24,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  descricao: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  inputIcone: {
    padding: 14,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
    paddingVertical: 14,
  },
  olhoBtn: {
    padding: 14,
  },
  botao: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  botaoDesabilitado: {
    opacity: 0.7,
  },
  botaoTexto: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  linkTexto: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  linkDestaque: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
