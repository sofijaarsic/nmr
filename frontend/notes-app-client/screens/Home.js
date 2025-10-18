import React, { useState, useCallback, useLayoutEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";

const Home = ({ navigation }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay: require("../assets/fonts/PlayfairDisplay-VariableFont_wght.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  const getToken = async () => {
    return await AsyncStorage.getItem("token");
  };

  const loadNotes = async () => {
    setLoading(true);
    try {
      const token = await getToken();
      const response = await axios.get("http://172.20.10.3:8080/api/notes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes(response.data);
    } catch (error) {
      Alert.alert("Greška", "Ne mogu da učitam beleške");
    }
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadNotes();

      navigation.setOptions({
        headerShown: true,
        headerRight: () => (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              width: 80,
              // padding: 20,
              marginRight: 20,
            }}
          >
            <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
              <Ionicons
                name="person-circle-outline"
                size={26}
                color={colors.primary}
                style={{ marginHorizontal: 8 }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={logout}>
              <Ionicons name="exit-outline" size={26} color={colors.danger} />
            </TouchableOpacity>
          </View>
        ),
      });
    }, [navigation])
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerRight: () => (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            width: 80,
            //padding: 20,
            marginRight: 20,
          }}
        >
          <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
            <Ionicons
              name="person-circle-outline"
              size={26}
              color={colors.primary}
              style={{ marginHorizontal: 8 }}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={logout}>
            <Ionicons name="exit-outline" size={26} color={colors.danger} />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation]);

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    navigation.replace("Login");
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.notesItem}
      onPress={() => navigation.navigate("NotesDetails", { noteId: item.id })}
    >
      <Text style={styles.notesTitle}>{item.title || "Bez naziva"}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.navigate("NotesDetails", { isNew: true })}
        style={{
          backgroundColor: colors.primary,
          padding: 12,
          borderRadius: 8,
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Dodaj novi note
        </Text>
      </TouchableOpacity>

      <FlatList
        data={notes}
        keyExtractor={(item, index) =>
          item?.id ? item.id.toString() : index.toString()
        }
        renderItem={renderItem}
        refreshing={loading}
        onRefresh={loadNotes}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            Nema beleški
          </Text>
        }
      />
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
    fontFamily: "PlayfairDisplay",
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
    color: colors.textPrimary,
    fontFamily: "PlayfairDisplay",
  },
  link: {
    marginTop: 20,
    textAlign: "center",
    color: colors.secondary,
    fontFamily: "PlayfairDisplay",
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
    fontFamily: "PlayfairDisplay",
  },
});

export default Home;
