import { StyleSheet, TextInput, TouchableOpacity, View, Platform, SafeAreaView } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function LoginScreen() {
    const router = useRouter();
    const [secureText, setSecureText] = useState(true);

    return (
        <ThemedView style={{ flex: 1 }}>
            {/* Barra Superior de Navegação */}
            <SafeAreaView style={styles.topNav}>
                <View style={styles.topNavContent}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="chevron-back" size={24} color="#f3b41b" />
                        <ThemedText style={styles.topNavTitle}>Voltar</ThemedText>
                    </TouchableOpacity>
                    <ThemedText style={styles.topNavTitle}>Acesso Restrito</ThemedText>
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

                {/* Card de Boas-vindas */}
                <ThemedView style={styles.heroSection}>
                    <ThemedText type="subtitle" style={styles.heroTitle}>Área do Assinante</ThemedText>
                    <ThemedText style={styles.descriptionWhite}>
                        Digite suas credenciais para gerenciar seus planos, boletos e suporte da <ThemedText style={styles.highlightYellow}>DIGITAL NET</ThemedText>.
                    </ThemedText>
                </ThemedView>

                {/* Formulário de Login */}
                <ThemedView style={styles.formContainer}>
                    <ThemedText style={styles.formTitle}>Acesse sua conta</ThemedText>

                    {/* Campo CPF/CNPJ */}
                    <View style={styles.inputGroup}>
                        <ThemedText style={styles.label}>CPF ou CNPJ</ThemedText>
                        <View style={styles.inputWrapper}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="document-text" size={20} color="#091e56" />
                            </View>
                            <TextInput
                                placeholder="000.000.000-00"
                                placeholderTextColor="#A0A0A0"
                                style={styles.input}
                                keyboardType="numeric"
                                selectionColor="#f3b41b"
                            />
                        </View>
                    </View>

                    {/* Campo Senha */}
                    <View style={styles.inputGroup}>
                        <ThemedText style={styles.label}>Senha de acesso</ThemedText>
                        <View style={styles.inputWrapper}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="lock-closed" size={20} color="#091e56" />
                            </View>
                            <TextInput
                                placeholder="Digite sua senha"
                                placeholderTextColor="#A0A0A0"
                                style={styles.input}
                                secureTextEntry={secureText}
                                selectionColor="#f3b41b"
                            />
                            {/* Ícone de visualizar senha DENTRO do input wrapper */}
                            <TouchableOpacity 
                                style={styles.eyeIconContainer} 
                                onPress={() => setSecureText(!secureText)}
                                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                            >
                                <Ionicons 
                                    name={secureText ? "eye-off-outline" : "eye-outline"} 
                                    size={22} 
                                    color="#999" 
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.forgotPassContainer}>
                        <ThemedText style={styles.forgotPassText}>Esqueceu sua senha?</ThemedText>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.heroButton} activeOpacity={0.8}>
                        <ThemedText style={styles.heroButtonText}>ENTRAR</ThemedText>
                        <Ionicons name="log-in-outline" size={22} color="#091e56" />
                    </TouchableOpacity>

                </ThemedView>

                <ThemedView style={styles.footer}>
                    <ThemedText style={styles.footerText}>DIGITAL NET - Todos os direitos reservados © 2026</ThemedText>
                </ThemedView>
            </ParallaxScrollView>
        </ThemedView>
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
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    topNavTitle: {
        color: '#fff',
        fontFamily: 'Poppins',
        fontSize: 14,
        fontWeight: '600',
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
        marginHorizontal: 16,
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
    },
    formContainer: {
        padding: 24,
        gap: 15,
    },
    formTitle: {
        fontSize: 20,
        fontFamily: 'Poppins',
        color: '#091e56',
        fontWeight: 'bold',
        marginBottom: 5,
    },
    inputGroup: {
        marginBottom: 5,
    },
    label: {
        color: '#091e56',
        fontFamily: 'Poppins',
        fontWeight: '600',
        fontSize: 13,
        marginBottom: 8,
        marginLeft: 4,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 16,
        height: 60,
        borderWidth: 1,
        borderColor: '#E8E8E8',
        paddingRight: 15, // Espaço para o ícone do olho
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.08,
                shadowRadius: 10,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    iconContainer: {
        width: 45,
        height: 45,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F0F2F5',
        borderRadius: 12,
        marginLeft: 8, // Pequeno recuo interno
    },
    input: {
        flex: 1,
        fontFamily: 'Poppins',
        fontSize: 15,
        color: '#091e56',
        paddingHorizontal: 12,
        height: '100%',
    },
    eyeIconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    forgotPassContainer: {
        alignSelf: 'flex-end',
        marginTop: -5,
    },
    forgotPassText: {
        color: '#091e56',
        fontFamily: 'Poppins',
        fontSize: 12,
        fontWeight: '600',
        textDecorationLine: 'underline',
    },
    heroButton: {
        backgroundColor: '#f3b41b',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
        borderRadius: 16,
        marginTop: 15,
        gap: 10,
        elevation: 6,
        shadowColor: '#f3b41b',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    heroButtonText: {
        color: '#091e56',
        fontWeight: '800',
        fontFamily: 'Poppins',
        fontSize: 16,
        letterSpacing: 1,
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