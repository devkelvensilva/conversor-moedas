import { Text, TouchableOpacity } from "react-native";
import { style } from "./styles";


export default function Button({ label, variant = "primary", onPress }) {

  return (
    <TouchableOpacity style={[
        style.button,
        variant === 'primary' ? style.buttonPrimary : style.buttonSecondary
    ]}>

      <Text style={style.buttonText}>{ label }</Text>

    </TouchableOpacity>
  );
}
