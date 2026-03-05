import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { COLORS, TYPOGRAPHY } from '../components/theme';
import TopBar from '../components/TopBar';
import { getProductById } from '../services/productService';
import { Product, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

const ProductDetailScreen = ({ route, navigation }: Props) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getProductById(route.params.productId);
        setProduct(response);
        setSelectedColor(response.colors[0] || '');
      } catch {
        setError('No se pudo cargar el producto');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [route.params.productId]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!product || error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error || 'Producto no encontrado'}</Text>
      </View>
    );
  }

  const imageSource = typeof product.image === 'string' ? { uri: product.image } : product.image;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TopBar title="Product Detail" onBack={() => navigation.goBack()} rightLabel="↗" />

      <View style={styles.imageWrap}>
        <Image source={imageSource} style={styles.image} />
      </View>

      <View style={styles.dotRow}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
        <Text style={styles.pageIndicator}>1/3</Text>
      </View>

      <Text style={styles.name}>{product.name}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.oldPrice}>$120.55</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <Text style={styles.favorite}>♡</Text>
      </View>
      <Text style={styles.sectionTitle}>Description</Text>
      <Text style={styles.description}>{product.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>

      <View style={styles.colorRow2}>
        {product.colors.slice(0, 3).map((color) => {
          const active = selectedColor === color;
          return (
            <Pressable
              key={color}
              style={[styles.colorCircle, active && styles.colorCircleActive]}
              onPress={() => setSelectedColor(color)}
            />
          );
        })}
        <Text style={styles.colorLabel}>{selectedColor || 'Espacio Gris'}</Text>
      </View>

      <View style={styles.actionRow}>
        <Pressable style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Agregar al Carrito</Text>
        </Pressable>

        <Pressable
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Checkout', { productId: product.id, quantity: 1 })}
        >
          <Text style={styles.primaryButtonText}>Comprar ahora</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
    paddingBottom: 22,
  },
  imageWrap: {
    alignItems: 'center',
    marginTop: 4,
  },
  image: {
    width: 220,
    height: 220,
    borderRadius: 12,
  },
  dotRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
  },
  dotActive: {
    backgroundColor: COLORS.primary,
  },
  pageIndicator: {
    marginLeft: 8,
    ...TYPOGRAPHY.small,
    color: COLORS.primary,
  },
  name: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    marginTop: 10,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  favorite: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginLeft: 'auto',
  },
  oldPrice: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textDecorationLine: 'line-through',
  },
  price: {
    ...TYPOGRAPHY.h2,
    color: '#404040',
  },
  description: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    marginTop: 12,
  },
  colorRow2: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  colorCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  colorCircleActive: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  colorLabel: {
    ...TYPOGRAPHY.small,
    color: COLORS.textPrimary,
  },
  actionRow: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 8,
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    ...TYPOGRAPHY.small,
    color: COLORS.primary,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    ...TYPOGRAPHY.small,
    color: COLORS.background,
    fontWeight: '600',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.danger,
  },
});

export default ProductDetailScreen;
