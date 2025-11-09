import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/Home';
import Cart from '../screens/Cart';
import Orders from '../screens/Orders';
import Settings from '../screens/Settings';
import Profile from '../screens/Profile';
import { Ionicons } from '@expo/vector-icons';

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={({route}) => ({
      headerShown: false,
      tabBarIcon: ({color,size}) => {
        if(route.name==='Home') return <Ionicons name="home" size={size} color={color} />;
        if(route.name==='Cart') return <Ionicons name="cart" size={size} color={color} />;
        if(route.name==='Profile') return <Ionicons name="person" size={size} color={color} />;
      }
    })}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Cart" component={Cart} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

export default function Navigation(){
  return (
    <Drawer.Navigator initialRouteName="Main">
      <Drawer.Screen name="Main" component={MainTabs} />
      <Drawer.Screen name="Orders" component={Orders} />
      <Drawer.Screen name="Settings" component={Settings} />
    </Drawer.Navigator>
  );
}
