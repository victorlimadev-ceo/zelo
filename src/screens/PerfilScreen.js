import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import {
  User,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  Bell,
  FileText,
} from 'lucide-react-native';
import { signOut } from '../services/auth';
import { useAuth } from '../contexts/AuthContext';
import Card from '../components/Card';
import { COLORS } from '../utils/colors';

/**
 * Tela de Perfil - Informacoes do usuario e opcoes da conta
 */
export default function PerfilScreen() {
  const { profile, isAdmin } = useAuth();

  async function handleLogout() {
    Alert.alert(
      'Sair',
      'Deseja realmente sair da sua conta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              Alert.alert('Erro', error.message);
            }
          },
        },
      ]
    );
  }

  function ItemMenu({ icone: Icone, titulo, subtitulo, onPress, cor }) {
    return (
      <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.6}>
        <View style={[styles.menuIcone, { backgroundColor: (cor || COLORS.primary) + '15' }]}>
          <Icone size={20} color={cor || COLORS.primary} />
        </View>
        <View style={styles.menuInfo}>
          <Text style={styles.menuTitulo}>{titulo}</Text>
          {subtitulo && <Text style={styles.menuSubtitulo}>{subtitulo}</Text>}
        </View>
        <ChevronRight size={20} color={COLORS.textMuted} />
      </TouchableOpacity>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header do perfil */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarTexto}>
              {(profile?.nome || 'U')[0].toUpperCase()}
            </Text>
          </View>
          <Text style={styles.nome}>{profile?.nome || 'Usuário'}</Text>
          <View style={styles.roleBadge}>
            <Shield size={14} color={COLORS.primary} />
            <Text style={styles.roleTexto}>
              {isAdmin ? 'Síndico' : 'Morador'}
            </Text>
          </View>
        </View>
      </View>

      {/* Menu de opcoes */}
      <Card>
        <ItemMenu
          icone={User}
          titulo="Meus Dados"
          subtitulo="Editar informações pessoais"
          onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento.')}
        />
        <View style={styles.divisor} />
        <ItemMenu
          icone={Bell}
          titulo="Notificações"
          subtitulo="Configurar alertas"
          onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento.')}
        />
        <View style={styles.divisor} />
        <ItemMenu
          icone={FileText}
          titulo="Documentos"
          subtitulo="Regulamento e atas"
          onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento.')}
        />
      </Card>

      <Card>
        <ItemMenu
          icone={Settings}
          titulo="Configurações"
          subtitulo="Preferências do aplicativo"
          onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento.')}
        />
        <View style={styles.divisor} />
        <ItemMenu
          icone={HelpCircle}
          titulo="Ajuda e Suporte"
          subtitulo="FAQ e contato"
          onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento.')}
        />
      </Card>

      {/* Botao de logout */}
      <TouchableOpacity style={styles.botaoLogout} onPress={handleLogout} activeOpacity={0.7}>
        <LogOut size={20} color={COLORS.danger} />
        <Text style={styles.botaoLogoutTexto}>Sair da Conta</Text>
      </TouchableOpacity>

      {/* Versao do app */}
      <Text style={styles.versao}>Zelo v1.0.0</Text>

      <View style={styles.espacoFinal} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 24,
    alignItems: 'center',
  },
  avatarContainer: {
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarTexto: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.white,
  },
  nome: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 4,
  },
  roleTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  menuIcone: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuInfo: {
    flex: 1,
  },
  menuTitulo: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  menuSubtitulo: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  divisor: {
    height: 1,
    backgroundColor: COLORS.divider,
  },
  botaoLogout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    paddingVertical: 14,
    gap: 8,
    marginTop: 8,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  botaoLogoutTexto: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.danger,
  },
  versao: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 20,
  },
  espacoFinal: {
    height: 30,
  },
});
