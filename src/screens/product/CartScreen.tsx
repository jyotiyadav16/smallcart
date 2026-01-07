import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { RootState } from '../../redux/store';
import { removeFromCart } from '../../redux/slices/cartSlice';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../../utils/colors';
import strings from '../../utils/strings';

const CartScreen = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state: RootState) => state.cart.items);

  const groupedItems = cartItems.reduce((acc: any, item: any) => {
    if (!acc[item.id]) {
      acc[item.id] = { ...item, quantity: 1 };
    } else {
      acc[item.id].quantity += 1;
    }
    return acc;
  }, {});

  const cartList = Object.values(groupedItems);

  if (cartList.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{strings.yourCartIsEmpty}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      <FlatList
        data={cartList}
        keyExtractor={(item: any) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.info}>
              <Text numberOfLines={2} style={styles.title}>
                {item.title}
              </Text>
              <Text style={styles.price}>${item.price}</Text>
              <Text style={styles.qty}>{strings.qty} {item.quantity}</Text>
            </View>

            <TouchableOpacity onPress={() => dispatch(removeFromCart(item.id))}>
              <Text style={styles.remove}>{strings.remove}</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  listContent: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: colors.card,
  },
  image: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  price: {
    marginTop: 4,
    fontWeight: '700',
  },
  qty: {
    marginTop: 4,
    color: colors.textSecondary,
  },
  remove: {
    color: colors.error,
    fontWeight: '600',
  },
});

export default CartScreen;
