import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, View, Platform, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // 1. Importar o router

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const router = useRouter(); // 2. Instanciar o router

  return (
    <ThemedView style={{ flex: 1 }}>
      {/* Barra de Login Superior */}
      <SafeAreaView style={styles.topNav}>
        <View style={styles.topNavContent}>
          <ThemedText style={styles.topNavTitle}>Área do Cliente</ThemedText>
          
          {/* 3. Função onPress para navegar para a tela de login */}
          <TouchableOpacity 
            style={styles.loginButton} 
            activeOpacity={0.8}
            onPress={() => router.push('/login')} 
          >
            <Ionicons name="person-circle-outline" size={20} color="#f3b41b" />
            <ThemedText style={styles.loginButtonText}>LOGIN</ThemedText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ParallaxScrollView
        headerBackgroundColor={{ light: '#A1CEDC', dark: '#ffffff' }}
        headerImage={
          <View style={styles.headerContent}>
            <Image
              source={require('@/assets/images/NovaLogo.png')}
              style={styles.logo}
              contentFit="contain"
            />
            <ThemedText style={styles.brandName}>DigitalNet</ThemedText>
            <ThemedText style={styles.brandSubtitle}>A sua internet banda larga</ThemedText>
            <ThemedText style={styles.brandTagline}>Infraestrutura de Alta Performance</ThemedText>
          </View>
        }>
        
        <ThemedView style={styles.heroSection}>
          <ThemedText type="subtitle" style={styles.heroTitle}>Nossa Conexão</ThemedText>
          <ThemedText style={styles.descriptionWhite}>
            A <ThemedText style={styles.highlightYellow}>DIGITAL NET</ThemedText> utiliza tecnologia de fibra óptica de última geração para garantir estabilidade e ultravelocidade. Somos o elo entre você e o mundo digital.
          </ThemedText>
          
          <TouchableOpacity style={styles.heroButton} activeOpacity={0.7}>
            <ThemedText style={styles.heroButtonText}>Conheça nossos Planos</ThemedText>
            <Ionicons name="arrow-forward" size={16} color="#091e56" />
          </TouchableOpacity>
        </ThemedView>

        <ThemedView style={styles.featuresContainer}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>O que este APP oferece:</ThemedText>
          
          <View style={styles.featureRow}>
            <FeatureItem icon="swap-horizontal" title="Intermediação Direta" desc="Resolva pendências e solicitações sem filas." />
            <FeatureItem icon="wifi" title="Gestão de Rede" desc="Acompanhe o status técnico da sua fibra." />
            <FeatureItem icon="shield-checkmark" title="Segurança" desc="Dados e contratos protegidos." />
            <FeatureItem icon="flash" title="Auto-Atendimento" desc="Suporte técnico inteligente." />
          </View>
        </ThemedView>

        <ThemedView style={styles.locationCard}>
          <View style={styles.locationInfo}>
            <View style={styles.iconCircleYellow}>
              <Ionicons name="location" size={20} color="#091e56" />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText type="defaultSemiBold" style={{ color: '#fff' }}>Onde atendemos</ThemedText>
              <ThemedText style={{ color: '#ccc', fontSize: 12 }}>Consulte nossa área de cobertura local.</ThemedText>
            </View>
          </View>
          <TouchableOpacity style={styles.outlineButton}>
            <ThemedText style={styles.outlineButtonText}>Ver Mapa</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        <ThemedView style={styles.footer}>
          <ThemedText style={styles.footerText}>DIGITAL NET - Todos os direitos reservados © 2026</ThemedText>
        </ThemedView>
      </ParallaxScrollView>
    </ThemedView>
  );
}

// ... (Componente FeatureItem e Styles permanecem os mesmos do código anterior)

function FeatureItem({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <View style={styles.featureItem}>
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={26} color="#f3b41b" />
      </View>
      <View style={{ flex: 1 }}>
        <ThemedText type="defaultSemiBold" style={styles.featureTitle}>{title}</ThemedText>
        <ThemedText style={styles.featureDesc}>{desc}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topNav: {
    backgroundColor: '#091e56',
    zIndex: 10,
  },
  topNavContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    height: 60,
  },
  topNavTitle: {
    color: '#fff',
    fontFamily: 'Poppins',
    fontSize: 14,
    fontWeight: '600',
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: '#f3b41b',
  },
  loginButtonText: {
    color: '#f3b41b',
    fontFamily: 'Poppins',
    fontWeight: 'bold',
    fontSize: 12,
  },
  headerContent: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent', 
    paddingTop: 30,
  },
  logo: {
    width: 160,
    height: 70,
    marginBottom: 10,
  },
  brandName: {
    color: '#091e56',
    fontSize: 28,
    fontFamily: 'Poppins',
    fontWeight: '900',
    textAlign: 'center',
  },
  brandSubtitle: {
    color: '#091e56',
    fontSize: 16,
    fontFamily: 'Poppins',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 2,
  },
  brandTagline: {
    color: '#091e56',
    fontSize: 10,
    fontFamily: 'Poppins',
    textTransform: 'uppercase',
    marginTop: 8,
    letterSpacing: 1,
    opacity: 0.8,
  },
  heroSection: {
    backgroundColor: '#091e56',
    padding: 24,
    borderRadius: 24,
    marginTop: -30,
    marginHorizontal: 4,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  heroTitle: {
    color: '#f3b41b',
    fontFamily: 'Poppins',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  descriptionWhite: {
    color: '#FFFFFF',
    fontFamily: 'Poppins',
    fontSize: 15,
    lineHeight: 24,
  },
  highlightYellow: {
    color: '#f3b41b',
    fontWeight: 'bold',
    fontFamily: 'Poppins',
  },
  heroButton: {
    backgroundColor: '#f3b41b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
    gap: 8,
  },
  heroButtonText: {
    color: '#091e56',
    fontWeight: 'bold',
    fontFamily: 'Poppins',
    fontSize: 15,
  },
  featuresContainer: {
    marginTop: 30,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontFamily: 'Poppins',
    color: '#091e56',
    marginBottom: 16,
    fontSize: 18,
    fontWeight: 'bold',
  },
  featureRow: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
      android: { elevation: 3 },
    }),
  },
  iconBox: {
    backgroundColor: '#091e56',
    padding: 12,
    borderRadius: 14,
  },
  featureTitle: {
    color: '#091e56',
    fontSize: 16,
    fontFamily: 'Poppins',
    fontWeight: '600',
  },
  featureDesc: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
    fontFamily: 'Poppins',
  },
  locationCard: {
    backgroundColor: '#091e56',
    marginVertical: 32,
    padding: 20,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  iconCircleYellow: {
    backgroundColor: '#f3b41b',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#f3b41b',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  outlineButtonText: {
    color: '#f3b41b',
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'Poppins',
  },
  footer: {
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 10,
    color: '#999',
    fontFamily: 'Poppins',
  },
});