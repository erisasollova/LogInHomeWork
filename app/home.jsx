import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { router } from "expo-router";

const Home = () => {
  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome {auth.currentUser?.email}</Text>

      <TouchableOpacity style={styles.btn} onPress={handleLogout}>
        <Text style={styles.btnText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  text: { fontSize: 18, marginBottom: 20 },
  btn: { backgroundColor: "#FF3B30", padding: 14, borderRadius: 8 },
  btnText: { color: "#fff", fontWeight: "bold" },
});
