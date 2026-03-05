import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Product } from '../types';
import { COLORS, TYPOGRAPHY } from './theme';

type Props = {
  product: Product;
  onPress: () => void;
};

const ProductCard = ({ product, onPress }: Props) => {
  const imageSource = typeof product.image === 'string' ? { uri: product.image } : product.image;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.favorite}>
        <Text style={styles.favoriteText}>♡</Text>
      </View>
      <Image source={imageSource} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 8,
    marginBottom: 10,
    position: 'relative',
  },
  favorite: {
    position: 'absolute',
    top: 6,
    right: 6,
    zIndex: 2,
  },
  favoriteText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  image: {
    width: '100%',
    height: 95,
    borderRadius: 8,
    marginBottom: 6,
  },
  name: {
    ...TYPOGRAPHY.small,
    color: COLORS.textPrimary,
  },
  price: {
    ...TYPOGRAPHY.small,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 1,
  },
});

export default ProductCard;
