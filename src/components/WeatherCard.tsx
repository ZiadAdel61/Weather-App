import { useState ,useEffect} from "react";
import type { CityData } from "../types/CityData";
import type { WeatherDataResponse } from "../types/WeatherData";
import { weatherCodeDescription } from "../utils/getWeatherCodeDescription";

import { getWeatherCodeIcon } from "../utils/getWeatherCodeIcon";
import { Trash2 } from "lucide-react";

type Props ={
  city:CityData;
  handleRemoveCity:(id:number)=>void
}
function WeatherCard({city, handleRemoveCity}: Props ) {
   const [weather,setWeather]=useState<WeatherDataResponse | null>(null);

const fetchWeather=async()=>{
  const response=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`)  
  const data:WeatherDataResponse=await response.json()
  setWeather(data)

}
useEffect(()=>{
  fetchWeather()
}, [city.updatedAt])

    return (
        <div className=" flex  flex-col  gap-4 bg-blue-400 text-black rounded-xl p-6 shadow-sm shadow-gray-400 cursor-pointer hover:shadow-gray-500 hover:shadow-md transition-all duration-300 mt-5 border-2 border-gray-300 ">
            <div className=" flex  items-center justify-between ">
                <h1 className="text-3xl font-lg">{city.name},{city.country}</h1>
                <div className="cursor-pointer text-red-600 hover:text-red-700  hover:scale-110 transition-all duration-300" onClick={()=>handleRemoveCity(city.id)}><Trash2 size={26} /></div>
            </div>
            <p className="text-5xl font-bold">{Math.round(weather?.current_weather.temperature?? 0)} {weather?.current_weather_units.temperature}</p>
            <p className="text-xl">{weatherCodeDescription(weather?.current_weather.weathercode ?? 0)} {getWeatherCodeIcon(weather?.current_weather.weathercode ?? 0)}</p>
            <p className="text-lg "> wind speed: {weather?.current_weather.windspeed} {weather?.current_weather_units.windspeed}</p> 
            <p className="text-sm text-gray-800 ">last Updated at: {city.updatedAt.toLocaleString()}</p>
            
        </div>
    )
}

export default WeatherCard
