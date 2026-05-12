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

  // Helper function to color-code the statuses
  const getStatusStyle = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'finished': return { bg: '#D1FAE5', text: '#059669' }; // Emerald Green
      case 'ongoing': return { bg: '#DBEAFE', text: '#2563EB' }; // Bright Blue
      default: return { bg: '#FEF3C7', text: '#D97706' }; // Amber Orange (Pending)
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Tasks</Text>
        <Pressable style={styles.addButton} onPress={() => router.push("/add-tasks")}>
          <Text style={styles.addButtonText}>+ New Task</Text>
        </Pressable>
      </View>

      {tasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No tasks found.</Text>
          <Text style={styles.emptySubText}>Click the button above to start.</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => {
            const statusStyle = getStatusStyle(item.status);
            return (
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.taskTitle}>{item.title}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                    <Text style={[styles.statusText, { color: statusStyle.text }]}>{item.status}</Text>
                  </View>
                </View>
                
                <Text style={styles.taskDesc} numberOfLines={2}>{item.description}</Text>
                
                <View style={styles.row}>
                  <Pressable style={styles.viewBtn} onPress={() => router.push({ pathname: "/task-detail", params: item })}>
                    <Text style={styles.viewBtnText}>Details</Text>
                  </Pressable>
                  <Pressable style={styles.deleteBtn} onPress={() => handleDelete(item.id)}>
                    <Text style={styles.deleteBtnText}>Delete</Text>
                  </Pressable>
                </View>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 40, backgroundColor: "#F8FAFC" }, // Soft slate background
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 32, fontWeight: "800", color: "#0F172A", letterSpacing: -0.5 },
  addButton: { backgroundColor: "#4F46E5", paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 }, // Indigo Button
  addButtonText: { color: "#FFFFFF", fontWeight: "600", fontSize: 14 },
  emptyState: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: "#475569", fontSize: 18, fontWeight: "600" },
  emptySubText: { color: "#94A3B8", marginTop: 8, fontSize: 14 },
  card: { backgroundColor: "#FFFFFF", padding: 20, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: "#E2E8F0" },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  taskTitle: { flex: 1, fontSize: 18, fontWeight: "700", color: "#0F172A", marginRight: 10 },
  taskDesc: { color: "#64748B", marginBottom: 20, fontSize: 14, lineHeight: 20 },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 6 },
  statusText: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  row: { flexDirection: "row", gap: 12 },
  viewBtn: { flex: 1, backgroundColor: "#EEF2FF", paddingVertical: 12, borderRadius: 8, alignItems: "center", borderWidth: 1, borderColor: "#C7D2FE" },
  deleteBtn: { flex: 1, backgroundColor: "#FFF1F2", paddingVertical: 12, borderRadius: 8, alignItems: "center", borderWidth: 1, borderColor: "#FECDD3" },
  viewBtnText: { color: "#4F46E5", fontWeight: "700", fontSize: 14 },
  deleteBtnText: { color: "#E11D48", fontWeight: "700", fontSize: 14 }
});