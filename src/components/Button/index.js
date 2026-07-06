import { Text, TouchableOpacity } from "react-native";
import { style } from "./styles";


export default function Button({ label, variant = "primary", ...rest }) {

  return (
    <TouchableOpacity style={[
        style.button,
        variant === 'primary' ? style.buttonPrimary : style.buttonSecondary
    ]} {...rest}>

      <Text style={style.buttonText}>{label}</Text>

    </TouchableOpacity>
  );
}
