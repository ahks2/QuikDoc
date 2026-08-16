import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Modal,
  Platform,
} from "react-native";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as MediaLibrary from "expo-media-library";
import { vs, s } from "react-native-size-matters";

const GalleryScreen = ({ route }) => {
  const { type, name } = route.params;
  const [photos, setPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const [mediaPermission, requestMediaPermission] =
    MediaLibrary.usePermissions();

  useEffect(() => {
    if (!mediaPermission?.granted) {
      requestMediaPermission();
    } else {
      loadPhotos();
    }
  }, [mediaPermission]);

  const loadPhotos = async () => {
    try {
      const savedPhotos = await AsyncStorage.getItem("myPhotos");

      if (!savedPhotos) {
        setPhotos([]);
        return;
      }

      const allPhotos = JSON.parse(savedPhotos);

      const filteredPhotos = allPhotos.filter((photo) => photo.type === type);

      const photosWithUri = [];

      for (const photo of filteredPhotos) {
        try {
          const assetInfo = await MediaLibrary.getAssetInfoAsync(photo.photoId);

          if (!assetInfo) {
            continue;
          }

          const uri = assetInfo.localUri || assetInfo.uri;

          if (!uri) {
            continue;
          }

          photosWithUri.push({
            ...photo,
            uri,
            creationTime: assetInfo.creationTime ?? 0,
          });
        } catch (error) {
          console.log("❌ Could not load asset:", photo.photoId, error);
        }
      }

      photosWithUri.sort((a, b) => b.creationTime - a.creationTime);

      setPhotos(photosWithUri);
    } catch (error) {
      console.error("❌ Gallery error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name}</Text>

      <FlatList
        data={photos}
        numColumns={2}
        keyExtractor={(item) => item.photoId}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.photoContainer}
            onPress={() => setSelectedPhoto(item)}
          >
            <Image source={{ uri: item.uri }} style={styles.photo} />
          </TouchableOpacity>
        )}
      />

      {/* Fullscreen photo */}
      <Modal
        visible={selectedPhoto !== null}
        animationType="fade"
        onRequestClose={() => setSelectedPhoto(null)}
      >
        <View style={styles.fullscreen}>
          {selectedPhoto && (
            <Image
              source={{ uri: selectedPhoto.uri }}
              style={styles.fullscreenImage}
              resizeMode="contain"
            />
          )}

          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedPhoto(null)}
          >
            <Text style={styles.closeText}>×</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default GalleryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: s(5),
  },

  title: {
    top: vs(4),
    textAlign: "center",
    fontSize: Platform.OS === "android" ? s(15) : s(24),
    fontWeight: "bold",
    marginBottom: vs(10),
  },

  // IMPORTANT:
  // This makes each FlatList item take half
  // of the available width.
  photoContainer: {
    width: "50%",
    padding: s(5),
  },

  photo: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: s(10),
  },

  fullscreen: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },

  fullscreenImage: {
    width: "100%",
    height: "100%",
  },

  closeButton: {
    position: "absolute",
    top: vs(50),
    right: s(27),

    width: s(35),
    height: s(35),

    borderRadius: s(20),

    backgroundColor: "white",

    justifyContent: "center",
    alignItems: "center",
  },

  closeText: {
    alignSelf: "center",
    fontSize: s(31),
    lineHeight: vs(30),
    color: "black",
  },
});
