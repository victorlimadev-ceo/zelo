import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { COLORS } from '../utils/colors';

/**
 * Botao de acao rapida usado no Dashboard do Sindico
 */
export default function BotaoAcao({ icone: Icone, titulo, onPress, cor }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.iconeContainer, { backgroundColor: cor || COLORS.primarySoft }]}>
        {Icone && <Icone size={24} color={COLORS.primary} />}
      </View>
      <Text style={styles.titulo} numberOfLines={2}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    alignItems: 'center',
    width: '30%',
    marginBottom: 16,
  },
  iconeContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  titulo: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
});
