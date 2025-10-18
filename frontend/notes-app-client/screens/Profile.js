import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Button,
  Alert,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import * as ImagePicker from "expo-image-picker";
import { Platform } from "react-native";
import { useFonts } from "expo-font";

const Profile = () => {
  const [uploading, setUploading] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [photosLoading, setPhotosLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay: require("../assets/fonts/PlayfairDisplay-VariableFont_wght.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  const getToken = async () => await AsyncStorage.getItem("token");

  const loadPhotos = async () => {
    setPhotosLoading(true);
    try {
      const token = await getToken();
      const res = await axios.get("http://172.20.10.3:8080/api/user-photos", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPhotos(res.data);
    } catch (error) {
      Alert.alert("Greška", "Greška pri učitavanju slika");
    }
    setPhotosLoading(false);
  };

  useEffect(() => {
    loadPhotos();
  }, []);

  const openModal = () => setModalVisible(true);
  const closeModal = () => setModalVisible(false);

  const pickFromCamera = async () => {
    console.log("Camera button pressed");
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    console.log("Camera permission:", permission);

    if (!permission.granted) {
      Alert.alert("Dozvola odbijena", "Morate dozvoliti pristup kameri.");
      return;
    }

    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaType: "image",
        quality: 0.3,
      });
      console.log("Camera result:", result);

      if (!result.canceled && result.assets?.length) {
        const selectedAsset = result.assets[0];
        console.log("Selected asset from camera:", selectedAsset);
        uploadImage(selectedAsset.uri);
      }
    } catch (error) {
      console.log("Camera error:", error);
      Alert.alert("Greška", "Nešto je pošlo po zlu prilikom otvaranja kamere");
    }

    closeModal();
  };

  const pickFromGallery = async () => {
    console.log("Gallery button pressed");
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    console.log("Gallery permission:", permission);

    if (!permission.granted) {
      Alert.alert("Dozvola odbijena", "Morate dozvoliti pristup galeriji.");
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaType: "image",
        quality: 0.3,
      });
      console.log("Gallery result:", result);

      if (!result.canceled && result.assets?.length) {
        const selectedAsset = result.assets[0];
        console.log("Selected asset from gallery:", selectedAsset);
        uploadImage(selectedAsset.uri);
      }
    } catch (error) {
      console.log("Gallery error:", error);
      Alert.alert(
        "Greška",
        "Nešto je pošlo po zlu prilikom otvaranja galerije"
      );
    }

    closeModal();
  };

  const CLOUDINARY_URL =
    "https://api.cloudinary.com/v1_1/dudzrryzy/image/upload";
  const UPLOAD_PRESET = "my_unsigned_preset";

  const uploadImage = async (uri) => {
    setUploading(true);
    try {
      const formData = new FormData();

      if (Platform.OS === "web") {
        const response = await fetch(uri);
        const blob = await response.blob();
        formData.append("file", blob, "upload.jpg");
      } else {
        formData.append("file", {
          uri,
          type: "image/jpeg",
          name: "upload.jpg",
        });
      }

      formData.append("upload_preset", UPLOAD_PRESET);

      const res = await fetch(CLOUDINARY_URL, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.secure_url) {
        const token = await getToken();
        await axios.post(
          "http://172.20.10.3:8080/api/user-photos/cloud",
          {
            imageUrl: data.secure_url,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        loadPhotos();
      } else {
        Alert.alert("Greška", "Upload nije uspeo");
      }
    } catch (error) {
      Alert.alert("Greška", "Upload nije uspeo");
    }
    setUploading(false);
  };

  const deletePhoto = async (photoId) => {
    try {
      const token = await getToken();
      await axios.delete(`http://172.20.10.3:8080/api/user-photos/${photoId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      loadPhotos();
    } catch (error) {
      Alert.alert("Greška", "Neuspešno brisanje slike");
    }
  };

  const openImageModal = (imageUri) => {
    setSelectedImage(imageUri);
    setImageModalVisible(true);
  };

  const closeImageModal = () => {
    setImageModalVisible(false);
    setSelectedImage(null);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, uploading && styles.buttonDisabled]}
        onPress={openModal}
        disabled={uploading}
      >
        <Text style={styles.buttonText}>
          {uploading ? "Učitavanje..." : "Dodaj sliku"}
        </Text>
      </TouchableOpacity>

      <Text style={[styles.label, { marginTop: 30, marginBottom: 10 }]}>
        Galerija slika:
      </Text>
      {photosLoading ? (
        <ActivityIndicator />
      ) : photos.length === 0 ? (
        <Text>Nema dodatih slika.</Text>
      ) : (
        <FlatList
          data={photos}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          renderItem={({ item }) => (
            <View style={styles.photoContainer}>
              <TouchableOpacity onPress={() => openImageModal(item.url)}>
                <Image source={{ uri: item.url }} style={styles.photo} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deletePhoto(item.id)}
              >
                <Text style={styles.deleteButtonText}>X</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
      >
        <Pressable onPress={closeModal} style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity
              onPress={pickFromCamera}
              style={styles.modalButton}
            >
              <Text style={styles.modalButtonText}>Kamera</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={pickFromGallery}
              style={styles.modalButton}
            >
              <Text style={styles.modalButtonText}>Galerija</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={closeModal}
              style={[styles.modalButton, styles.cancelButton]}
            >
              <Text style={[styles.modalButtonText, styles.cancelButtonText]}>
                Otkaži
              </Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>

      <Modal visible={imageModalVisible} transparent animationType="fade">
        <Pressable style={styles.imageModalOverlay} onPress={closeImageModal}>
          <Image
            source={{ uri: selectedImage }}
            style={styles.fullscreenImage}
            resizeMode="contain"
          />
        </Pressable>
      </Modal>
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
    flex: 1,
    padding: 20,
    alignItems: "center",
    backgroundColor: colors.background,
  },
  label: {
    fontWeight: "600",
    fontSize: 16,
    fontFamily: "PlayfairDisplay",
    color: colors.textPrimary,
  },
  photoContainer: {
    marginRight: 10,
    position: "relative",
    marginBottom: 10,
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
  },
  deleteButton: {
    position: "absolute",
    top: 2,
    right: 2,
    backgroundColor: colors.secondary,
    borderRadius: 14,
    width: 26,
    height: 26,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: "white",
    fontWeight: "bold",
    fontFamily: "PlayfairDisplay",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: 260,
    backgroundColor: "white",
    borderRadius: 14,
    paddingVertical: 22,
  },
  modalButton: {
    paddingVertical: 15,
    alignItems: "center",
  },
  modalButtonText: {
    fontSize: 18,
    fontWeight: "600",
    fontFamily: "PlayfairDisplay",
    color: colors.textPrimary,
  },
  cancelButton: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cancelButtonText: {
    color: colors.secondary,
    fontFamily: "PlayfairDisplay",
  },
  imageModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  fullscreenImage: {
    width: "90%",
    height: "80%",
    borderRadius: 14,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 13,
    paddingHorizontal: 26,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
    fontFamily: "PlayfairDisplay",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});

export default Profile;
