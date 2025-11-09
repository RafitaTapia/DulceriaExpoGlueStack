import React from 'react';
import {View, Text, Button} from 'react-native';
export default function Checkout(){ return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><Text>Checkout / Payment (simulado)</Text><Button title="Pagar" onPress={()=>alert('Simulación de pago completada')} /></View> }
