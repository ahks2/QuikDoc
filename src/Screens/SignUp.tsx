import { Button, Image, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import { s, vs } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";

const SignUp = () => {
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  const [Name, setName] = useState("");

  const navigation = useNavigation();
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
        onChangeText={setName}
        placeholder="Name"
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
      <Button title="Register" onPress={() => navigation.navigate("Tabs")} />
    </View>
  );
};

export default SignUp;

const styles = StyleSheet.create({});
