import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Clock } from 'lucide-react-native';
import { COLORS } from '../utils/colors';
import Card from './Card';

/**
 * Card de aviso para o mural de avisos do morador
 */
export default function CardAviso({ titulo, descricao, data, categoria }) {
  const corCategoria = {
    urgente: COLORS.danger,
    manutencao: COLORS.warning,
    geral: COLORS.info,
    evento: COLORS.success,
  };

  return (
    <Card>
      <View style={styles.header}>
        <View style={[
          styles.badge,
          { backgroundColor: (corCategoria[categoria] || COLORS.info) + '20' }
        ]}>
          <Text style={[
            styles.badgeTexto,
            { color: corCategoria[categoria] || COLORS.info }
          ]}>
            {categoria ? categoria.toUpperCase() : 'GERAL'}
          </Text>
        </View>
        <View style={styles.dataContainer}>
          <Clock size={12} color={COLORS.textMuted} />
          <Text style={styles.data}>{data}</Text>
        </View>
      </View>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.descricao} numberOfLines={3}>
        {descricao}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeTexto: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  dataContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  data: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  titulo: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  descricao: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});
