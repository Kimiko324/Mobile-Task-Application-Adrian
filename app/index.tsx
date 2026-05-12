import { router } from "expo-router";
import { StyleSheet, Text, View, Pressable } from "react-native";
import React from 'react';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Mini Task App</Text>
        <Text style={styles.subtitle}>Organize your day.</Text>

        <Pressable style={styles.button} onPress={() => router.push("/tasks")}>
          <Text style={styles.buttonText}>Open Tasks</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", justifyContent: "center", alignItems: "center", padding: 24 },
  content: { width: "100%", alignItems: "center", backgroundColor: "#FFFFFF", padding: 40, borderRadius: 16, borderWidth: 1, borderColor: "#E2E8F0" },
  title: { fontSize: 36, fontWeight: "800", color: "#0F172A", marginBottom: 8, letterSpacing: -1, textAlign: "center" },
  subtitle: { fontSize: 16, color: "#64748B", marginBottom: 32, textAlign: "center" },
  button: { backgroundColor: "#4F46E5", paddingVertical: 16, paddingHorizontal: 32, borderRadius: 8, width: "100%", alignItems: "center" },
  buttonText: { color: "#FFFFFF", fontWeight: "700", fontSize: 16 },
});