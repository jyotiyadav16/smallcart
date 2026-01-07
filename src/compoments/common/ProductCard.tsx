import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../../utils/colors'
import { useNavigation } from '@react-navigation/native';
import LikeIcon from '../../assets/svg/like.svg';



const ProductCard = ({ item }: any) => {
  const navigation = useNavigation<any>();

  return (
    <TouchableOpacity style={styles.card}
    onPress={() =>
  navigation.navigate('ProductDetail', { item })
}
>
 <TouchableOpacity style={styles.heart}> 
      < LikeIcon/>
      </TouchableOpacity>
      <Image source={{ uri: item.image }}
        style={styles.image} />
      <Text style={styles.brand}>{item.brand}</Text>
      <Text numberOfLines={2} style={styles.name}>
        {item.title}
      </Text>
      <Text style={styles.price}>${item.price}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.card,
    margin: 8,
    borderRadius: 16,
    padding: 12,
  },
  heart: {
    position: 'absolute',
    right: 12,
    top: 12,
    zIndex: 1,
  },
  image: {
     width: 100,         
  height: 100,
  resizeMode: 'contain', 
  marginVertical: 10,
  },
  brand: {
    fontSize: 14,
    fontWeight: '600',
  },
  name: {
    fontSize: 12,
    color: colors.textSecondary,
    marginVertical: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
  },
});

export default ProductCard;
