import React, {useEffect, useState} from 'react';
import {View, Text, FlatList, Alert, StyleSheet} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import productsService from '../services/productsService';
import { useTranslation } from 'react-i18next';

export default function Cart({navigation}){
  const {t} = useTranslation();
  const [items,setItems] = useState([]);

  useEffect(()=>{ (async()=> setItems(await productsService.getCart()))(); },[]);

  const removeItem = async (id)=>{
    const res = await productsService.removeFromCart(id);
    setItems(res);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{t('cart.title')}</Text>
      <FlatList
        data={items}
        keyExtractor={i=>i.id}
        renderItem={({item})=>(
          <Swipeable renderRightActions={()=> <Text style={{padding:20}} onPress={()=>removeItem(item.id)}>{t('cart.remove')}</Text>}>
            <View style={styles.row}>
              <Text>{item.name}</Text>
              <Text>{item.quantity} x ${item.price}</Text>
            </View>
          </Swipeable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:12},
  header:{fontSize:20,fontWeight:'700',marginBottom:8},
  row:{padding:12,borderBottomWidth:1,borderColor:'#eee'}
});
