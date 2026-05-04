"use client";

import { Document, Page, Text, View, StyleSheet, PDFDownloadLink } from "@react-pdf/renderer";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const styles = StyleSheet.create({
  page: { padding: 30, fontFamily: "Helvetica" },
  title: { fontSize: 24, marginBottom: 20, color: "#0f172a" },
  section: { margin: 10, padding: 10 },
  header: { fontSize: 18, marginBottom: 10, fontWeight: "bold" },
  text: { fontSize: 12, marginBottom: 5, color: "#475569" },
  row: { flexDirection: "row", justifyContent: "space-between", borderBottom: 1, borderColor: "#e2e8f0", paddingVertical: 5 },
});

const MyDocument = ({ history, user }: { history: any[], user: any }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>MindBridge Wellness Report</Text>
      <View style={styles.section}>
        <Text style={styles.header}>User Information</Text>
        <Text style={styles.text}>Name: {user?.anonymousMode ? "Anonymous" : user?.name}</Text>
        <Text style={styles.text}>Date Generated: {new Date().toLocaleDateString()}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.header}>Recent Assessments</Text>
        {history.map((item, i) => (
          <View key={i} style={styles.row}>
            <Text style={styles.text}>{new Date(item.createdAt).toLocaleDateString()}</Text>
            <Text style={styles.text}>{item.type}</Text>
            <Text style={styles.text}>{item.severity}</Text>
            <Text style={styles.text}>Score: {item.totalScore}</Text>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);

export function AssessmentReport({ history, user }: { history: any[], user: any }) {
  return (
    <PDFDownloadLink document={<MyDocument history={history} user={user} />} fileName="wellness-report.pdf">
      {({ loading }) => (
        <Button variant="outline" size="sm" disabled={loading} className="gap-2">
          <Download className="h-4 w-4" />
          {loading ? "Generating PDF..." : "Export Report"}
        </Button>
      )}
    </PDFDownloadLink>
  );
}
