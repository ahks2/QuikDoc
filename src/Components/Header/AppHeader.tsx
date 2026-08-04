import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { AppColors } from "../../Assets/AppColors";
import { vs, s } from "react-native-size-matters";

const AppHeader = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Quickdoc</Text>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: AppColors.white,
    paddingBottom: vs(12),
    fontSize: s(20),
  },
});
