import { useRef, useState } from "react";
import type { CityData, CityDataResponse } from "../types/CityData";

type Props= {
    handleAddCity: (city:CityData)=>void;
}

function SearchCity({handleAddCity}:Props) {
const [results,setResults]=useState<CityData[]>([])
const newRef=useRef<HTMLInputElement>(null)
const handleSearch=async (e:React.ChangeEvent<HTMLInputElement>)=>{
    const newQuery=e.target.value;
    if (newQuery.length <3) {
        setResults([]);
        return;
    }


   const fetchCities=async()=>{
    const response=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${newQuery}&count=10&language=en&format=json`)
    const data:CityDataResponse=await response.json()
    setResults(data.results ?? [])
   }
   fetchCities()
 
   
}
const handleAddCityClick=(city:CityData)=>{
handleAddCity({...city, updatedAt:new Date()});
setResults([]);
if (newRef.current) {
    newRef.current.value="";
}
}

    return (
        <div>
           <div className="flex  items-center gap-3">
             <input ref={newRef} type="text" className="w-[90%] h-10 bg-gray-200 text-black  rounded-lg mt-2 py-6 px-3 " placeholder="Search City"  onChange={handleSearch} /> 
             <button className="bg-orange-500  rounded-md h-12 mt-2 px-10 text-gray-100 font-bold cursor-pointer hover:bg-orange-600 transition-all duration-300  tracking-wider" >Search</button>
           </div>
              {results.length > 0 && <div className="flex flex-col gap-3 border-2 border-gray-400  bg-gray-200 w-[90%] rounded-lg overflow-auto max-h-35 z-10 px-3">
                {results.map((result) => (
                    <div onClick={()=>handleAddCityClick(result)} className="border p-2 rounded-lg border-gray-400 cursor-pointer hover:bg-gray-300 cursor-pointer transition-all duration-300" key={result.id}>{result.name} , {result.country}</div>
                ))}
              </div>}
        </div>
       
    )
}

export default SearchCity