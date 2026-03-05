import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import BottomNav from '../components/BottomNav';
import { COLORS, TYPOGRAPHY } from '../components/theme';
import TopBar from '../components/TopBar';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/authService';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen = ({ route, navigation }: Props) => {
  const { setAuth } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Correo y contraseña son obligatorios');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await loginUser({ email: email.trim(), password });
      await setAuth(response.token, response.user);

      const redirectProductId = route.params?.redirectProductId;
      if (redirectProductId) {
        navigation.replace('Checkout', { productId: redirectProductId, quantity: 1 });
      } else {
        navigation.replace('Home');
      }
    } catch {
      setError('No se pudo iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.page}>
      <View style={styles.container}>
        <TopBar title="Iniciar sesión" onBack={() => navigation.goBack()} />
        <View style={styles.formBlock}>
          <Text style={styles.inputTitle}>Correo electrónico</Text>
          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            placeholderTextColor={COLORS.textSecondary}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text style={styles.inputTitle}>Contraseña</Text>
          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            placeholderTextColor={COLORS.textSecondary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Pressable style={styles.primaryButton} onPress={onSubmit} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryButtonText}>Iniciar sesión</Text>}
          </Pressable>

          <View style={styles.linksRow}>
            <Text style={styles.linkMuted}>¿Olvidaste tu contraseña?</Text>
            <Text style={styles.link}>Iniciar sesión</Text>
          </View>

          <Pressable onPress={() => navigation.replace('Register', route.params)}>
            <Text style={[styles.link, styles.registerLink]}>Registrarme</Text>
          </Pressable>
        </View>
      </View>

      <BottomNav active="inicio" />
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  formBlock: {
    marginTop: 30,
  },
  inputTitle: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
    marginBottom: 6,
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    color: COLORS.textPrimary,
    ...TYPOGRAPHY.body,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonText: {
    ...TYPOGRAPHY.h2,
    color: COLORS.background,
    fontWeight: '600',
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.danger,
  },
  linksRow: {
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
  },
  linkMuted: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
  },
  link: {
    textAlign: 'center',
    ...TYPOGRAPHY.small,
    color: COLORS.primary,
  },
  registerLink: {
    marginTop: 8,
  },
});

export default LoginScreen;
