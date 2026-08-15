import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Image,
  Alert,
} from "react-native";
import React, { useState } from "react";
import { vs, s } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";

const Settings = () => {
  const navigation = useNavigation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (email === "" || password === "") {
      Alert.alert("Error", "Please enter your email and password.");
      return;
    }

    try {
      const response = await fetch("https://quickdoc.webwaki.ir/login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      console.log("LOGIN RESPONSE:", data);

      if (data.success) {
        Alert.alert("Success", "Login successful!");

        console.log("User:", data.user);
        console.log("Token:", data.token);

        // We will securely store the token here later.
      } else {
        Alert.alert("Login failed", data.message);
      }
    } catch (error) {
      console.log("LOGIN ERROR:", error);

      Alert.alert("Connection Error", "Could not connect to the server.");
    }
  };

  return (
    <View style={styles.container}>
      <Image style={styles.profileImage} />

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry={true}
        style={styles.input}
      />

      <Button title="Sign In" onPress={handleLogin} />

      <Button title="Sign Up" onPress={() => navigation.navigate("SignUp")} />
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  profileImage: {
    height: s(130),
    width: s(100),
    backgroundColor: "grey",
    borderRadius: s(50),
    marginBottom: s(20),
  },

  input: {
    paddingLeft: s(10),
    height: vs(40),
    width: "80%",
    borderWidth: s(1),
    borderRadius: s(10),
    marginBottom: s(20),
  },
});
