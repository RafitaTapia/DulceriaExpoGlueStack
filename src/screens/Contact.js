import React from 'react';
import {View, Text, Button, Linking} from 'react-native';
export default function Contact(){ 
  return (
    <View style={{flex:1,padding:20}}>
      <Text>Contacto</Text>
      <Button title="Abrir WhatsApp" onPress={()=> Linking.openURL('https://wa.me/521000000000')} />
    </View>
  );
}
