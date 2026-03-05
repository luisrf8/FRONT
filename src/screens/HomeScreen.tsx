import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import BottomNav from '../components/BottomNav';
import ProductCard from '../components/ProductCard';
import { COLORS, TYPOGRAPHY } from '../components/theme';
import { APP_LOGO, CATEGORY_ICONS } from '../assets';
import { getProducts } from '../services/productService';
import { Product, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getProducts();
        setProducts(response.slice(0, 4));
      } catch {
        setError('No se pudieron cargar los productos');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  const thirdProductImage = products[2]?.image;
  const heroImageSource =
    typeof thirdProductImage === 'string'
      ? { uri: thirdProductImage }
      : thirdProductImage;

  return (
    <View style={styles.page}>
      <View style={styles.container}>
        <View style={styles.topHeader}>
          <Image source={APP_LOGO} style={styles.logo} resizeMode="contain" />
          <View style={styles.headerActions}>
            <View style={styles.headerActionButton}>
              <Text style={styles.headerActionIcon}>🔔</Text>
              <View style={styles.dot} />
            </View>
            <View style={styles.headerActionButton}>
              <Text style={styles.headerActionIcon}>🔔</Text>
              <View style={styles.dot} />
            </View>
          </View>
        </View>

        <View style={styles.searchRow}>
          <TextInput style={styles.searchInput} placeholder="Enviar or enal" placeholderTextColor={COLORS.textSecondary} />
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationText}>📍 Enviar a: No.801A, Calle Wall, USA</Text>
        </View>

        <View style={styles.categoryRow}>
          {[
            { key: 'muebles', label: 'Muebles', source: CATEGORY_ICONS.muebles },
            { key: 'moda', label: 'Moda', source: CATEGORY_ICONS.moda },
            { key: 'salud', label: 'Salud', source: CATEGORY_ICONS.salud },
            { key: 'estetica', label: 'Estética', source: CATEGORY_ICONS.estetica },
          ].map((item) => (
            <View key={item.key} style={styles.categoryItem}>
              <View style={styles.categoryIconWrap}>
                <Image source={item.source} style={styles.categoryIcon} resizeMode="contain" />
              </View>
              <Text style={styles.categoryLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.heroCard}>
          <View>
            <Text style={styles.heroTitle}>Nuevas Llegadas</Text>
            <Pressable style={styles.heroButton}>
              <Text style={styles.heroButtonText}>Compra ahora</Text>
            </Pressable>
          </View>
          {heroImageSource ? <Image source={heroImageSource} style={styles.heroImage} /> : null}
        </View>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Ofertas Flash</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            />
          )}
        />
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
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingTop: 14,
  },
  topHeader: {
    height: 55,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  logo: {
    width: 160,
    height: 40,
    marginTop: 4,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerActionButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    backgroundColor: COLORS.background,
  },
  headerActionIcon: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
  },
  dot: {
    position: 'absolute',
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.danger,
    top: 6,
    right: 6,
  },
  searchRow: {
    marginTop: 10,
  },
  searchInput: {
    height: 55,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  locationRow: {
    marginTop: 8,
  },
  locationText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  categoryRow: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryItem: {
    alignItems: 'center',
    width: '24%',
  },
  categoryIconWrap: {
    width: 65,
    height: 65,
    borderRadius: 33,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    backgroundColor: COLORS.background,
  },
  categoryIcon: {
    width: 60,
    height: 60,
  },
  categoryLabel: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
  },
  heroCard: {
    marginTop: 10,
    backgroundColor: '#1A1A1A',
    borderRadius: 14,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.background,
  },
  heroButton: {
    marginTop: 10,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  heroButtonText: {
    ...TYPOGRAPHY.small,
    color: COLORS.background,
  },
  heroImage: {
    width: 92,
    height: 86,
    borderRadius: 8,
  },
  sectionHead: {
    marginTop: 10,
    marginBottom: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  seeAll: {
    ...TYPOGRAPHY.small,
    color: COLORS.primary,
  },
  row: {
    justifyContent: 'space-between',
  },
  listContent: {
    paddingBottom: 10,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.danger,
  },
});

export default HomeScreen;
