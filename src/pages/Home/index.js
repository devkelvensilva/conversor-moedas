import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import Button from "../../components/Button";
import styles from "./styles";
import { moedas } from "../../constants/moedas";
import { Input } from "../../components/Input";
import { Resultado } from "../../components/Resultado";

export default function Home() {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <StatusBar style="light" />

          <View style={styles.header}>
            <Text style={styles.title}>Conversor de Moedas</Text>
            <Text style={styles.subtitle}>
              Converta valores entre diferentes moedas
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>De:</Text>

            <View style={styles.moedaCard}>
              {moedas.map((moeda) => (
                <Button variant="primary" key={moeda.code} label={moeda.code} />
              ))}
            </View>

            <Input
              label="Valor: "
              placeholder="0.00"
              placeholderTextColor="#b7b7ca"
              keyboardType="numeric"
            />

            <TouchableOpacity style={styles.swapButton}>
              <Text style={styles.swapButtonText}>↑ ↓</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Para:</Text>
            <View style={styles.moedaCard}>
              {moedas.map((moeda) => (
                <Button variant="secondary" key={moeda.code} label={moeda.code} />
              ))}
            </View>

          </View>

          <TouchableOpacity style={styles.convertButton}>
            <Text style={styles.swapButtonText}>
              Converter
            </Text>
          </TouchableOpacity>

          <Resultado />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
