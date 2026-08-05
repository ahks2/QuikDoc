import { TouchableOpacity, StyleSheet, Text, View } from "react-native";
import React from "react";
import { vs, s } from "react-native-size-matters";
import { AppColors } from "../Assets/AppColors";

const Camera = () => {
  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer}></View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button}>
          <View style={styles.innerButton} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Camera;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  cameraContainer: {
    height: "80%",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonContainer: {
    height: "15%",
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
