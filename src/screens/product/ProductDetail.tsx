import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import BackIcon from '../../assets/svg/back';
import LikeIcon from '../../assets/svg/like';

import { addToCart, removeFromCart } from '../../redux/slices/cartSlice';
import { RootState } from '../../redux/store';
import colors from '../../utils/colors';
import strings from '../../utils/strings';

const ProductDetail = ({ route, navigation }: any) => {
  const { item } = route.params;
  const [expanded, setExpanded] = useState(false);

  const dispatch = useDispatch();

  const cartItems = useSelector((state: RootState) => state.cart.items);

  const itemCount = cartItems.filter((cartItem) => cartItem.id === item.id).length;

  const isInCart = itemCount > 0;

  const handleCartAction = () => {
    if (isInCart) {
      dispatch(removeFromCart(item.id));
    } else {
      dispatch(addToCart(item));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.topButton}>
          <BackIcon />
        </TouchableOpacity>

        <TouchableOpacity style={styles.topButton}>
          <LikeIcon width={24} height={24} color='#fff' />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageWrapper}>
          <Image source={{ uri: item.image }} style={styles.mainImage} />
        </View>

        <View style={styles.thumbnailRow}>
          {[1, 2, 3, 4].map((_, index) => (
            <View key={index} style={styles.thumbnailBox}>
              <Image source={{ uri: item.image }} style={styles.thumbnail} />
            </View>
          ))}
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.brand}>{item.category}</Text>
            <Text style={styles.price}>${item.price}</Text>
          </View>

          <Text style={styles.title}>{item.title}</Text>

          <Text style={styles.description} numberOfLines={expanded ? undefined : 2}>
            {item.description}
          </Text>

          <TouchableOpacity onPress={() => setExpanded(!expanded)}>
            <Text style={styles.readMore}>{expanded ? strings.readLess : strings.readMore}</Text>
          </TouchableOpacity>

          <View style={styles.ratingRow}>
            <Text style={styles.star}>
              {'★'.repeat(Math.round(item.rating.rate))}
              {'☆'.repeat(5 - Math.round(item.rating.rate))}
            </Text>
            <Text style={styles.review}>({item.rating?.count})</Text>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.cartButton} onPress={handleCartAction}>
        <Text style={styles.cartText}>
          {isInCart ? `${strings.removeFromCart} (${itemCount})` : strings.addToCart}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    position: 'absolute',
    width: '100%',
    zIndex: 10,
  },
  topButton: {
    padding: 8,
    borderRadius: 20,
  },
  imageWrapper: {
    backgroundColor: colors.black,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingVertical: 30,
    alignItems: 'center',
  },
  mainImage: {
    width: '85%',
    height: 220,
    resizeMode: 'contain',
  },
  thumbnailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 15,
  },
  thumbnailBox: {
    width: 60,
    height: 60,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.lightBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnail: {
    width: 45,
    height: 45,
    resizeMode: 'contain',
  },
  content: {
    padding: 20,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    fontSize: 18,
    fontWeight: '700',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
  },
  title: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    marginTop: 10,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  readMore: {
    marginTop: 5,
    fontWeight: '600',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  star: {
    color: colors.gold,
    fontSize: 16,
  },
  review: {
    marginLeft: 6,
    color: colors.textSecondary,
  },
  cartButton: {
    backgroundColor: colors.black,
    paddingVertical: 18,
    margin: 20,
    borderRadius: 30,
    alignItems: 'center',
  },
  cartText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
});

export default ProductDetail;
