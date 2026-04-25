import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  Wallet,
  AlertTriangle,
  Clock,
  Megaphone,
  Receipt,
  FileText,
} from 'lucide-react-native';
import { BarChart } from 'react-native-chart-kit';
import { useAuth } from '../contexts/AuthContext';
import CardResumo from '../components/CardResumo';
import BotaoAcao from '../components/BotaoAcao';
import Card from '../components/Card';
import { COLORS } from '../utils/colors';

const larguraTela = Dimensions.get('window').width;

/**
 * Dashboard do Sindico (ADMIN) - Resumo financeiro, grafico e acoes rapidas
 */
export default function DashboardAdminScreen() {
  const { profile } = useAuth();
  const nomeUsuario = profile?.nome || 'Síndico';

  // Dados de exemplo para o grafico
  const dadosGrafico = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    datasets: [
      {
        data: [4500, 5200, 4800, 5100, 4900, 5300],
        color: () => COLORS.primary,
      },
      {
        data: [3200, 3800, 3500, 4100, 3600, 3900],
        color: () => COLORS.danger,
      },
    ],
    legend: ['Entradas', 'Saídas'],
  };

  const configGrafico = {
    backgroundColor: COLORS.card,
    backgroundGradientFrom: COLORS.card,
    backgroundGradientTo: COLORS.card,
    decimalCount: 0,
    color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`,
    labelColor: () => COLORS.textSecondary,
    style: { borderRadius: 16 },
    propsForBackgroundLines: {
      strokeDasharray: '',
      stroke: COLORS.divider,
    },
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header com saudacao */}
      <View style={styles.header}>
        <View>
          <Text style={styles.saudacao}>Olá, {nomeUsuario} 👋</Text>
          <Text style={styles.subtitulo}>Painel de gestão</Text>
        </View>
        <View style={styles.badgeSindico}>
          <Text style={styles.badgeTexto}>Síndico</Text>
        </View>
      </View>

      {/* Cards de resumo financeiro */}
      <Text style={styles.secaoTitulo}>Resumo Financeiro</Text>
      <View style={styles.resumoContainer}>
        <CardResumo
          titulo="Saldo"
          valor="R$ 12.450"
          icone={Wallet}
          cor={COLORS.success}
          corFundo="#D1FAE5"
        />
        <CardResumo
          titulo="Inadimplência"
          valor="R$ 3.200"
          icone={AlertTriangle}
          cor={COLORS.danger}
          corFundo="#FEE2E2"
        />
        <CardResumo
          titulo="Pendências"
          valor="5"
          icone={Clock}
          cor={COLORS.warning}
          corFundo="#FEF3C7"
        />
      </View>

      {/* Grafico de Entradas vs Saidas */}
      <Text style={styles.secaoTitulo}>Entradas vs Saídas</Text>
      <Card>
        <BarChart
          data={dadosGrafico}
          width={larguraTela - 80}
          height={200}
          chartConfig={configGrafico}
          fromZero
          showBarTops={false}
          withInnerLines
          style={styles.grafico}
        />
      </Card>

      {/* Acoes rapidas */}
      <Text style={styles.secaoTitulo}>Ações Rápidas</Text>
      <View style={styles.acoesContainer}>
        <BotaoAcao
          icone={Megaphone}
          titulo="Novo Aviso"
          onPress={() => {}}
          cor={COLORS.primarySoft}
        />
        <BotaoAcao
          icone={Receipt}
          titulo="Lançar Despesa"
          onPress={() => {}}
          cor="#FEF3C7"
        />
        <BotaoAcao
          icone={FileText}
          titulo="Relatórios"
          onPress={() => {}}
          cor="#DBEAFE"
        />
      </View>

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
  badgeSindico: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeTexto: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 13,
  },
  secaoTitulo: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 12,
    marginTop: 8,
  },
  resumoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  grafico: {
    borderRadius: 16,
    marginLeft: -16,
  },
  acoesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  espacoFinal: {
    height: 30,
  },
});
