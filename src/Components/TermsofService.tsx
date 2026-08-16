import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { s, vs } from "react-native-size-matters";

const TermsofService = () => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>QuikDoc Terms of Service</Text>

      <Text style={styles.effectiveDate}>Effective Date: August 16, 2026</Text>

      <Text style={styles.paragraph}>Welcome to QuikDoc.</Text>

      <Text style={styles.paragraph}>
        QuikDoc is a document and photo organization application developed by{" "}
        <Text style={styles.bold}>AmirHossein Khoshsorour</Text>. By using the
        App, you agree to these Terms of Service.
      </Text>

      {/* 1 */}
      <Text style={styles.heading}>1. Use of the App</Text>

      <Text style={styles.paragraph}>
        You may use QuikDoc to capture, store, organize, and view documents and
        photos on your device.
      </Text>

      <Text style={styles.paragraph}>
        You agree to use the App only for lawful purposes and in accordance with
        applicable laws and regulations.
      </Text>

      {/* 2 */}
      <Text style={styles.heading}>2. Your Content</Text>

      <Text style={styles.paragraph}>
        You retain ownership of the photos, documents, and other content that
        you store or manage using QuikDoc.
      </Text>

      <Text style={styles.paragraph}>
        QuikDoc does not claim ownership of your content.
      </Text>

      <Text style={styles.paragraph}>
        You are responsible for the content you store in the App and for
        ensuring that you have the necessary rights to use or store that
        content.
      </Text>

      {/* 3 */}
      <Text style={styles.heading}>3. Local Storage</Text>

      <Text style={styles.paragraph}>
        The current version of QuikDoc stores application data locally on your
        device.
      </Text>

      <Text style={styles.paragraph}>
        QuikDoc does not currently provide an online backup or cloud-storage
        service.
      </Text>

      <Text style={styles.paragraph}>
        You are responsible for maintaining your own backups of important
        documents and photos.
      </Text>

      <Text style={styles.paragraph}>
        The developer is not responsible for the loss of data resulting from
        device failure, accidental deletion, operating-system changes,
        application removal, or other circumstances affecting your device's
        local storage.
      </Text>

      {/* 4 */}
      <Text style={styles.heading}>
        4. Camera and Media Library Permissions
      </Text>

      <Text style={styles.paragraph}>
        QuikDoc may request access to your camera and media library.
      </Text>

      <Text style={styles.paragraph}>
        These permissions are used to provide features such as capturing
        documents and accessing photos.
      </Text>

      <Text style={styles.paragraph}>
        You can manage these permissions through your device settings.
        Restricting permissions may prevent certain QuikDoc features from
        working.
      </Text>

      {/* 5 */}
      <Text style={styles.heading}>5. Availability</Text>

      <Text style={styles.paragraph}>
        The developer aims to keep QuikDoc functional and reliable but does not
        guarantee that the App will always be available, error-free, or
        compatible with every device or operating-system version.
      </Text>

      <Text style={styles.paragraph}>
        Features may be changed, updated, suspended, or removed in future
        versions.
      </Text>

      {/* 6 */}
      <Text style={styles.heading}>6. Disclaimer</Text>

      <Text style={styles.paragraph}>
        QuikDoc is provided on an "as is" and "as available" basis to the extent
        permitted by applicable law.
      </Text>

      <Text style={styles.paragraph}>
        The developer makes no guarantees that the App will be completely free
        from errors or interruptions.
      </Text>

      {/* 7 */}
      <Text style={styles.heading}>7. Limitation of Liability</Text>

      <Text style={styles.paragraph}>
        To the maximum extent permitted by applicable law, the developer is not
        responsible for losses resulting from the use of the App, including loss
        of locally stored documents, photos, or other data.
      </Text>

      <Text style={styles.paragraph}>
        Nothing in these Terms excludes or limits liability where doing so would
        be unlawful.
      </Text>

      {/* 8 */}
      <Text style={styles.heading}>8. Changes to These Terms</Text>

      <Text style={styles.paragraph}>
        These Terms of Service may be updated when QuikDoc's functionality or
        services change.
      </Text>

      <Text style={styles.paragraph}>
        The updated version will include a new effective date.
      </Text>

      {/* 9 */}
      <Text style={styles.heading}>9. Contact</Text>

      <Text style={styles.paragraph}>
        If you have questions about these Terms of Service, you can contact:
      </Text>

      <Text style={styles.contactName}>AmirHossein Khoshsorour</Text>

      <Text style={styles.paragraph}>
        Email: <Text style={styles.email}>ahvakiax@gmail.com</Text>
      </Text>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

export default TermsofService;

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
