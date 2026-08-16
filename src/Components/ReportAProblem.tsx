import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { s, vs } from "react-native-size-matters";

const ReportAProblem = () => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Report a Problem</Text>

      {/* We're Here to Help */}
      <Text style={styles.heading}>We're Here to Help</Text>

      <Text style={styles.paragraph}>Thank you for using QuikDoc.</Text>

      <Text style={styles.paragraph}>
        If you have encountered a bug, unexpected behavior, or another problem
        while using the App, we'd appreciate hearing from you.
      </Text>

      {/* Before Reporting */}
      <Text style={styles.heading}>Before Reporting a Problem</Text>

      <Text style={styles.paragraph}>
        If possible, please make sure you are using the latest version of
        QuikDoc and try restarting the App.
      </Text>

      <Text style={styles.paragraph}>
        If the problem continues, send us the details below.
      </Text>

      {/* What to Include */}
      <Text style={styles.heading}>What to Include</Text>

      <Text style={styles.paragraph}>Please provide:</Text>

      <View style={styles.bulletContainer}>
        <Text style={styles.bullet}>• A short description of the problem</Text>

        <Text style={styles.bullet}>• What you were trying to do</Text>

        <Text style={styles.bullet}>• What happened</Text>

        <Text style={styles.bullet}>• What you expected to happen</Text>

        <Text style={styles.bullet}>• Your device model</Text>

        <Text style={styles.bullet}>• Your operating-system version</Text>

        <Text style={styles.bullet}>• Your QuikDoc version</Text>
      </View>

      <Text style={styles.paragraph}>
        If possible, include a screenshot or screen recording showing the
        problem.
      </Text>

      <Text style={styles.warning}>
        Please do not send passwords, private documents, or other sensitive
        personal information in your report.
      </Text>

      {/* Contact */}
      <Text style={styles.heading}>Contact</Text>

      <Text style={styles.contactLabel}>Developer:</Text>

      <Text style={styles.contactName}>AmirHossein Khoshsorour</Text>

      <Text style={styles.paragraph}>
        Email: <Text style={styles.email}>ahvakiax@gmail.com</Text>
      </Text>

      <Text style={styles.thankYou}>
        Thank you for helping improve QuikDoc.
      </Text>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

export default ReportAProblem;

const styles = StyleSheet.create({
  container: {
    paddingTop: vs(10),

    flex: 1,
    backgroundColor: "white",
  },

  contentContainer: {
    paddingHorizontal: s(18),
    paddingTop: vs(10),
    paddingBottom: vs(30),
  },

  title: {
    fontSize: s(24),
    fontWeight: "700",
    color: "#111",
    marginBottom: vs(6),
  },

  heading: {
    fontSize: s(18),
    fontWeight: "700",
    color: "#111",
    marginTop: vs(18),
    marginBottom: vs(8),
  },

  paragraph: {
    fontSize: s(14),
    lineHeight: vs(21),
    color: "#333",
    marginBottom: vs(10),
  },

  bulletContainer: {
    marginLeft: s(8),
    marginBottom: vs(8),
  },

  bullet: {
    fontSize: s(14),
    lineHeight: vs(22),
    color: "#333",
    marginBottom: vs(3),
  },

  warning: {
    fontSize: s(14),
    lineHeight: vs(21),
    color: "#333",
    fontWeight: "600",
    marginTop: vs(5),
    marginBottom: vs(10),
  },

  contactLabel: {
    fontSize: s(14),
    color: "#333",
    marginBottom: vs(2),
  },

  contactName: {
    fontSize: s(15),
    fontWeight: "700",
    color: "#111",
    marginBottom: vs(5),
  },

  email: {
    color: "#333",
  },

  thankYou: {
    fontSize: s(14),
    lineHeight: vs(21),
    color: "#333",
    marginTop: vs(15),
  },

  bottomSpacing: {
    height: vs(30),
  },
});
