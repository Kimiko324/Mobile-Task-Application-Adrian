import { deleteTask, getTask } from '../lib/database';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

export default function TaskScreen() {
  const [tasks, setTasks] = useState<any[]>([]);

  const loadTask = async () => {
    try {
      const data = await getTask();
      setTasks(data);
    } catch (error) {
      Alert.alert("Load Error", "Failed to Load the Tasks");
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTask();
    }, [])
  );

  const handleDelete = async (id: number) => {
    try {
      await deleteTask(id);
      loadTask();
    } catch (error) {
      Alert.alert("Delete Error", "Failed to Delete Task");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task List</Text>
      <Pressable style={styles.addButton} onPress={() => router.push("/add-tasks")}>
        <Text style={styles.addButtonText}>Add Task</Text>
      </Pressable>

      {tasks.length === 0 ? (
        <Text style={styles.emptyText}>No Task Yet</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.taskTitle}>{item.title}</Text>
              <Text style={styles.taskDesc}>{item.description}</Text>
              
              {/* Added the status text right here to match your professor's layout */}
              <Text style={styles.taskStatus}>{item.status}</Text>
              
              <View style={styles.row}>
                <Pressable style={styles.viewBtn} onPress={() => router.push({ pathname: "/task-detail", params: item })}>
                  <Text style={styles.viewBtnText}>View Task Details</Text>
                </Pressable>
                <Pressable style={styles.deleteBtn} onPress={() => handleDelete(item.id)}>
                  <Text style={styles.deleteBtnText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 15 },
  addButton: { backgroundColor: "black", alignSelf: "flex-start", padding: 10, borderRadius: 8, marginBottom: 20 },
  addButtonText: { color: "white", fontWeight: "bold" },
  emptyText: { color: "#888", marginTop: 20 },
  card: { backgroundColor: "white", padding: 15, borderRadius: 10, marginBottom: 15 },
  taskTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  taskDesc: { color: "#666", marginBottom: 10, textTransform: "uppercase", fontSize: 12 },
  taskStatus: { fontWeight: "bold", marginBottom: 15, fontSize: 14, color: "#333" }, // New style for the status
  row: { flexDirection: "row", gap: 10 },
  viewBtn: { flex: 1, backgroundColor: "#1e6bcf", padding: 15, borderRadius: 8, alignItems: "center" },
  deleteBtn: { backgroundColor: "#cc1d1d", padding: 15, borderRadius: 8, alignItems: "center" },
  viewBtnText: { color: "white", fontWeight: "bold" },
  deleteBtnText: { color: "white", fontWeight: "bold" }
});