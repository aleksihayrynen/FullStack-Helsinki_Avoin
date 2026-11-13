import axios from 'axios'
const baseUrl = 'https://studies.cs.helsinki.fi/restcountries/api/all'


const getAllCountryNames = () => {
    const request = axios.get(baseUrl)
    return request.then(response => response.data)

}




export default {
    getAllCountryNames: getAllCountryNames
    //   create: create, 
    //   update: update 
}