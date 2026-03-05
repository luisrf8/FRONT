import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import BottomNav from '../components/BottomNav';
import { COLORS, TYPOGRAPHY } from '../components/theme';
import TopBar from '../components/TopBar';
import { useAuth } from '../context/AuthContext';
import { registerUser } from '../services/authService';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RegisterScreen = ({ route, navigation }: Props) => {
  const { setAuth } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setError('Todos los campos son obligatorios');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError('Formato de correo inválido');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener mínimo 6 caracteres');
      return;
    }
    if (confirmPassword !== password) {
      setError('Las contraseñas no coinciden');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await registerUser({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      });

      await setAuth(response.token, response.user);

      const redirectProductId = route.params?.redirectProductId;
      if (redirectProductId) {
        navigation.replace('Checkout', { productId: redirectProductId, quantity: 1 });
      } else {
        navigation.replace('Home');
      }
    } catch {
      setError('No se pudo registrar la cuenta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.page}>
      <View style={styles.container}>
        <TopBar title="Crear cuenta" onBack={() => navigation.goBack()} />
        <View style={styles.formBlock}>
          <TextInput style={styles.input} placeholder="Nombre completo" placeholderTextColor={COLORS.textSecondary} value={fullName} onChangeText={setFullName} />
          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            placeholderTextColor={COLORS.textSecondary}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            placeholderTextColor={COLORS.textSecondary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <TextInput
            style={styles.input}
            placeholder="Confirmar contraseña"
            placeholderTextColor={COLORS.textSecondary}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Pressable style={styles.primaryButton} onPress={onSubmit} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryButtonText}>Crear cuenta</Text>}
          </Pressable>

          <Pressable onPress={() => navigation.replace('Login', route.params)}>
            <Text style={styles.link}>¿Ya tienes una cuenta? Iniciar sesión</Text>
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
    marginTop: 24,
    gap: 10,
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
    ...TYPOGRAPHY.small,
    color: COLORS.background,
    fontWeight: '600',
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.danger,
  },
  link: {
    textAlign: 'center',
    ...TYPOGRAPHY.small,
    color: COLORS.primary,
  },
});

export default RegisterScreen;
