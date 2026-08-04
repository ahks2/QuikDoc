import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { vs } from "react-native-size-matters";
import AppHeader from "../Header/AppHeader";

interface SafeAreaViewProps {
  children: React.ReactNode;
}

const Safeareaview = ({ children }: SafeAreaViewProps) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safearea} edges={["top"]}>
        <View style={styles.container}>{children}</View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default Safeareaview;

const styles = StyleSheet.create({
  safearea: {
    backgroundColor: "#4C1CAC",
    flex: 1,
  },
  header: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});
