import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { COLORS, TYPOGRAPHY } from '../components/theme';
import TopBar from '../components/TopBar';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { createOrder } from '../services/orderService';
import { getProductById } from '../services/productService';
import { Product, RootStackParamList, ShippingMethod } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

const SHIPPING_COST: Record<ShippingMethod, number> = {
  standard: 10,
  express: 10,
};

const CheckoutScreen = ({ route, navigation }: Props) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const shippingMethod: ShippingMethod = 'standard';
  const [coupon, setCoupon] = useState('');
  const quantity = route.params.quantity ?? 1;
  const { token } = useAuth();
  const { addOrder } = useOrders();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getProductById(route.params.productId);
        setProduct(response);
      } catch {
        setError('No se pudo cargar el checkout');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [route.params.productId]);

  const summary = useMemo(() => {
    if (!product) {
      return null;
    }

    const subtotal = product.price * quantity;
    const shipping = SHIPPING_COST[shippingMethod];
    const discount = coupon.trim().toUpperCase() === 'DESCUENTO5' ? 5 : 0;
    const total = Math.max(subtotal + shipping - discount, 0);

    return { subtotal, shipping, discount, total };
  }, [coupon, product, quantity, shippingMethod]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!product || error || !summary) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error || 'Producto inválido'}</Text>
      </View>
    );
  }

  if (!token) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Necesitas iniciar sesión para comprar</Text>
        <Pressable
          style={({ pressed }) => [styles.primaryButton, styles.authButton, pressed && styles.primaryButtonPressed]}
          onPress={() => navigation.navigate('Login', { redirectProductId: product.id })}
        >
          <Text style={styles.primaryButtonText}>Iniciar sesión</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.primaryButton, styles.authButton, styles.secondaryButton, pressed && styles.secondaryButtonPressed]}
          onPress={() => navigation.navigate('Register', { redirectProductId: product.id })}
        >
          <Text style={styles.secondaryButtonText}>Crear cuenta</Text>
        </Pressable>
      </View>
    );
  }

  const productImageSource = typeof product.image === 'string' ? { uri: product.image } : product.image;

  const handleConfirm = async () => {
    try {
      setSubmitting(true);
      setError(null);
      const order = await createOrder({
        productId: product.id,
        productName: product.name,
        quantity,
        price: product.price,
        shippingMethod,
        discount: summary.discount,
        total: summary.total,
      });

      addOrder(order);
      navigation.replace('OrderConfirmed', { orderId: order.id });
    } catch {
      setError('No se pudo confirmar el pedido');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <TopBar title="Comprar sección" onBack={() => navigation.goBack()} />

      <View style={styles.addressCard}>
        <Text style={styles.addressTitle}>Enirega address</Text>
        <Text style={styles.addressText}>No.801A, Calle Wall, USA</Text>
        <Text style={styles.addressText}>Call (+1) 202 555 0118</Text>
      </View>

      <View style={styles.card}>
        <Image source={productImageSource} style={styles.productImage} />
        <View style={styles.productInfo}>
          <Text style={styles.itemText}>{product.name}</Text>
          <Text style={styles.itemSub}>Space grey colour</Text>
          <Text style={styles.priceText}>${product.price.toFixed(2)}</Text>
        </View>
        <Text style={styles.qty}>QTY:{quantity}</Text>
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Select Shipping</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>
      <View style={styles.optionCard}>
        <View>
          <Text style={styles.optionTitle}>Fedex</Text>
          <Text style={styles.optionSub}>Estimado por 3op- More</Text>
        </View>
        <Text style={styles.optionPrice}>${summary.shipping.toFixed(2)}</Text>
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Promo Code</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>
      <View style={styles.promoCard}>
        <TextInput
          style={styles.input}
          placeholder="Descuento5"
          autoCapitalize="characters"
          value={coupon}
          onChangeText={setCoupon}
        />
        <Text style={styles.discountValue}>-${summary.discount.toFixed(2)}</Text>
      </View>

      <View style={styles.totalBox}>
        <View style={styles.totalRow}>
          <Text style={styles.itemText}>Total</Text>
          <Text style={styles.totalText}>${summary.total.toFixed(2)}</Text>
        </View>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Pressable
        style={({ pressed }) => [
          styles.primaryButton,
          (pressed || submitting) && styles.primaryButtonPressed,
          submitting && styles.primaryButtonDisabled,
        ]}
        disabled={submitting}
        onPress={handleConfirm}
      >
        {submitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryButtonText}>Confirmar Pedido</Text>}
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 16,
    gap: 8,
    paddingBottom: 24,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
  },
  addressCard: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 12,
    gap: 3,
  },
  addressTitle: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
  },
  addressText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  sectionTitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    marginTop: 8,
    fontWeight: '600',
  },
  sectionRow: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAll: {
    ...TYPOGRAPHY.small,
    color: COLORS.primary,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
    gap: 10,
  },
  productImage: {
    width: 54,
    height: 54,
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
  },
  itemText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  itemSub: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  priceText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    marginTop: 4,
  },
  qty: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  optionCard: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  optionTitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  optionSub: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  optionPrice: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  promoCard: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 10,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    flex: 1,
    color: COLORS.textPrimary,
    ...TYPOGRAPHY.body,
  },
  discountValue: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  totalBox: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalText: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
  },
  primaryButton: {
    marginTop: 6,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.background,
    fontWeight: '600',
  },
  authButton: {
    width: '100%',
  },
  secondaryButton: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.primary,
    width: '100%',
  },
  secondaryButtonPressed: {
    backgroundColor: COLORS.surface,
  },
  secondaryButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    fontWeight: '600',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.danger,
  },
});

export default CheckoutScreen;
