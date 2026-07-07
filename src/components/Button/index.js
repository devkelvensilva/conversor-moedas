import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { style } from "./styles"; // Importa o estilo modificado acima

export default function Button({
  label,
  variant = "primary",
  onPress,
  isSelected,
}) {
  return (
    <TouchableOpacity
      style={[
        style.button,
        isSelected &&
          (variant === "primary" ? style.buttonPrimary : style.buttonSecondary),
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={style.buttonText}>{label}</Text>
    </TouchableOpacity>
  );
}