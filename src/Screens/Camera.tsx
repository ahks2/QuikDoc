import { TouchableOpacity, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useRef } from "react";
import { vs, s } from "react-native-size-matters";
import { AppColors } from "../Assets/AppColors";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";

const Camera = () => {
  const cameraRef = useRef(null);
  const [permission, getCameraPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] =
    MediaLibrary.usePermissions();
  useEffect(() => {
    if (!permission?.granted) {
      getCameraPermission();
    }
    if (!mediaPermission?.granted) {
      requestMediaPermission();
    }
  }, []);

  const Capturephoto = async () => {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync();

      console.log(photo.uri);

      const asset = await MediaLibrary.createAssetAsync(photo.uri);

      console.log(asset);
    } catch (e) {
      console.log(e);
    }
  };

  if (!permission?.granted) {
    return <View />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          facing="back"
          style={StyleSheet.absoluteFill}
        />
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={Capturephoto}>
          <View style={styles.innerButton} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Camera;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  cameraContainer: {
    height: "80%",
    width: "95%",
    top: vs(10),
    justifyContent: "center",
    alignItems: "center",
  },
  buttonContainer: {
    height: "20%",
    top: vs(5),

    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    height: s(80),
    width: s(80),
    borderRadius: s(50),
    shadowRadius: 9,
    shadowOpacity: 0.15,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },
  innerButton: {
    height: s(65),
    width: s(65),
    borderRadius: s(32.5),
    borderWidth: 2,
    borderColor: AppColors.primary,
  },
});
