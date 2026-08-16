import { Platform, StyleSheet, Text, View } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Camera from "../Screens/Camera";
import Settings from "../Screens/Settings";
import Vaults from "../Screens/Vaults";
import { AppColors } from "../Assets/AppColors";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import { vs, s } from "react-native-size-matters";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Tab = createBottomTabNavigator();

const BottomNavigation = () => {
  const insets = useSafeAreaInsets();

  const androidBottomInset = Platform.OS === "android" ? insets.bottom - 15 : 0;
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: AppColors.primary,
        tabBarInactiveTintColor: AppColors.grey,
        tabBarLabelStyle: {
          marginTop: vs(2),
        },
        tabBarStyle: {
          height: vs(80) + androidBottomInset,
          paddingTop: vs(10),
        },
      }}
    >
      <Tab.Screen
        name="Vaults"
        component={Vaults}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="safe" size={29} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Camera"
        component={Camera}
        options={{
          tabBarIcon: ({ color }) => (
            <Feather name="camera" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={Settings}
        options={{
          tabBarIcon: ({ color }) => (
            <Feather name="settings" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomNavigation;

const styles = StyleSheet.create({});
