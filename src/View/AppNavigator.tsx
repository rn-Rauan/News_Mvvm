import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./Login";
import HomeScreen from "./Home";
import DetailScreen from "./Details";
import { RootStackParamList } from "../Models/types/RootStack";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Feed" }} />
        <Stack.Screen name="Details" component={DetailScreen} options={{ title: "Notícia" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
