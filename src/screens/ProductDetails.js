import React from 'react';
import {View, Text, Image, Button, StyleSheet} from 'react-native';
import productsService from '../services/productsService';

export default function ProductDetails({route, navigation}){
  const { id } = route.params || {};
  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/product-placeholder.png')} style={styles.img}/>
      <Text style={styles.title}>Producto {id}</Text>
      <Text>Descripción del producto, variantes y más.</Text>
      <Button title="Agregar al carrito" onPress={()=>{ productsService.addToCart({id,name:'Producto '+id,price:10,quantity:1}); navigation.navigate('Cart'); }}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:16},
  img:{width:'100%',height:220,resizeMode:'cover',borderRadius:8,backgroundColor:'#eee'},
  title:{fontSize:20,fontWeight:'700',marginVertical:8}
});
