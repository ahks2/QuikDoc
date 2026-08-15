import { StyleSheet, Text, View, TextInput, Button, Image } from "react-native";
import React, { useState } from "react";
import { vs, s } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";

const Settings = () => {
  const navigation = useNavigation();
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Image
        style={{
          height: s(130),
          width: s(100),
          backgroundColor: "grey",
          borderRadius: s(50),
          marginBottom: s(20),
        }}
      />
      <TextInput
        onChangeText={setUserName}
        placeholder="Username"
        style={{
          paddingLeft: s(10),

          height: vs(40),
          width: "80%",
          borderWidth: s(1),
          borderRadius: s(10),
          marginBottom: s(20),
        }}
      />
      <TextInput
        onChangeText={setPassword}
        placeholder="Password"
        style={{
          paddingLeft: s(10),
          height: vs(40),
          width: "80%",
          borderWidth: s(1),
          borderRadius: s(10),
          marginBottom: s(20),
        }}
      />
      <Button title="Sign In" />
      <Button title="Sign Up" onPress={() => navigation.navigate("SignUp")} />
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({});
