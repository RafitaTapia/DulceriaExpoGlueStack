import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';

export default function ProductCard({product}){
  return (
    <View style={styles.card} accessibilityRole="button" accessibilityLabel={product?.name}>
      <Image source={require('../assets/images/product-placeholder.png')} style={styles.img} />
      <Text numberOfLines={1} style={styles.title}>{product?.name}</Text>
      <Text style={styles.price}>${product?.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card:{width:160,margin:8,borderRadius:8,backgroundColor:'#fff',padding:8,elevation:2},
  img:{width:'100%',height:90,backgroundColor:'#eee',borderRadius:6},
  title:{fontSize:14,fontWeight:'600',marginTop:8},
  price:{marginTop:6,fontWeight:'700'}
});
