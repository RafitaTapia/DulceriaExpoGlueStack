import React, {useEffect} from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';

export default function SplashBrand({navigation}) {
  useEffect(()=> {
    const t = setTimeout(()=> navigation.replace('Login'), 1800);
    return ()=> clearTimeout(t);
  },[]);

  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/splash.png')} style={styles.img} />
      <Text style={styles.title}>Dulcería & Abarrotes</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,alignItems:'center',justifyContent:'center',backgroundColor:'#fff'},
  img:{width:180,height:180,resizeMode:'contain'},
  title:{fontSize:22,fontWeight:'700',marginTop:12}
});
