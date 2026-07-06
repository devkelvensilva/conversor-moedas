import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import Button from "../../components/Button";
import styles from "./styles";
import { currencies } from '../../constants/currencies'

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

            <View>
              {currencies.map( currency => (
                <Button
                  variant="primary"
                  key={currency.code}
                />
              ))}

            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
