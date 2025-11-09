import React from 'react';
import {View, Text, Button} from 'react-native';
import authService from '../services/auth';
export default function Profile({navigation}){
  return (
    <View style={{flex:1,padding:20}}>
      <Text>Perfil de usuario</Text>
      <Button title="Cerrar sesión" onPress={async ()=> { await authService.signOut(); navigation.replace('Login'); }} />
    </View>
  );
}
