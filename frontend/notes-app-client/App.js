import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "./screens/Login";
import Register from "./screens/Register";
import Home from "./screens/Home";
import NotesDetails from "./screens/NotesDetails.js";
import Profile from "./screens/Profile";
import { useFonts } from "expo-font";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ title: "Notes" }}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{ title: "Notes" }}
        />
        <Stack.Screen
          name="Home"
          component={Home}
          options={{ title: "Notes" }}
        />
        <Stack.Screen
          name="NotesDetails"
          component={NotesDetails}
          options={{ title: "Detalji o beleskama" }}
        />
        <Stack.Screen
          name="Profile"
          component={Profile}
          options={{ title: "Profil" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDEFF4",
    alignItems: "center",
    justifyContent: "center",
  },
});
