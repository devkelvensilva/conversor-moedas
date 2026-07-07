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
import { exchangerateAPI } from "../../services/moedasApi";
import { useState } from "react";

export default function Home() {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('BRL');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(null);

  async function verMoeda() {
    if (!amount || isNaN(amount)) {
      Alert.alert("Aviso", "Por favor, digite um valor numérico válido.");
      return;
    }

    try {
      setLoading(true);
      
      // Busca as taxas com base na moeda de origem (ex: USD)
      const dados = await exchangerateAPI(fromCurrency);
      
      // Trata a busca em maiúsculas de forma dinâmica
      const moedaDestino = toCurrency.toUpperCase();
      const rate = dados.rates[moedaDestino];
      console.log(rate)
      if (rate) {
        setExchangeRate(rate);
        
        // Faz o cálculo da conversão
        const valorConvertido = (parseFloat(amount) * rate).toFixed(2);
        setResult(valorConvertido);
      } else {
        Alert.alert("Erro", "Moeda de destino não encontrada nos dados da API.");
      }

    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível buscar a taxa de câmbio.");
    } finally {
      setLoading(false);
    }
  }

  // Função para inverter as moedas selecionadas ao clicar no botão ↑ ↓
  function inverterMoedas() {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  }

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
                <Button
                  variant="primary"
                  key={moeda.code}
                  label={moeda.code}
                  onPress={() => setFromCurrency(moeda.code)}
                  isSelected={fromCurrency === moeda.code} 
                />
              ))}
            </View>

            <Input
              label="Valor: "
              placeholder="0.00"
              placeholderTextColor="#b7b7ca"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount} 
            />

            <TouchableOpacity style={styles.swapButton} onPress={inverterMoedas}>
              <Text style={styles.swapButtonText}>↑ ↓</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Para:</Text>

            <View style={styles.moedaCard}>
              {moedas.map((moeda) => (
                <Button
                  variant="secondary"
                  key={moeda.code}
                  label={moeda.code}
                  onPress={() => setToCurrency(moeda.code)}   
                  isSelected={toCurrency === moeda.code}              
                />
              ))}
            </View>

          </View>

          <TouchableOpacity 
            style={styles.convertButton} 
            onPress={verMoeda}
            disabled={loading}
          >
            <Text style={styles.swapButtonText}>
              {loading ? "A carregar..." : "Converter"}
            </Text>
          </TouchableOpacity>

          <Resultado resultado={result} moedaDestino={toCurrency} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}