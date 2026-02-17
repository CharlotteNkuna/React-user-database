import axios from "axios";


//creating constant called api- connection to the api
export const API = axios.create(
    {
        //create own port
        baseURL: 'http://localhost:2025/api/'
    }
)