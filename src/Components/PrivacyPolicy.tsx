import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { s, vs } from "react-native-size-matters";

const PrivacyPolicy = () => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>QuikDoc Privacy Policy</Text>

      <Text style={styles.effectiveDate}>Effective Date: August 16, 2026</Text>

      <Text style={styles.paragraph}>
        QuikDoc ("the App") is developed by{" "}
        <Text style={styles.bold}>AmirHossein Khoshsorour</Text>.
      </Text>

      <Text style={styles.paragraph}>
        This Privacy Policy explains how QuikDoc handles information when you
        use the App.
      </Text>

      {/* 1 */}
      <Text style={styles.heading}>1. Information We Collect</Text>

      <Text style={styles.paragraph}>
        QuikDoc is designed to work locally on your device.
      </Text>

      <Text style={styles.paragraph}>
        The App does not currently require you to create an account, provide an
        email address, or provide a password.
      </Text>

      <Text style={styles.paragraph}>
        QuikDoc may access photos and media on your device when you use features
        that require access to your device's media library or camera.
      </Text>

      <Text style={styles.paragraph}>
        Information created within the App, such as vaults, categories, and
        information associated with documents or photos, may be stored locally
        on your device.
      </Text>

      {/* 2 */}
      <Text style={styles.heading}>2. Photos and Documents</Text>

      <Text style={styles.paragraph}>
        QuikDoc may request permission to access your device's camera and media
        library so that you can capture, save, and organize documents or photos.
      </Text>

      <Text style={styles.paragraph}>
        Your photos and documents are not uploaded to a QuikDoc server or cloud
        service by the current version of the App.
      </Text>

      <Text style={styles.paragraph}>
        Your content remains on your device unless you choose to share, export,
        or otherwise transfer it using functionality provided by your device or
        another application.
      </Text>

      {/* 3 */}
      <Text style={styles.heading}>3. Data Storage</Text>

      <Text style={styles.paragraph}>
        QuikDoc uses local device storage to save information required for the
        App to function.
      </Text>

      <Text style={styles.paragraph}>
        Because this information is stored locally, deleting the App, clearing
        its application data, or otherwise modifying your device's storage may
        result in the loss of information stored by QuikDoc.
      </Text>

      <Text style={styles.paragraph}>
        You are responsible for maintaining backups of important documents and
        photos.
      </Text>

      {/* 4 */}
      <Text style={styles.heading}>4. Information We Do Not Collect</Text>

      <Text style={styles.paragraph}>
        The current version of QuikDoc does not operate an online user account
        system and does not intentionally collect:
      </Text>

      <View style={styles.bulletContainer}>
        <Text style={styles.bullet}>• Your name for an online account</Text>
        <Text style={styles.bullet}>• Your email address</Text>
        <Text style={styles.bullet}>• Your password</Text>
        <Text style={styles.bullet}>• Your documents on a remote server</Text>
        <Text style={styles.bullet}>• Your photos on a remote server</Text>
        <Text style={styles.bullet}>• Your location</Text>
        <Text style={styles.bullet}>• Your contacts</Text>
      </View>

      {/* 5 */}
      <Text style={styles.heading}>5. Third-Party Services</Text>

      <Text style={styles.paragraph}>
        QuikDoc may use third-party software libraries and services required for
        the App to operate.
      </Text>

      <Text style={styles.paragraph}>
        These libraries may process technical information according to their own
        privacy policies. QuikDoc does not intentionally use third-party
        services to upload or store your personal documents or photos on behalf
        of the App.
      </Text>

      {/* 6 */}
      <Text style={styles.heading}>6. Children's Privacy</Text>

      <Text style={styles.paragraph}>
        QuikDoc does not knowingly collect personal information from children.
      </Text>

      <Text style={styles.paragraph}>
        Because the App does not currently require an online account, users can
        use the core functionality without providing personal account
        information.
      </Text>

      {/* 7 */}
      <Text style={styles.heading}>7. Changes to This Privacy Policy</Text>

      <Text style={styles.paragraph}>
        This Privacy Policy may be updated when the App's functionality or data
        practices change.
      </Text>

      <Text style={styles.paragraph}>
        Any updated version will include a new effective date.
      </Text>

      {/* 8 */}
      <Text style={styles.heading}>8. Contact</Text>

      <Text style={styles.paragraph}>
        If you have questions about this Privacy Policy or how QuikDoc handles
        information, you can contact the developer at:
      </Text>

      <Text style={styles.contactName}>AmirHossein Khoshsorour</Text>

      <Text style={styles.paragraph}>
        Email: <Text style={styles.email}>ahvakiax@gmail.com</Text>
      </Text>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

export default PrivacyPolicy;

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
    marginBottom: vs(6),
    color: "#111",
  },

  effectiveDate: {
    fontSize: s(13),
    color: "#666",
    marginBottom: vs(20),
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

  bold: {
    fontWeight: "700",
    color: "#111",
  },

  bulletContainer: {
    marginTop: vs(2),
    marginLeft: s(8),
    marginBottom: vs(8),
  },

  bullet: {
    fontSize: s(14),
    lineHeight: vs(22),
    color: "#333",
    marginBottom: vs(3),
  },

  contactName: {
    fontSize: s(15),
    fontWeight: "700",
    color: "#111",
    marginTop: vs(5),
    marginBottom: vs(5),
  },

  email: {
    color: "#333",
  },

  bottomSpacing: {
    height: vs(30),
  },
});
