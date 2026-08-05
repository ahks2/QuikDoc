import { ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import VaultsCards from "../Components/VaultsCards/VaultsCards";
import { vs, s } from "react-native-size-matters";

const Vaults = () => {
  return (
    <ScrollView contentContainerStyle={styles.containerParent}>
      <View style={styles.containerRow}>
        <VaultsCards
          documentLogo={"alarm-check"}
          documentName={
            "Annual Business Performance Review and Strategic Growth Roadmap"
          }
        />
        <VaultsCards
          documentLogo={"album"}
          documentName={
            "Comprehensive Research Documentation for the Development, Testing, Deployment, and Long-Term Maintenance of the Enterprise Resource Management Platform"
          }
        />
      </View>
      <View style={styles.containerRow}>
        <VaultsCards documentLogo={"safe"} documentName={"Notes"} />
        <VaultsCards
          documentLogo={"access-point"}
          documentName={"Project Plan"}
        />
      </View>
      <View style={styles.containerRow}>
        <VaultsCards
          documentLogo={"account"}
          documentName={"Quarterly Financial Report"}
        />
        <VaultsCards
          documentLogo={"air-humidifier"}
          documentName={"Software Requirements Specification Document"}
        />
      </View>
    </ScrollView>
  );
};

export default Vaults;

const styles = StyleSheet.create({
  containerParent: { paddingVertical: vs(15) },
  containerRow: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-evenly",
    // paddingVertical: vs(15),
    marginTop: vs(15),
  },
});
