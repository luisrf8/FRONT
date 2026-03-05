import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import BottomNav from '../components/BottomNav';
import { COLORS, TYPOGRAPHY } from '../components/theme';
import TopBar from '../components/TopBar';
import { PRODUCT_IMAGES, THANK_YOU_IMAGE } from '../assets';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderConfirmed'>;

const OrderConfirmedScreen = ({ route, navigation }: Props) => {
  return (
    <View style={styles.page}>
      <View style={styles.container}>
        <TopBar title="Pedido Confirmado" onBack={() => navigation.goBack()} />

        <Image source={THANK_YOU_IMAGE} style={styles.hero} />
        <Text style={styles.title}>Pedido Confirmado</Text>
        <Text style={styles.subtitle}>¡Gracias! tu pedido ha sido realizado con éxito.</Text>
        <Text style={styles.subtitle}>Recibirás una confirmación en tu correo.</Text>
        <Text style={styles.idText}>ID: {route.params.orderId}</Text>

        <Text style={styles.recTitle}>Recomendado para ti</Text>
        <View style={styles.recoRow}>
          <View style={styles.recoCard}>
            <Image source={PRODUCT_IMAGES.p2} style={styles.recoImage} />
            <Text style={styles.recoName}>iPad Pro</Text>
          </View>
          <View style={styles.recoCard}>
            <Image source={PRODUCT_IMAGES.p1} style={styles.recoImage} />
            <Text style={styles.recoName}>Apple Watch</Text>
          </View>
        </View>

        <Pressable
          style={styles.primaryButton}
          onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Home' }] })}
        >
          <Text style={styles.primaryButtonText}>Volver al inicio</Text>
        </Pressable>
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
  hero: {
    width: 86,
    height: 86,
    borderRadius: 43,
    alignSelf: 'center',
    marginTop: 8,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginTop: 8,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 2,
  },
  idText: {
    ...TYPOGRAPHY.small,
    color: COLORS.textPrimary,
    marginTop: 6,
    textAlign: 'center',
  },
  recTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    marginTop: 16,
  },
  recoRow: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  recoCard: {
    width: '48%',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 8,
    backgroundColor: COLORS.surface,
  },
  recoImage: {
    width: '100%',
    height: 80,
    borderRadius: 8,
  },
  recoName: {
    ...TYPOGRAPHY.small,
    color: COLORS.textPrimary,
    marginTop: 6,
  },
  primaryButton: {
    marginTop: 14,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.background,
    fontWeight: '600',
  },
});

export default OrderConfirmedScreen;
