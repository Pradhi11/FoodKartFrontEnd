import { Platform } from "react-native"

export const GOOGLE_MAP_APIKEY= ''
export const BASE_URL =  Platform.OS === 'android' ? 'http://10.0.2.2:3000/api' : 'http://localhost:3000/api'
export const SOCKET_URL =  Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000'