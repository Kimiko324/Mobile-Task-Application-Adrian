import { addTask } from '../lib/database';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const STATUS_OPTIONS = ['Pending', 'Ongoing', 'Finished'];

export default function AddTaskScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');

  const handleSave = async () => {
    if (!title || !description) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    try {
      await addTask(title, description, status);
      Alert.alert("Success", "Task Added Successfully!");
      router.push("/tasks");
    } catch (error) {
      Alert.alert("Error", "Failed to add task");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>New Task</Text>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Task Title</Text>
        <TextInput style={styles.input} placeholder="e.g., Finish Chapter 1" placeholderTextColor="#94A3B8" value={title} onChangeText={setTitle} />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Description</Text>
        <TextInput style={[styles.input, styles.textArea]} placeholder="Add task details here..." placeholderTextColor="#94A3B8" value={description} onChangeText={setDescription} multiline={true} numberOfLines={4} textAlignVertical="top" />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Status</Text>
        <View style={styles.statusRow}>
          {STATUS_OPTIONS.map((option) => (
            <Pressable key={option} style={[styles.statusPill, status === option && styles.statusPillActive]} onPress={() => setStatus(option)}>
              <Text style={[styles.statusPillText, status === option && styles.statusPillTextActive]}>{option}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Pressable style={styles.submitButton} onPress={handleSave}>
        <Text style={styles.submitButtonText}>Save Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 40, backgroundColor: "#F8FAFC" },
  headerTitle: { fontSize: 32, fontWeight: "800", color: "#0F172A", letterSpacing: -0.5, marginBottom: 30 },
  formGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: "700", color: "#334155", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 },
  input: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 8, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: "#0F172A" },
  textArea: { minHeight: 120 },
  statusRow: { flexDirection: "row", gap: 10 },
  statusPill: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: "center", backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E2E8F0" },
  statusPillActive: { backgroundColor: "#4F46E5", borderColor: "#4F46E5" }, // Indigo Active State
  statusPillText: { fontSize: 14, fontWeight: "600", color: "#64748B" },
  statusPillTextActive: { color: "#FFFFFF" },
  submitButton: { backgroundColor: "#4F46E5", paddingVertical: 16, borderRadius: 8, alignItems: "center", marginTop: 10 },
  submitButtonText: { color: "#FFFFFF", fontWeight: "700", fontSize: 16 },
});