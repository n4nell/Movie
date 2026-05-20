import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { NativeBaseProvider } from "native-base";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <NativeBaseProvider>
      <Tabs
        screenOptions={{
          headerShown: true,
          tabBarButton: HapticTab,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            headerTitle: 'Cinema Films',
            headerTitleAlign: 'center',
            headerTitleStyle: {
              color: '#ffffff',
            },
            headerStyle: {
              backgroundColor:'#4279bd',
            },
            tabBarActiveTintColor: '#ffffff',
            tabBarItemStyle: {
              backgroundColor: '#4279bd',
            },
            tabBarIcon: () => <IconSymbol size={25} name="house.fill" color="#ffffff" />,     
          }}
        />
      </Tabs>
    </NativeBaseProvider>
  );
}