import api from './axios.js'

//asionrkona arrow funkcija
export const getPizze = async () => {
    try{
        const response = await api.get('/pizze')
        return response.data
    } catch (error){
        console.error("Greška u dohvaćanju pizze:", error)
        throw error
    }
}

export const getPizzaByNaziv = async(naziv) => {
    try{
        const response = await api.get('/pizze/${naziv}')
        return response.data
    } 
    catch (error){
        console.error("Greška u dohvaćanju pizze:", error)
        throw error
    }
}