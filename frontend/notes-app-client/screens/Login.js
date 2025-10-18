import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Text,
  Alert,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useFonts } from "expo-font";

const Login = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fontsLoaded] = useFonts({
    PlayfairDisplay: require("../assets/fonts/PlayfairDisplay-VariableFont_wght.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }
  const login = async () => {
    if (!email || !password) {
      Alert.alert("Greška", "Unesite email i lozinku");
      return;
    }

    try {
      const response = await axios.post(
        "http://172.20.10.3:8080/api/auth/login",
        {
          email,
          password,
        }
      );

      await AsyncStorage.setItem("token", response.data.token);
      navigation.replace("Home");
    } catch (error) {
      Alert.alert("Greška", "Neispravni podaci za prijavu");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prijava</Text>
      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
        value={email}
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Lozinka"
        style={styles.input}
        secureTextEntry
        onChangeText={setPassword}
        value={password}
      />
      <TouchableOpacity style={styles.button} onPress={login}>
        <Text style={styles.buttonText}>Prijavi se</Text>
      </TouchableOpacity>

      <Text style={styles.link} onPress={() => navigation.navigate("Register")}>
        Nemate nalog? Registrujte se
      </Text>
    </View>
  );
};

const colors = {
  background: "#FDEFF4",
  primary: "#F5B7C7",
  secondary: "#F28BAA",
  tertiary: "#D988B9",
  danger: "#B56576",
  textPrimary: "#704C5E",
  textSecondary: "#A67F92",
  border: "#F7C6D4",
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
    borderColor: colors.border,
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
    color: colors.textPrimary,
  },
  link: {
    marginTop: 20,
    color: "blue",
    textAlign: "center",
    color: colors.secondary,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default Login;
