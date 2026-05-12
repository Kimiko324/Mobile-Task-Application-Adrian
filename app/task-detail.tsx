import { useLocalSearchParams, router } from 'expo-router';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import React from 'react';

export default function TaskDetail() {
  const { id, title, description, status } = useLocalSearchParams<{
    id: string; title: string; description: string; status: string;
  }>();

  const getStatusStyle = (taskStatus: string) => {
    switch (taskStatus?.toLowerCase()) {
      case 'finished': return { bg: '#D1FAE5', text: '#059669' };
      case 'ongoing': return { bg: '#DBEAFE', text: '#2563EB' };
      default: return { bg: '#FEF3C7', text: '#D97706' };
    }
  };

  const statusStyle = getStatusStyle(status);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.idLabel}>TASK ID: {id}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <Text style={[styles.statusText, { color: statusStyle.text }]}>{status}</Text>
          </View>
        </View>

        <Text style={styles.title}>{title}</Text>
        <View style={styles.divider} />
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <Pressable style={styles.backButton} onPress={() => router.push("/tasks")}>
        <Text style={styles.backButtonText}>Go Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 40, backgroundColor: "#F8FAFC" },
  card: { backgroundColor: "#FFFFFF", padding: 24, borderRadius: 12, borderWidth: 1, borderColor: "#E2E8F0", marginBottom: 20 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  idLabel: { fontSize: 12, fontWeight: "700", color: "#64748B", letterSpacing: 1 },
  statusBadge: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  statusText: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  title: { fontSize: 28, fontWeight: "800", color: "#0F172A", marginBottom: 20, letterSpacing: -0.5 },
  divider: { height: 1, backgroundColor: "#E2E8F0", marginBottom: 20 },
  sectionTitle: { fontSize: 14, fontWeight: "700", color: "#94A3B8", marginBottom: 8, textTransform: "uppercase" },
  description: { fontSize: 16, color: "#334155", lineHeight: 24 },
  backButton: { backgroundColor: "#EEF2FF", paddingVertical: 16, borderRadius: 8, alignItems: "center", borderWidth: 1, borderColor: "#C7D2FE" },
  backButtonText: { color: "#4F46E5", fontWeight: "700", fontSize: 16 },
});