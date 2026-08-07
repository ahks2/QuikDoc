import { StyleSheet, Text, View } from "react-native";
import Safeareaview from "./src/Components/SafeAreaView/Safeareaview";
import AppHeader from "./src/Components/Header/AppHeader";
import BottomNavigation from "./src/Navigation/BottomNavigation";
import { NavigationContainer } from "@react-navigation/native";
import MainAppNavigation from "./src/Navigation/MainAppNavigation";

export default function App() {
  return (
    <Safeareaview>
      <AppHeader />
      <View style={styles.container}>
        <MainAppNavigation />
      </View>
    </Safeareaview>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
  },
});
