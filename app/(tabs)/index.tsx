import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";
import { styles } from "./styles";

export default function App() {
  const systemTheme = useColorScheme();
  const [theme, setTheme] = useState(systemTheme);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const colors =
    theme === "dark"
      ? {
          background: "#121212",
          card: "#1e1e1e",
          text: "#ffffff",
        }
      : {
          background: "#f5f6fa",
          card: "#ffffff",
          text: "#000000",
        };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      
      {/* BOTÃO TEMA */}
      <TouchableOpacity
        onPress={toggleTheme}
        style={styles.themeButton}
      >
        <Text style={{ color: colors.text }}>
          Modo {theme === "dark" ? "Light ☀️" : "Dark 🌙"}
        </Text>
      </TouchableOpacity>

      <ScrollView style={styles.content}>

        {/* HEADER */}
        <View style={styles.logoti}>
          <Image
            source={require("../../assets/images/react-logo.png")}
            style={styles.logo}
          />
          <Text style={[styles.title, { color: colors.text }]}>
            Painel SEDUC
          </Text>
        </View>

        {/* CARDS */}
        <View style={styles.cards}>
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={styles.cardTitle1}>12</Text>
            <Text style={{ color: colors.text }}>Aulas</Text>
          </View>

          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={styles.cardTitle1}>30</Text>
            <Text style={{ color: colors.text }}>Alunos</Text>
          </View>

          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={styles.cardTitle1}>5</Text>
            <Text style={{ color: colors.text }}>Projetos</Text>
          </View>

          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={styles.cardTitle1}>2</Text>
            <Text style={{ color: colors.text }}>Pendências</Text>
          </View>
        </View>

        {/* BOTÕES */}
        <TouchableOpacity style={styles.button1}>
          <Text style={styles.buttonText1}>Conquista</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button2}>
          <Text style={styles.buttonText2}>Configuração</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button3}>
          <Text style={styles.buttonText3}>Ver</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}