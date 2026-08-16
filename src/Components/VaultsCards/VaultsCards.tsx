import { Platform, StyleSheet, Text, View } from "react-native";
import React from "react";
import { vs, s } from "react-native-size-matters";
import { AppColors } from "../../Assets/AppColors";
import { MaterialCommunityIcons, AntDesign } from "@expo/vector-icons";

const VaultsCards = ({ documentName, documentLogo }) => {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <AntDesign
          name={documentLogo}
          size={Platform.OS === "android" ? s(60) : s(75)}
          color={AppColors.primary}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.text} numberOfLines={3}>
          {documentName}
        </Text>
      </View>
    </View>
  );
};

export default VaultsCards;

const styles = StyleSheet.create({
  container: {
    height: vs(200),
    width: s(150),
    borderRadius: s(30),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  logoContainer: {
    justifyContent: "flex-end",
    alignItems: "center",
    height: "40%",
  },
  textContainer: {
    justifyContent: "center",
    alignItems: "center",
    height: "45%",
    width: "80%",
  },
  text: {
    color: "#474747",
    // opacity: 0.7,
    fontSize: Platform.OS === "android" ? s(15) : s(20),
    fontWeight: "500",
    textAlign: "center",
  },
});
