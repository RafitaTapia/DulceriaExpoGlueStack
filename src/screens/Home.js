import React, {useEffect, useState} from 'react';
import {View, Text, FlatList, TouchableOpacity, Dimensions, StyleSheet} from 'react-native';
import productsService from '../services/productsService';
import { useTranslation } from 'react-i18next';
import ProductCard from '../components/ProductCard';

export default function Home({navigation}){
  const {t} = useTranslation();
  const [products,setProducts] = useState([]);

  useEffect(()=> {
    let mounted = true;
    (async()=>{
      try{
        const res = await productsService.list({limit:30});
        if(mounted) setProducts(res);
      }catch(e){ console.log(e) }
    })();
    return ()=> mounted=false;
  },[]);

  const columns = Dimensions.get('window').width > 700 ? 3 : 2;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{t('home.welcome')}</Text>
      <FlatList
        data={products}
        numColumns={columns}
        keyExtractor={i=>i.id}
        renderItem={({item})=>(
          <TouchableOpacity onPress={()=>navigation.navigate('ProductDetails',{id:item.id})}>
            <ProductCard product={item} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:12},
  header:{fontSize:22,fontWeight:'700',marginBottom:8}
});
