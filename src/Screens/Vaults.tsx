import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TextInput,
  Platform,
} from "react-native";
import React, { useEffect, useState } from "react";
import VaultsCards from "../Components/VaultsCards/VaultsCards";
import { vs, s } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";
import { AntDesign, MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppColors } from "../Assets/AppColors";

const Vaults = () => {
  const navigation = useNavigation();

  const [cards, setCards] = useState([]);

  const [modalVisible, setModalVisible] = useState(false);

  const [cardName, setCardName] = useState("");

  const [selectedIcon, setSelectedIcon] = useState("home");

  const icons = [
    "laptop",
    "idcard",
    "book",
    "shop",
    "picture",
    "inbox",

    "audit",
    "bank",
    "bar-chart",
    "bell",
    "home",
    "calculator",

    "car",
    "coffee",
    "comment",
    "crown",
    "file-protect",
    "fire",
    "gift",
    "heart",
  ];

  useEffect(() => {
    loadCards();
  }, []);

  const loadCards = async () => {
    try {
      const savedCards = await AsyncStorage.getItem("vaultsCards");

      if (savedCards) {
        setCards(JSON.parse(savedCards));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addCard = async () => {
    if (!cardName.trim()) {
      return;
    }

    const newCard = {
      id: Date.now().toString(),
      name: cardName,
      icon: selectedIcon,
    };

    const updatedCards = [...cards, newCard];

    setCards(updatedCards);

    await AsyncStorage.setItem("vaultsCards", JSON.stringify(updatedCards));

    setCardName("");
    setSelectedIcon("home");
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.containerParent}>
        <View style={styles.containerRow}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Gallery", {
                type: "UnAllocated",
                name: "UnAllocated",
              })
            }
          >
            <VaultsCards documentLogo={"save"} documentName={"UnAllocated"} />
          </TouchableOpacity>
          {/* Custom cards */}
          {cards.map((card) => (
            <TouchableOpacity
              key={card.id}
              onPress={() =>
                navigation.navigate("Gallery", {
                  type: card.name,
                  name: card.name,
                })
              }
            >
              <VaultsCards documentLogo={card.icon} documentName={card.name} />
            </TouchableOpacity>
          ))}

          {/* ADD CARD */}
          <TouchableOpacity
            style={styles.addCard}
            onPress={() => setModalVisible(true)}
          >
            <AntDesign name="plus" size={s(55)} color={AppColors.primary} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* ADD CARD MODAL */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Add New Card</Text>

            <TextInput
              placeholder="Card name"
              value={cardName}
              onChangeText={setCardName}
              style={styles.input}
            />

            <Text style={styles.iconTitle}>Choose an icon</Text>

            <View style={styles.iconContainer}>
              {icons.map((icon) => (
                <TouchableOpacity
                  key={icon}
                  style={[
                    styles.iconButton,
                    selectedIcon === icon && styles.selectedIcon,
                  ]}
                  onPress={() => setSelectedIcon(icon)}
                >
                  <AntDesign
                    name={icon}
                    size={s(30)}
                    color={AppColors.primary}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={addCard}>
                <Text style={styles.addText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Vaults;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },

  containerParent: {
    paddingVertical: vs(15),
    paddingHorizontal: vs(15),
  },

  containerRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    rowGap: vs(10),
    columnGap: s(15),
    // marginTop: vs(10),
  },

  addCard: {
    height: vs(200),
    width: s(150),
    borderRadius: s(30),
    backgroundColor: "white",

    justifyContent: "center",
    alignItems: "center",

    marginBottom: vs(15),

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,

    elevation: 6,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",

    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    width: "85%",
    backgroundColor: "white",
    borderRadius: s(20),
    padding: s(20),
  },

  modalTitle: {
    fontSize: Platform.OS === "android" ? s(18) : s(22),
    fontWeight: "600",
    marginBottom: vs(20),
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: s(10),
    paddingHorizontal: s(15),
    height: vs(45),
    fontSize: s(16),
  },

  iconTitle: {
    fontSize: Platform.OS === "android" ? s(12) : s(16),
    marginTop: vs(20),
    marginBottom: vs(10),
  },

  iconContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  iconButton: {
    width: s(50),
    height: s(50),
    borderRadius: s(10),
    justifyContent: "center",
    alignItems: "center",
    margin: s(5),
    borderWidth: 1,
    borderColor: "#ddd",
  },

  selectedIcon: {
    borderColor: AppColors.primary,
    borderWidth: 2,
  },

  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: s(25),
    marginTop: vs(25),
  },

  cancelText: {
    fontSize: Platform.OS === "android" ? s(15) : s(17),
    color: "#777",
  },

  addText: {
    fontSize: Platform.OS === "android" ? s(15) : s(17),
    fontWeight: "600",
    color: AppColors.primary,
  },
});
