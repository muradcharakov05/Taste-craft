import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, Image } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';


export default function TabLayout() {
  const colorScheme = useColorScheme();
  


  return (
    
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: Platform.select({
          ios: {
            // Use a transparent background on iOS to show the blur effect
            position: 'absolute',
          },
          
          default: {
             height: 110,
             paddingBottom: 10,
             margin: 0,
             paddingTop: 10,
             
          },
        }),
      }}>


        <Tabs.Screen
        name="calculate" // Должно совпадать с именем файла (favorites.tsx)
        options={{
          title: "Калькулятор", // Название вкладки
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../../assets/icons/calc.png')}
              style={{
                width: 30,       // Обязательно укажите размер
                height: 30,
                
              }}
            />
          ),
        }}
      />

        <Tabs.Screen
        name="asdasd" // Должно совпадать с именем файла (favorites.tsx)
        options={{
          title: "Рецепты", // Название вкладки
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../../assets/icons/book.png')}
              style={{
                width: 30,       // Обязательно укажите размер
                height: 30,
                
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="main"
        options={{
          title: 'Главная',
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../../assets/icons/home.png')}
              style={{
                width: 30,      
                height: 30,
                
              }}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="market" 
        options={{
          title: "Маркет", // Название вкладки
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../../assets/icons/market.png')}
              style={{
                width: 30,       
                height: 30,
                
              }}
            />
          ),
        }}
      />

        <Tabs.Screen
        name="Authorization" 
        options={{
          title: "Профиль", // Название вкладки
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../../assets/icons/user.png')}
              style={{
                width: 30,      
                height: 30,
                
              }}
            />
          ),
        }}
      />
       
    </Tabs>
  );
}
