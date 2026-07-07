import React from "react";
import { View, Text } from "react-native";
import { styles } from "./styles"

export function Resultado({ resultado, moedaDestino }) {
  
  if (!resultado) {
    return null; 
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Resultado:</Text>
      <Text style={styles.valor}>
        {moedaDestino === "BRL" ? "R$ " : `${moedaDestino} `}
        {resultado}
      </Text>
    </View>
  );
}

