import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import VaultsCards from "../Components/VaultsCards/VaultsCards";
import { vs, s } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";

const Vaults = () => {
  const navigation = useNavigation();
  return (
    <ScrollView contentContainerStyle={styles.containerParent}>
      <View style={styles.containerRow}>
        <TouchableOpacity onPress={() => navigation.navigate("gallery")}>
          <VaultsCards documentLogo={"idcard"} documentName={"ID Cards"} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Vaults;

const styles = StyleSheet.create({
  containerParent: { paddingVertical: vs(15) },
  containerRow: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-evenly",
    // paddingVertical: vs(15),
    marginTop: vs(15),
  },
});
