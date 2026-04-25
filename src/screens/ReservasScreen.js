import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  FlatList,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { MapPin, Check, X } from 'lucide-react-native';
import Card from '../components/Card';
import { COLORS } from '../utils/colors';

// Areas disponiveis para reserva
const AREAS = [
  { id: '1', nome: 'Churrasqueira', descricao: 'Capacidade: 30 pessoas', icone: '🍖' },
  { id: '2', nome: 'Salão de Festas', descricao: 'Capacidade: 80 pessoas', icone: '🎉' },
  { id: '3', nome: 'Quadra Esportiva', descricao: 'Disponível 6h-22h', icone: '⚽' },
  { id: '4', nome: 'Piscina', descricao: 'Horário: 8h-20h', icone: '🏊' },
];

// Datas ja reservadas (exemplo)
const DATAS_OCUPADAS = {
  '2026-03-20': { marked: true, dotColor: COLORS.danger },
  '2026-03-25': { marked: true, dotColor: COLORS.danger },
  '2026-03-28': { marked: true, dotColor: COLORS.warning },
};

/**
 * Tela de Reservas - Calendario funcional com selecao de areas
 */
export default function ReservasScreen() {
  const [dataSelecionada, setDataSelecionada] = useState('');
  const [areaSelecionada, setAreaSelecionada] = useState(null);

  function handleSelecionarData(dia) {
    // Verifica se a data ja esta ocupada
    if (DATAS_OCUPADAS[dia.dateString]) {
      Alert.alert(
        'Data Indisponível',
        'Esta data já possui uma reserva. Por favor, selecione outra data.'
      );
      return;
    }
    setDataSelecionada(dia.dateString);
  }

  function handleSelecionarArea(area) {
    setAreaSelecionada(area);
  }

  function handleConfirmarReserva() {
    if (!dataSelecionada) {
      Alert.alert('Atenção', 'Por favor, selecione uma data.');
      return;
    }
    if (!areaSelecionada) {
      Alert.alert('Atenção', 'Por favor, selecione uma área.');
      return;
    }

    Alert.alert(
      'Confirmar Reserva',
      `Deseja reservar ${areaSelecionada.nome} para ${formatarData(dataSelecionada)}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: () => {
            Alert.alert('Sucesso!', 'Sua reserva foi enviada para aprovação do síndico.');
            setDataSelecionada('');
            setAreaSelecionada(null);
          },
        },
      ]
    );
  }

  function formatarData(data) {
    const partes = data.split('-');
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }

  // Combina datas ocupadas com a data selecionada
  const datasCalendario = {
    ...DATAS_OCUPADAS,
    ...(dataSelecionada && {
      [dataSelecionada]: {
        selected: true,
        selectedColor: COLORS.primary,
        selectedTextColor: COLORS.white,
      },
    }),
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.titulo}>Reservas</Text>
        <Text style={styles.subtitulo}>Reserve áreas comuns do condomínio</Text>
      </View>

      {/* Calendario */}
      <Card>
        <Text style={styles.secaoTitulo}>Selecione a Data</Text>
        <Calendar
          markedDates={datasCalendario}
          onDayPress={handleSelecionarData}
          minDate={new Date().toISOString().split('T')[0]}
          theme={{
            backgroundColor: COLORS.card,
            calendarBackground: COLORS.card,
            textSectionTitleColor: COLORS.textSecondary,
            selectedDayBackgroundColor: COLORS.primary,
            selectedDayTextColor: COLORS.white,
            todayTextColor: COLORS.primary,
            dayTextColor: COLORS.textPrimary,
            textDisabledColor: COLORS.textMuted,
            dotColor: COLORS.primary,
            arrowColor: COLORS.primary,
            monthTextColor: COLORS.textPrimary,
            textMonthFontWeight: '600',
            textDayFontSize: 14,
            textMonthFontSize: 16,
          }}
        />
        <View style={styles.legendaContainer}>
          <View style={styles.legendaItem}>
            <View style={[styles.legendaDot, { backgroundColor: COLORS.danger }]} />
            <Text style={styles.legendaTexto}>Ocupado</Text>
          </View>
          <View style={styles.legendaItem}>
            <View style={[styles.legendaDot, { backgroundColor: COLORS.warning }]} />
            <Text style={styles.legendaTexto}>Parcial</Text>
          </View>
          <View style={styles.legendaItem}>
            <View style={[styles.legendaDot, { backgroundColor: COLORS.primary }]} />
            <Text style={styles.legendaTexto}>Selecionado</Text>
          </View>
        </View>
      </Card>

      {/* Lista de areas */}
      <Text style={styles.secaoTituloFora}>Selecione a Área</Text>
      {AREAS.map((area) => (
        <TouchableOpacity
          key={area.id}
          onPress={() => handleSelecionarArea(area)}
          activeOpacity={0.7}
        >
          <Card style={[
            styles.areaCard,
            areaSelecionada?.id === area.id && styles.areaCardSelecionada,
          ]}>
            <View style={styles.areaItem}>
              <Text style={styles.areaIcone}>{area.icone}</Text>
              <View style={styles.areaInfo}>
                <Text style={styles.areaNome}>{area.nome}</Text>
                <Text style={styles.areaDescricao}>{area.descricao}</Text>
              </View>
              {areaSelecionada?.id === area.id && (
                <View style={styles.checkContainer}>
                  <Check size={20} color={COLORS.white} />
                </View>
              )}
            </View>
          </Card>
        </TouchableOpacity>
      ))}

      {/* Botao de confirmar */}
      <TouchableOpacity
        style={[
          styles.botaoConfirmar,
          (!dataSelecionada || !areaSelecionada) && styles.botaoDesabilitado,
        ]}
        onPress={handleConfirmarReserva}
        disabled={!dataSelecionada || !areaSelecionada}
        activeOpacity={0.8}
      >
        <Text style={styles.botaoConfirmarTexto}>Solicitar Reserva</Text>
      </TouchableOpacity>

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
    paddingBottom: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  subtitulo: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  secaoTitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  secaoTituloFora: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 12,
    marginTop: 8,
  },
  legendaContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  legendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendaDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendaTexto: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  areaCard: {
    marginBottom: 8,
  },
  areaCardSelecionada: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  areaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  areaIcone: {
    fontSize: 32,
    marginRight: 14,
  },
  areaInfo: {
    flex: 1,
  },
  areaNome: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  areaDescricao: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  checkContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoConfirmar: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  botaoDesabilitado: {
    opacity: 0.5,
  },
  botaoConfirmarTexto: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  espacoFinal: {
    height: 30,
  },
});
