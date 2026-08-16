import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Image,
  Alert,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { vs, s } from "react-native-size-matters";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AppColors } from "../Assets/AppColors";
import PrivacyPolicy from "../Components/PrivacyPolicy";
import ReportAProblem from "../Components/ReportAProblem";
import TermsofService from "../Components/TermsofService";

const Settings = () => {
  const navigation = useNavigation();
  const [supportPage, setSupportPage] = useState("");

  return (
    <View style={styles.container}>
      {supportPage ? (
        <View style={{ flex: 1, backgroundColor: "white" }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-end",
              padding: s(10),
            }}
          >
            <TouchableOpacity
              onPress={() => setSupportPage("")}
              style={{
                backgroundColor: AppColors.primary,
                paddingHorizontal: s(15),
                paddingVertical: vs(6),
                borderRadius: s(8),
              }}
            >
              <Text style={{ color: "white" }}>Back</Text>
            </TouchableOpacity>
          </View>
          {supportPage === "Privacy Policy" && <PrivacyPolicy />}
          {supportPage === "Terms of Service" && <TermsofService />}
          {supportPage === "Report a Problem" && <ReportAProblem />}
        </View>
      ) : (
        <>
          <View
            style={{
              flex: 0.5,
              marginTop: vs(20),
              marginLeft: s(12),
            }}
          >
            <Text
              style={{
                fontWeight: "600",
                marginBottom: vs(15),
              }}
            >
              SUPPORT
            </Text>
            <TouchableOpacity
              style={styles.supportButtons}
              onPress={() => setSupportPage("Privacy Policy")}
            >
              <Text>Privacy Policy</Text>
              <Feather name="chevron-right" size={s(20)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.supportButtons}
              onPress={() => setSupportPage("Terms of Service")}
            >
              <Text>Terms of Service</Text>
              <Feather name="chevron-right" size={s(20)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.supportButtons}
              onPress={() => setSupportPage("Report a Problem")}
            >
              <Text>Report a Problem</Text>
              <Feather name="chevron-right" size={s(20)} />
            </TouchableOpacity>
          </View>
          <View
            style={{
              flex: 0.5,
              justifyContent: "flex-end",
              marginBottom: vs(15),
              marginLeft: s(15),
            }}
          >
            <Text style={{ fontWeight: "600" }}>QuikDoc</Text>
            <Text>Version 1.0.0</Text>
            <View style={{ height: vs(10) }}></View>
            <Text>Created with 💜 by</Text>
            <Text>AmirHossein Khoshsorour</Text>
          </View>
        </>
      )}
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  supportButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: s(10),
    height: vs(40),
    alignItems: "center",
    paddingLeft: s(15),
    paddingRight: s(15),
  },
});
