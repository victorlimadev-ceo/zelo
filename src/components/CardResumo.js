import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/colors';

/**
 * Card de resumo financeiro usado no Dashboard do Sindico
 */
export default function CardResumo({ titulo, valor, icone: Icone, cor, corFundo }) {
  return (
    <View style={[styles.card, { borderLeftColor: cor }]}>
      <View style={styles.header}>
        <View style={[styles.iconeContainer, { backgroundColor: corFundo || COLORS.primarySoft }]}>
          {Icone && <Icone size={20} color={cor} />}
        </View>
      </View>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={[styles.valor, { color: cor }]}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    width: '31%',
    borderLeftWidth: 3,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    marginBottom: 8,
  },
  iconeContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 4,
    fontWeight: '500',
  },
  valor: {
    fontSize: 18,
    fontWeight: '700',
  },
});
