import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function App(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>LIVE SOCIAL</Text>
          <Text style={styles.title}>Find your live.</Text>
        </View>
        <View style={styles.statusDot} />
      </View>

      <View style={styles.heroCard}>
        <Text style={styles.heroKicker}>FOUNDATION READY</Text>
        <Text style={styles.heroTitle}>Your next conversation is already live.</Text>
        <Text style={styles.heroBody}>
          A calm starting point for live rooms, new connections and shared moments.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Coming next</Text>
      <View style={styles.featureGrid}>
        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>◉</Text>
          <Text style={styles.featureTitle}>Live rooms</Text>
          <Text style={styles.featureBody}>Discover conversations in real time.</Text>
        </View>
        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>✦</Text>
          <Text style={styles.featureTitle}>Your people</Text>
          <Text style={styles.featureBody}>Build a social space that feels like yours.</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Mobile foundation · v0.1.0</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0d0d12',
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 36,
  },
  eyebrow: {
    color: '#a6a2b8',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    color: '#f7f4ff',
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -1,
  },
  statusDot: {
    backgroundColor: '#8ef0b1',
    borderRadius: 7,
    height: 14,
    width: 14,
  },
  heroCard: {
    backgroundColor: '#6c4df6',
    borderRadius: 28,
    minHeight: 260,
    padding: 28,
  },
  heroKicker: {
    color: '#dcd5ff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
    lineHeight: 38,
    marginTop: 42,
  },
  heroBody: {
    color: '#e9e5ff',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 16,
    maxWidth: 300,
  },
  sectionTitle: {
    color: '#f7f4ff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 14,
    marginTop: 30,
  },
  featureGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  featureCard: {
    backgroundColor: '#1a1922',
    borderColor: '#292735',
    borderRadius: 20,
    borderWidth: 1,
    flex: 1,
    minHeight: 150,
    padding: 16,
  },
  featureIcon: {
    color: '#b8aaff',
    fontSize: 22,
    marginBottom: 18,
  },
  featureTitle: {
    color: '#f7f4ff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  featureBody: {
    color: '#a6a2b8',
    fontSize: 13,
    lineHeight: 18,
  },
  footer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 18,
  },
  footerText: {
    color: '#6f6b7d',
    fontSize: 12,
  },
});
