import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Gallery from "../Screens/Gallery";
import { NavigationContainer } from "@react-navigation/native";
import BottomNavigation from "./BottomNavigation";

const Stack = createNativeStackNavigator();
const MainAppNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={BottomNavigation} />
        <Stack.Screen name="Gallery" component={Gallery} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainAppNavigation;

const styles = StyleSheet.create({});
