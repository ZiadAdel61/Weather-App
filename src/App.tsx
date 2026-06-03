import Header from "./components/Header";
import SearchCity from "./components/SearchCity";
import { useState, useEffect } from "react";
import type { CityData } from "./types/CityData";
import WeatherCard from "./components/WeatherCard";


function App() {
  const [cities, setCities] = useState<CityData[]>([]);

  const handleAddCity = (city: CityData) => {
    setCities(prev => [...prev, city]);     
    }

    const handleRemoveCity = (id:number) => {
      setCities(prev => prev.filter(c => c.id !== id));
    }
    
    const touchCities = () => {
      let citiesCopy: CityData[] = [...cities];
      citiesCopy = citiesCopy.map(city => ({ ...city, updatedAt: new Date() }))
      setCities(citiesCopy);

    }
     useEffect(() => {
        const interval = setInterval(() => {
          touchCities();
        }, 5000)
        return () => clearInterval(interval)
      }, [cities])
    return (
      <div className="py-10 px-16 bg-gradient-to-br from-blue-700 to-indigo-950 min-h-screen flex flex-col  gap-6">
        <Header />
        <SearchCity handleAddCity={handleAddCity} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cities.map((city) => (
            <WeatherCard key={city.id} city={city} handleRemoveCity={handleRemoveCity} />
          ))}
        </div>
      </div>
    )
  }

  export default App
