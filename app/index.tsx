import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mini Task Application</Text>
      <Pressable style={styles.button} onPress={() => router.push('/tasks')}>
        <Text style={styles.buttonText}>Open Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f5f5f5" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  button: { backgroundColor: "black", padding: 12, borderRadius: 8 },
  buttonText: { color: "white", fontWeight: "bold" }
});