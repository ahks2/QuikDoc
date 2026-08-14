import {
  TouchableOpacity,
  StyleSheet,
  Text,
  View,
  Modal,
  ScrollView,
  TouchableWithoutFeedback,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { vs, s } from "react-native-size-matters";
import { AppColors } from "../Assets/AppColors";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AntDesign } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const Camera = () => {
  const cameraRef = useRef(null);
  const [permission, getCameraPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] =
    MediaLibrary.usePermissions();
  const [vaultsChoseModal, setVaultsChoseModal] = useState(false);
  const [userVaults, setUserVaults] = useState([]);
  const [outputLocation, setOutputLocation] = useState("UnAllocated");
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
      const savePhoto = await MediaLibrary.createAssetAsync(photo.uri);
      const oldPhotos = await AsyncStorage.getItem("myPhotos");
      const parsedOldPhotos = oldPhotos ? JSON.parse(oldPhotos) : [];

      const newPhoto = {
        photoId: savePhoto.id,
        type: outputLocation,
      };
      parsedOldPhotos.push(newPhoto);
      const updatedPhotos = JSON.stringify(parsedOldPhotos);
      await AsyncStorage.setItem("myPhotos", updatedPhotos);
    } catch (e) {
      console.log(e);
    }
  };
  const LoadVaults = async () => {
    const vaults = await AsyncStorage.getItem("vaultsCards");
    const parsedVaultsCards = vaults ? JSON.parse(vaults) : [];
    setUserVaults(parsedVaultsCards);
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
        <View style={{ flex: 0.6, left: vs(20) }}>
          <TouchableOpacity
            style={{ flex: 0.25 }}
            onPress={() => {
              LoadVaults();
              setVaultsChoseModal(true);
            }}
          >
            <Text style={styles.saveText}>Save to</Text>
            <Text style={{ fontWeight: "600" }}>{outputLocation}</Text>
          </TouchableOpacity>
        </View>
        <View style={{ flex: 1 }}>
          <TouchableOpacity style={styles.button} onPress={Capturephoto}>
            <View style={styles.innerButton} />
          </TouchableOpacity>
        </View>
      </View>
      <Modal animationType="fade" transparent visible={vaultsChoseModal}>
        <TouchableWithoutFeedback onPress={() => setVaultsChoseModal(false)}>
          <LinearGradient
            colors={["rgba(0,0,0,1)", "hsla(0, 0%, 0%, 0.80)", "rgba(0,0,0,0)"]}
            locations={[0, 0.4, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              flex: 1,
              paddingVertical: vs(80),
            }}
          >
            <ScrollView>
              <TouchableOpacity
                onPress={() => {
                  setVaultsChoseModal(false);
                  setOutputLocation("UnAllocated");
                }}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  alignSelf: "flex-start",
                  marginLeft: vs(20),
                  marginBottom: vs(30),
                }}
              >
                <AntDesign name={"save"} size={s(20)} color={"white"} />
                <Text style={{ left: s(15), fontSize: s(20), color: "white" }}>
                  UnAllocated
                </Text>
              </TouchableOpacity>
              {userVaults.map((vault) => (
                <TouchableOpacity
                  onPress={() => {
                    setVaultsChoseModal(false);
                    setOutputLocation(vault.name);
                  }}
                  key={vault.id}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    alignSelf: "flex-start",
                    marginLeft: vs(20),
                    marginBottom: vs(30),
                  }}
                >
                  <AntDesign name={vault.icon} size={s(20)} color={"white"} />
                  <Text
                    style={{ left: s(15), fontSize: s(20), color: "white" }}
                  >
                    {vault.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </LinearGradient>
        </TouchableWithoutFeedback>
      </Modal>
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
    flexDirection: "row",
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
  saveText: {},
});
