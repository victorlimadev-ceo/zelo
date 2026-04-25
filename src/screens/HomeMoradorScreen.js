import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import {
  Copy,
  Calendar,
  Bell,
} from 'lucide-react-native';
import { useAuth } from '../contexts/AuthContext';
import CardAviso from '../components/CardAviso';
import Card from '../components/Card';
import { COLORS } from '../utils/colors';

// Dados de exemplo para o mural de avisos
const AVISOS_EXEMPLO = [
  {
    id: '1',
    titulo: 'Manutenção da bomba d\'água',
    descricao: 'A bomba d\'água do bloco A passará por manutenção no dia 15/03. O abastecimento será interrompido das 8h às 12h.',
    data: '10/03/2026',
    categoria: 'manutencao',
  },
  {
    id: '2',
    titulo: 'Assembleia Geral Ordinária',
    descricao: 'Convocamos todos os condôminos para a assembleia geral ordinária que será realizada no salão de festas.',
    data: '08/03/2026',
    categoria: 'geral',
  },
  {
    id: '3',
    titulo: 'Festa Junina do Condomínio',
    descricao: 'Participe da nossa festa junina! Teremos comidas típicas, quadrilha e muita diversão para toda família.',
    data: '05/03/2026',
    categoria: 'evento',
  },
];

// Dados de exemplo para reservas
const RESERVAS_EXEMPLO = [
  { id: '1', area: 'Churrasqueira', data: '20/03/2026', status: 'confirmada' },
  { id: '2', area: 'Salão de Festas', data: '28/03/2026', status: 'pendente' },
];

/**
 * Tela Home do Morador (USER) - Mural de avisos, boleto e reservas
 */
export default function HomeMoradorScreen() {
  const { profile } = useAuth();
  const nomeUsuario = profile?.nome || 'Morador';

  const [linhaDigitavel] = useState('23793.38128 60000.000003 00000.000408 1 84340000012500');

  function copiarLinhaDigitavel() {
    Alert.alert('Copiado!', 'Linha digitável copiada para a área de transferência.');
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.saudacao}>Olá, {nomeUsuario} 👋</Text>
          <Text style={styles.subtitulo}>Condomínio Residencial Verde</Text>
        </View>
        <View style={styles.notificacao}>
          <Bell size={24} color={COLORS.textPrimary} />
          <View style={styles.notificacaoBadge} />
        </View>
      </View>

      {/* Card de boleto em destaque */}
      <Card style={styles.cardBoleto}>
        <View style={styles.boletoHeader}>
          <Text style={styles.boletoTitulo}>Próximo Boleto</Text>
          <View style={styles.boletoStatus}>
            <Text style={styles.boletoStatusTexto}>Vence em 5 dias</Text>
          </View>
        </View>
        <Text style={styles.boletoValor}>R$ 450,00</Text>
        <Text style={styles.boletoVencimento}>Vencimento: 25/03/2026</Text>

        <View style={styles.linhaDivisora} />

        <Text style={styles.linhaDigitavelLabel}>Linha Digitável:</Text>
        <Text style={styles.linhaDigitavel} numberOfLines={1}>
          {linhaDigitavel}
        </Text>

        <TouchableOpacity
          style={styles.botaoCopiar}
          onPress={copiarLinhaDigitavel}
          activeOpacity={0.8}
        >
          <Copy size={18} color={COLORS.white} />
          <Text style={styles.botaoCopiarTexto}>Copiar Linha Digitável</Text>
        </TouchableOpacity>
      </Card>

      {/* Minhas Reservas */}
      <View style={styles.secaoHeader}>
        <Text style={styles.secaoTitulo}>Minhas Reservas</Text>
        <TouchableOpacity>
          <Text style={styles.verTodas}>Ver todas</Text>
        </TouchableOpacity>
      </View>

      {RESERVAS_EXEMPLO.map((reserva) => (
        <Card key={reserva.id}>
          <View style={styles.reservaItem}>
            <View style={styles.reservaIcone}>
              <Calendar size={20} color={COLORS.primary} />
            </View>
            <View style={styles.reservaInfo}>
              <Text style={styles.reservaArea}>{reserva.area}</Text>
              <Text style={styles.reservaData}>{reserva.data}</Text>
            </View>
            <View style={[
              styles.reservaStatusBadge,
              { backgroundColor: reserva.status === 'confirmada' ? '#D1FAE5' : '#FEF3C7' }
            ]}>
              <Text style={[
                styles.reservaStatusTexto,
                { color: reserva.status === 'confirmada' ? COLORS.success : COLORS.warning }
              ]}>
                {reserva.status === 'confirmada' ? 'Confirmada' : 'Pendente'}
              </Text>
            </View>
          </View>
        </Card>
      ))}

      {/* Mural de Avisos */}
      <View style={styles.secaoHeader}>
        <Text style={styles.secaoTitulo}>Mural de Avisos</Text>
        <TouchableOpacity>
          <Text style={styles.verTodas}>Ver todos</Text>
        </TouchableOpacity>
      </View>

      {AVISOS_EXEMPLO.map((aviso) => (
        <CardAviso
          key={aviso.id}
          titulo={aviso.titulo}
          descricao={aviso.descricao}
          data={aviso.data}
          categoria={aviso.categoria}
        />
      ))}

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 24,
  },
  saudacao: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  subtitulo: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  notificacao: {
    position: 'relative',
    padding: 8,
  },
  notificacaoBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.danger,
  },
  cardBoleto: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    marginBottom: 20,
  },
  boletoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  boletoTitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  boletoStatus: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  boletoStatusTexto: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.warning,
  },
  boletoValor: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
  },
  boletoVencimento: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  linhaDivisora: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: 16,
  },
  linhaDigitavelLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: 4,
  },
  linhaDigitavel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    marginBottom: 12,
  },
  botaoCopiar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 12,
    gap: 8,
  },
  botaoCopiarTexto: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 14,
  },
  secaoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  secaoTitulo: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  verTodas: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '500',
  },
  reservaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reservaIcone: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  reservaInfo: {
    flex: 1,
  },
  reservaArea: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  reservaData: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  reservaStatusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  reservaStatusTexto: {
    fontSize: 12,
    fontWeight: '600',
  },
  espacoFinal: {
    height: 30,
  },
});
