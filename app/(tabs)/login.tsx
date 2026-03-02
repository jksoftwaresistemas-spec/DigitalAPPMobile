import React, { useState } from 'react';
import { 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  View, 
  Platform, 
  StatusBar,
  KeyboardAvoidingView 
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// Imports de componentes do seu projeto
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function LoginScreen() {
    const router = useRouter();
    const [secureText, setSecureText] = useState(true);

    return (
        <ThemedView style={{ flex: 1 }}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            
            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ParallaxScrollView
                    headerBackgroundColor={{ light: '#D1E8FF', dark: '#ffffff' }}
                    headerImage={
                        <View style={styles.headerContent}>
                            <Image
                                source={require('@/assets/images/NovaLogo.png')}
                                style={styles.logo}
                                contentFit="contain"
                            />
                            <ThemedText style={styles.brandName}>DigitalNet</ThemedText>
                            <View style={{ height: 10 }} />
                            <ThemedText style={styles.brandSubtitle}>A sua internet banda larga</ThemedText>
                            <ThemedText style={styles.brandTagline}>Infraestrutura de Alta Performance</ThemedText>
                        </View>
                    }>

                    {/* Seção Hero Azul com Design de Login Moderno */}
                    <ThemedView style={styles.heroSection}>
                        <View style={styles.modernHeaderIndicator} />
                        
                        <ThemedText style={styles.heroTitle}>Acesse sua conta</ThemedText>
                        <ThemedText style={styles.descriptionWhite}>
                            Bem-vindo à <ThemedText style={styles.highlightYellow}>DIGITAL NET</ThemedText>. Insira seus dados para continuar.
                        </ThemedText>

                        <View style={styles.modernForm}>
                            {/* Campo CPF/CNPJ */}
                            <View style={styles.inputGroup}>
                                <ThemedText style={styles.labelWhite}>Identificação</ThemedText>
                                <View style={styles.modernInputWrapper}>
                                    <Ionicons name="document-text-outline" size={20} color="#f3b41b" style={styles.inputIcon} />
                                    <TextInput
                                        placeholder="CPF ou CNPJ"
                                        placeholderTextColor="rgba(255,255,255,0.4)"
                                        style={styles.modernInput}
                                        keyboardType="numeric"
                                        selectionColor="#f3b41b"
                                    />
                                </View>
                            </View>

                            {/* Campo Senha */}
                            <View style={styles.inputGroup}>
                                <ThemedText style={styles.labelWhite}>Sua Senha</ThemedText>
                                <View style={styles.modernInputWrapper}>
                                    <Ionicons name="lock-closed-outline" size={20} color="#f3b41b" style={styles.inputIcon} />
                                    <TextInput
                                        placeholder="********"
                                        placeholderTextColor="rgba(255,255,255,0.4)"
                                        style={styles.modernInput}
                                        secureTextEntry={secureText}
                                        selectionColor="#f3b41b"
                                    />
                                    <TouchableOpacity 
                                        onPress={() => setSecureText(!secureText)}
                                        style={styles.modernEyeIcon}
                                    >
                                        <Ionicons 
                                            name={secureText ? "eye-off" : "eye"} 
                                            size={20} 
                                            color="#f3b41b" 
                                        />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <TouchableOpacity style={styles.forgotPassContainer}>
                                <ThemedText style={styles.forgotPassTextWhite}>Esqueceu sua senha?</ThemedText>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.modernHeroButton} activeOpacity={0.8}>
                                <ThemedText style={styles.modernHeroButtonText}>ENTRAR NO APP</ThemedText>
                                <View style={styles.buttonIconCircle}>
                                    <Ionicons name="chevron-forward" size={18} color="#091e56" />
                                </View>
                            </TouchableOpacity>
                        </View>
                    </ThemedView>

                    <ThemedView style={styles.footer}>
                        <ThemedText style={styles.footerText}>DIGITAL NET - Todos os direitos reservados © 2026</ThemedText>
                    </ThemedView>
                </ParallaxScrollView>
            </KeyboardAvoidingView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    headerContent: {
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 40,
    },
    logo: {
        width: 160,
        height: 70,
        marginBottom: 10,
    },
    brandName: {
        color: '#091e56',
        fontSize: 28,
        fontFamily: 'PoppinsBlack',
        textAlign: 'center',
    },
    brandSubtitle: {
        color: '#091e56',
        fontSize: 16,
        fontFamily: 'PoppinsSemiBold',
        textAlign: 'center',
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
        padding: 28,
        borderRadius: 32,
        marginTop: -40,
        marginHorizontal: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        elevation: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 15,
    },
    modernHeaderIndicator: {
        width: 40,
        height: 5,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 10,
        alignSelf: 'center',
        marginBottom: 20,
    },
    heroTitle: {
        color: '#f3b41b',
        fontFamily: 'PoppinsBold',
        fontSize: 24,
        marginBottom: 4,
    },
    descriptionWhite: {
        color: '#FFFFFF',
        fontFamily: 'Poppins',
        fontSize: 15,
        lineHeight: 22,
        marginBottom: 10,
    },
    highlightYellow: {
        color: '#f3b41b',
        fontFamily: 'PoppinsBold',
    },
    modernForm: {
        gap: 18,
    },
    inputGroup: {
        marginBottom: 2,
    },
    labelWhite: {
        color: '#FFFFFF',
        fontFamily: 'PoppinsSemiBold',
        fontSize: 13,
        marginBottom: 8,
        marginLeft: 4,
    },
    modernInputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.06)',
        borderRadius: 16,
        height: 58,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 15,
    },
    inputIcon: {
        marginRight: 10,
    },
    modernInput: {
        flex: 1,
        fontFamily: 'Poppins',
        fontSize: 16,
        color: '#fff',
        height: '100%',
    },
    modernEyeIcon: {
        padding: 5,
    },
    forgotPassContainer: {
        alignSelf: 'flex-end',
        marginTop: -5,
    },
    forgotPassTextWhite: {
        color: '#FFFFFF',
        fontFamily: 'PoppinsSemiBold',
        fontSize: 13,
        textDecorationLine: 'underline',
        opacity: 0.9,
    },
    modernHeroButton: {
        backgroundColor: '#f3b41b',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 25,
        paddingRight: 10,
        height: 60,
        borderRadius: 18,
        marginTop: 10,
        elevation: 5,
    },
    modernHeroButtonText: {
        color: '#091e56',
        fontFamily: 'PoppinsBlack',
        fontSize: 16,
    },
    buttonIconCircle: {
        backgroundColor: 'rgba(9, 30, 86, 0.15)',
        width: 38,
        height: 38,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    footer: {
        paddingVertical: 40,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 10,
        color: '#999',
        fontFamily: 'Poppins',
    },
});