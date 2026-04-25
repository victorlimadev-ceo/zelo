import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { Plus, Search, X } from 'lucide-react-native';
import { useAuth } from '../contexts/AuthContext';
import CardAviso from '../components/CardAviso';
import { COLORS } from '../utils/colors';

// Dados de exemplo para o mural de avisos
const AVISOS_INICIAIS = [
  {
    id: '1',
    titulo: 'Manutenção do elevador',
    descricao: 'O elevador do bloco B estará em manutenção preventiva no próximo sábado, das 8h às 14h. Pedimos desculpas pelo transtorno.',
    data: '12/03/2026',
    categoria: 'manutencao',
  },
  {
    id: '2',
    titulo: 'Assembleia Geral Ordinária',
    descricao: 'Convocamos todos os condôminos para a assembleia geral ordinária que será realizada no salão de festas no dia 20/03.',
    data: '10/03/2026',
    categoria: 'geral',
  },
  {
    id: '3',
    titulo: 'Dedetização programada',
    descricao: 'Informamos que a dedetização semestral será realizada nas áreas comuns no dia 18/03. Recomendamos manter portas e janelas fechadas.',
    data: '08/03/2026',
    categoria: 'urgente',
  },
  {
    id: '4',
    titulo: 'Festa do Dia das Crianças',
    descricao: 'Venha participar da festa do Dia das Crianças! Teremos brinquedos infláveis, pipoca e algodão doce na área de lazer.',
    data: '05/03/2026',
    categoria: 'evento',
  },
  {
    id: '5',
    titulo: 'Novo regulamento de piscina',
    descricao: 'Informamos que o novo regulamento de uso da piscina já está em vigor. Consulte a portaria para mais detalhes.',
    data: '01/03/2026',
    categoria: 'geral',
  },
];

/**
 * Tela de Avisos - Mural completo com busca e criacao (admin)
 */
export default function AvisosScreen() {
  const { isAdmin } = useAuth();
  const [avisos] = useState(AVISOS_INICIAIS);
  const [busca, setBusca] = useState('');
  const [modalVisivel, setModalVisivel] = useState(false);
  const [novoTitulo, setNovoTitulo] = useState('');
  const [novaDescricao, setNovaDescricao] = useState('');

  const avisosFiltrados = avisos.filter(
    (aviso) =>
      aviso.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      aviso.descricao.toLowerCase().includes(busca.toLowerCase())
  );

  function handleCriarAviso() {
    if (!novoTitulo || !novaDescricao) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    Alert.alert('Sucesso!', 'Aviso publicado com sucesso no mural.');
    setModalVisivel(false);
    setNovoTitulo('');
    setNovaDescricao('');
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.titulo}>Avisos</Text>
        <Text style={styles.subtitulo}>Mural do condomínio</Text>
      </View>

      {/* Barra de busca */}
      <View style={styles.buscaContainer}>
        <Search size={20} color={COLORS.textMuted} />
        <TextInput
          style={styles.buscaInput}
          placeholder="Buscar avisos..."
          placeholderTextColor={COLORS.textMuted}
          value={busca}
          onChangeText={setBusca}
        />
        {busca.length > 0 && (
          <TouchableOpacity onPress={() => setBusca('')}>
            <X size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Lista de avisos */}
      <ScrollView showsVerticalScrollIndicator={false} style={styles.lista}>
        {avisosFiltrados.length === 0 ? (
          <View style={styles.vazioContainer}>
            <Text style={styles.vazioTexto}>Nenhum aviso encontrado.</Text>
          </View>
        ) : (
          avisosFiltrados.map((aviso) => (
            <CardAviso
              key={aviso.id}
              titulo={aviso.titulo}
              descricao={aviso.descricao}
              data={aviso.data}
              categoria={aviso.categoria}
            />
          ))
        )}
        <View style={styles.espacoFinal} />
      </ScrollView>

      {/* Botao flutuante para criar aviso (apenas admin) */}
      {isAdmin && (
        <TouchableOpacity
          style={styles.fabBotao}
          onPress={() => setModalVisivel(true)}
          activeOpacity={0.8}
        >
          <Plus size={28} color={COLORS.white} />
        </TouchableOpacity>
      )}

      {/* Modal de criacao de aviso */}
      <Modal
        visible={modalVisivel}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>Novo Aviso</Text>
              <TouchableOpacity onPress={() => setModalVisivel(false)}>
                <X size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.modalInput}
              placeholder="Título do aviso"
              placeholderTextColor={COLORS.textMuted}
              value={novoTitulo}
              onChangeText={setNovoTitulo}
            />

            <TextInput
              style={[styles.modalInput, styles.modalTextArea]}
              placeholder="Descrição do aviso..."
              placeholderTextColor={COLORS.textMuted}
              value={novaDescricao}
              onChangeText={setNovaDescricao}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />

            <TouchableOpacity
              style={styles.modalBotao}
              onPress={handleCriarAviso}
              activeOpacity={0.8}
            >
              <Text style={styles.modalBotaoTexto}>Publicar Aviso</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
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
    paddingBottom: 16,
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
  buscaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  buscaInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginLeft: 10,
  },
  lista: {
    flex: 1,
  },
  vazioContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  vazioTexto: {
    fontSize: 16,
    color: COLORS.textMuted,
  },
  fabBotao: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  modalInput: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  modalTextArea: {
    height: 120,
  },
  modalBotao: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  modalBotaoTexto: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  espacoFinal: {
    height: 30,
  },
});
