import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
// const API_URL = "http://192.168.1.99:8080/api/notes";
const API_URL = "http://172.20.10.3:8080/api/notes";

const NotesDetails = ({ route, navigation }) => {
  const { noteId, isNew } = route.params || {};
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [isEditingTitle, setIsEditingTitle] = useState(isNew);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay: require("../assets/fonts/PlayfairDisplay-VariableFont_wght.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }
  useEffect(() => {
    if (!isNew && noteId) {
      loadNote();
    }
  }, []);

  const getToken = async () => await AsyncStorage.getItem("token");

  const loadNote = async () => {
    try {
      const token = await getToken();
      const response = await axios.get(`${API_URL}/${noteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNoteTitle(response.data.title);
      setNoteContent(response.data.content);
    } catch (error) {
      Alert.alert("Greška", "Neuspešno učitavanje beleške");
    }
  };

  const saveNote = async () => {
    if (!noteTitle.trim() || !noteContent.trim()) {
      Alert.alert("Greška", "Naslov i sadržaj ne mogu biti prazni");
      return;
    }

    try {
      const token = await getToken();
      const noteData = { title: noteTitle, content: noteContent };

      if (isNew) {
        await axios.post(API_URL, noteData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Alert.alert("Uspešno", "Beleška je sačuvana");
      } else {
        await axios.put(`${API_URL}/${noteId}`, noteData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Alert.alert("Uspešno", "Beleška je ažurirana");
      }

      navigation.navigate("Home");
    } catch (error) {
      Alert.alert("Greška", "Neuspešno čuvanje beleške");
    }
  };

  const deleteNote = async () => {
    Alert.alert("Potvrda", "Da li želite da obrišete ovu belešku?", [
      {
        text: "Da",
        onPress: async () => {
          try {
            const token = await getToken();
            await axios.delete(`${API_URL}/${noteId}`, {
              headers: { Authorization: `Bearer ${token}` },
            });
            Alert.alert("Uspešno", "Beleška je obrisana");
            navigation.navigate("Home");
          } catch (error) {
            Alert.alert("Greška", "Neuspešno brisanje beleške");
          }
        },
      },
      { text: "Ne", style: "cancel" },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        {isEditingTitle ? (
          <>
            <TextInput
              value={noteTitle}
              onChangeText={setNoteTitle}
              style={styles.inputTitle}
              placeholder="Naslov beleške"
            />
            <TouchableOpacity
              onPress={() => setIsEditingTitle(false)}
              style={styles.iconBtn}
            >
              <Ionicons
                name="checkmark-circle"
                size={24}
                color={colors.primary}
              />
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.titleText}>{noteTitle || "Bez naslova"}</Text>
            <TouchableOpacity
              onPress={() => setIsEditingTitle(true)}
              style={styles.iconBtn}
            >
              <Ionicons
                name="create-outline"
                size={24}
                color={colors.primary}
              />
            </TouchableOpacity>
          </>
        )}
      </View>

      <TextInput
        style={styles.textArea}
        placeholder="Unesite sadržaj beleške..."
        value={noteContent}
        onChangeText={setNoteContent}
        multiline
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={saveNote}
          style={[styles.button, { backgroundColor: colors.primary }]}
        >
          <Text style={styles.buttonText}>
            {isNew ? "Sačuvaj belešku" : "Ažuriraj belešku"}
          </Text>
        </TouchableOpacity>

        {!isNew && (
          <TouchableOpacity
            onPress={deleteNote}
            style={[styles.button, { backgroundColor: colors.danger }]}
          >
            <Text style={styles.buttonText}>Obriši</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
const colors = {
  background: "#FDEFF4",
  primary: "#F5B7C7",
  danger: "#E96A87",
  border: "#F7C6D4",
  textPrimary: "#704C5E",
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  inputTitle: {
    flex: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    fontSize: 18,
    paddingVertical: 5,
    fontFamily: "PlayfairDisplay",
    color: colors.textPrimary,
  },

  titleText: {
    flex: 1,
    fontSize: 20,
    fontWeight: "600",
    fontFamily: "PlayfairDisplay",
    color: colors.textPrimary,
  },

  iconBtn: {
    marginLeft: 10,
  },

  textArea: {
    flex: 1,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    fontFamily: "PlayfairDisplay",
    color: colors.textPrimary,
    backgroundColor: "#FFF6F9",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  button: {
    flex: 1,
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 5,
    backgroundColor: colors.primary,
  },

  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
    fontFamily: "PlayfairDisplay",
  },
});

export default NotesDetails;
