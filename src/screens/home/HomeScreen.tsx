import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
  Button,
} from 'react-native';
import SearchBar from '../../compoments/common/SearchBar';
import ProductCard from '../../compoments/common/ProductCard';
import colors from '../../utils/colors';
import strings from '../../utils/strings';
import { PRICE_RANGE_OPTIONS, RATING_OPTIONS, DEFAULT_PRICE_RANGE, DEFAULT_MIN_RATING } from '../../utils/constant';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import ArrowIcon from '../../assets/svg/arrowUp';
import FilterIcon from '../../assets/svg/filter';
import SideMenu from '../../assets/svg/sideMenu';
import { fetchProductsThunk } from '../../redux/thunk/productThunks';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const { products, loading } = useSelector((state: RootState) => state.products);

  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const limit = 10;
  const [displayedProducts, setDisplayedProducts] = useState(products);
  const [priceRange, setPriceRange] = useState(DEFAULT_PRICE_RANGE);
  const [minRating, setMinRating] = useState(DEFAULT_MIN_RATING);
  const [tempPriceRange, setTempPriceRange] = useState(priceRange);
  const [tempMinRating, setTempMinRating] = useState(minRating);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  
  const cartItems = useSelector((state: RootState) => state.cart.items);

  useEffect(() => {
    dispatch(fetchProductsThunk());
  }, []);
  useEffect(() => {
    let filtered = products;

    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    filtered = filtered.filter((p) => p.price >= priceRange.min && p.price <= priceRange.max);

    if (minRating > 0) {
      filtered = filtered.filter((p) => p.rating.rate >= minRating);
    }

    setDisplayedProducts(filtered.slice(0, page * limit));
  }, [products, searchQuery, priceRange, minRating, page]);

  const clearFilters = () => {
    setTempPriceRange(DEFAULT_PRICE_RANGE);
    setTempMinRating(DEFAULT_MIN_RATING);
  };

  const applyFilters = () => {
    setPriceRange(tempPriceRange);
    setMinRating(tempMinRating);
    setPage(1);
    setFilterModalVisible(false);
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size='large' color={colors.primary} />
      </View>
    );
  }
  
  const cartItemCount = cartItems.length;

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      <View style={styles.topRow}>
        <SideMenu />
        <SearchBar
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text);
            setPage(1);
          }}
          style={styles.searchBar}
        />
        <TouchableOpacity style={styles.cartButton} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.cartText}>{strings.cart} ({cartItemCount})</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>{strings.sneakers}</Text>
          <Text style={styles.subtitle}>{displayedProducts.length} {strings.productsFound}</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <ArrowIcon />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton} onPress={() => setFilterModalVisible(true)}>
            <FilterIcon />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={displayedProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => <ProductCard item={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onEndReached={() => {
          if (displayedProducts.length < products.length) {
            setPage((prev) => prev + 1);
          }
        }}
        onEndReachedThreshold={0.5}
      />

      <Modal transparent visible={filterModalVisible} animationType='slide'>
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>{strings.filterProducts}</Text>
            <Text style={styles.filterLabel}>{strings.priceRange}</Text>
            <View style={styles.filterOptions}>
              {PRICE_RANGE_OPTIONS.map((item) => (
                <TouchableOpacity
                  key={item.label}
                  style={[
                    styles.optionButton,
                    tempPriceRange.min === item.range.min &&
                      tempPriceRange.max === item.range.max &&
                      styles.optionSelected,
                  ]}
                  onPress={() => setTempPriceRange(item.range)}
                >
                  <Text style={styles.optionText}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.filterLabel}>{strings.minimumRating}</Text>
            <View style={styles.filterOptions}>
              {RATING_OPTIONS.map((r) => (
                <TouchableOpacity
                  key={r}
                  style={[styles.optionButton, tempMinRating === r && styles.optionSelected]}
                  onPress={() => setTempMinRating(r)}
                >
                  <Text style={styles.optionText}>★ {r}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity onPress={clearFilters}>
                <Text style={styles.clearText}>{strings.clear}</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={applyFilters}>
                <Text style={styles.applyText}>{strings.apply}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  searchBar: {
    flex: 1,
    marginLeft: 10,
  },
  cartButton: {
    marginLeft: 16,
  },
  cartText: {
    color: colors.primary,
    fontWeight: '700',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  headerLeft: { flex: 1 },
  headerRight: { flexDirection: 'row' },
  iconButton: { marginLeft: 16 },
  title: { fontSize: 26, fontWeight: '700' },
  subtitle: { color: colors.textSecondary, marginTop: 4 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  listContent: {
    paddingBottom: 20,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: colors.modalOverlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  filterLabel: { fontSize: 16, fontWeight: '600', marginTop: 10 },
  filterOptions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  optionButton: {
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  optionSelected: {
    borderColor: colors.primary,
  },
  optionText: {
    fontSize: 14,
    color: colors.darkGray,
  },
  applyButton: {
    marginTop: 20,
    alignSelf: 'flex-end',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 30,
    marginTop: 20,
  },
  clearText: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  applyText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '700',
  },
});

export default HomeScreen;
