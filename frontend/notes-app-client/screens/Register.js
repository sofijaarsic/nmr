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
import axios from "axios";
import { useFonts } from "expo-font";

const Register = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [fontsLoaded] = useFonts({
    PlayfairDisplay: require("../assets/fonts/PlayfairDisplay-VariableFont_wght.ttf"),
  });

  if (!fontsLoaded) {
    return null; // ili loader
  }
  const register = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Greška", "Popunite sva polja");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Greška", "Lozinke se ne poklapaju");
      return;
    }

    try {
      await axios.post("http://172.20.10.3:8080/api/auth/register", {
        email,
        password,
      });

      Alert.alert("Uspešno", "Registracija uspešna! Možete se prijaviti.");
      navigation.navigate("Login");
    } catch (error) {
      Alert.alert("Greška", "Nešto nije u redu sa registracijom");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registracija</Text>
      <TextInput
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        onChangeText={setEmail}
        value={email}
      />
      <TextInput
        placeholder="Lozinka"
        style={styles.input}
        secureTextEntry
        onChangeText={setPassword}
        value={password}
      />
      <TextInput
        placeholder="Potvrdi lozinku"
        style={styles.input}
        secureTextEntry
        onChangeText={setConfirmPassword}
        value={confirmPassword}
      />
      <TouchableOpacity style={styles.button} onPress={register}>
        <Text style={styles.buttonText}>Registruj se</Text>
      </TouchableOpacity>
      <Text style={styles.link} onPress={() => navigation.navigate("Login")}>
        Već imate nalog? Prijavite se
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
  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 30,
    color: colors.textPrimary,
    fontFamily: "PlayfairDisplay",
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    padding: 12,
    marginVertical: 10,
    borderRadius: 10,
    borderColor: colors.border,
    backgroundColor: "#FFF6F9",
    fontFamily: "PlayfairDisplay",
    fontSize: 16,
    color: colors.textPrimary,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "PlayfairDisplay",
  },
  link: {
    marginTop: 20,
    textAlign: "center",
    color: colors.secondary,
    fontFamily: "PlayfairDisplay",
    fontSize: 16,
  },
});

export default Register;
