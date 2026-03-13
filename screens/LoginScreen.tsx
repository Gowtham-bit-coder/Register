import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image
} from "react-native";

export default function LoginScreen({ navigation }: any) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.log(email, password);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
        <Text style={styles.btnText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.or}>OR</Text>

      {/* Social Login Icons */}
      <View style={styles.socialContainer}>

        {/* Google */}
        <TouchableOpacity style={styles.iconBtn}>
          <Image
            source={{
              uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png"
            }}
            style={styles.socialIcon}
          />
        </TouchableOpacity>

        {/* GitHub */}
        <TouchableOpacity style={styles.iconBtn}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/25/25231.png"
            }}
            style={styles.socialIcon}
          />
        </TouchableOpacity>

      </View>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>Create new account</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 30
  },

  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 30
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15
  },

  loginBtn: {
    backgroundColor: "#4F46E5",
    padding: 14,
    borderRadius: 8,
    alignItems: "center"
  },

  btnText: {
    color: "white",
    fontWeight: "bold"
  },

  or: {
    textAlign: "center",
    marginVertical: 15
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10
  },

  iconBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
    backgroundColor: "#fff"
  },

  socialIcon: {
    width: 24,
    height: 24
  },

  link: {
    marginTop: 20,
    textAlign: "center",
    color: "blue"
  }

});