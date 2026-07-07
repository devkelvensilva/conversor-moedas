import axios from "axios"


const BASE_URL = "https://api.exchangerate-api.com/v4/latest"

export async function exchangerateAPI(moeda) {

    try {
        const resposta = await axios(`${BASE_URL}/${moeda}`)
        return resposta.data
    } catch (error) {
        console.log(`Nao foi possivel conectar api ${error}`)
    }
}