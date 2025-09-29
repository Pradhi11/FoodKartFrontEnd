import { View, Text } from 'react-native'
import React, { FC } from 'react'
import axios from 'axios'
import {GOOGLE_MAP_APIKEY} from './config'
import { updateUserLocation } from './authService'

export const reverseGeoCode = async(latitude:number, langitude:number,setUser:any)=>{

    try {

        const response = await axios.get('')

        if(response.data.status == 'OK'){
            const address = response.data.result[0].formatted_address;
            updateUserLocation({liveLocation:{latitude,langitude},address},setUser)

        }else{
            console.log("Geo code failed")
        }
        
    } catch (error) {
         console.log("Geo code failed",error)
    }
}