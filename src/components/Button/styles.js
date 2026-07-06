import { StyleSheet } from "react-native";
import styles, { colors } from "../../styles/colors"

export const style = StyleSheet.create({
    button:{
        backgroundColor: colors.secondary,
        paddingHorizontal: 16,
        paddingVertical: 8,
        margin: 4,
        borderRadius: 8
    },
    buttonText:{
        color: colors.text,
        fontWeight: '500'
    },
    buttonPrimary:{
        backgroundColor: colors.primary
    },
    buttonSecondary:{
        backgroundColor: colors.secondary
    }
})