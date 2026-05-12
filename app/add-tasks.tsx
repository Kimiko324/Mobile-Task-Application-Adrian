import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { addTask } from '../lib/database';

export default function AddTaskScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');

  const handleSave = async () => {
    if (!title) return Alert.alert("Error", "Title required");
    await addTask(title, description, status);
    Alert.alert("Saved!", `Task "${title}" added Successfully`, [
      { text: "OK", onPress: () => router.back() }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Task</Text>
      
      <TextInput style={styles.input} placeholder="Enter Task title:" value={title} onChangeText={setTitle} />
      <TextInput style={[styles.input, { height: 100 }]} placeholder="Enter Task Description:" value={description} onChangeText={setDescription} multiline />
      
      <Text style={styles.label}>Select Status</Text>
      <View style={styles.statusRow}>
        {['pending', 'Ongoin', 'Finished'].map((s) => (
          <Pressable key={s} style={[styles.statusBtn, status === s && styles.statusActive]} onPress={() => setStatus(s)}>
            <Text style={status === s ? styles.textActive : styles.textInactive}>{s}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>Save Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 10, marginBottom: 15, backgroundColor: "white" },
  label: { fontWeight: "bold", marginBottom: 10 },
  statusRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 30 },
  statusBtn: { flex: 1, borderWidth: 1, borderColor: "#ddd", padding: 10, marginHorizontal: 5, borderRadius: 8, alignItems: "center", backgroundColor: "white" },
  statusActive: { borderColor: "black" },
  textInactive: { color: "black" },
  textActive: { color: "black", fontWeight: "bold" },
  saveBtn: { backgroundColor: "black", padding: 15, borderRadius: 8, alignItems: "center" },
  saveText: { color: "white", fontWeight: "bold" }
});