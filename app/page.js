"use client"
import React, { useState } from "react";
const page =()=>{
  const [city,setCity]=useState("")
  const [weather, setWeather]=useState(null)
    const [darkMode,setDarkMode]=useState(true)

  const fetchWeather = async()=>{
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=5d41f700553be8cf23c21c4f52c2eb42&units=metric`)
    const data = await response.json()
    if(data.cod === 200) {
      setWeather(data)
    } else {
      setWeather(null)
      alert("City not found. Please try again.")
    }
  }
 return (
  <main style={{
    backgroundColor: darkMode ? "#2b2b48" : "#f0f0f0",
    minHeight:"100vh",
    minWidth:"100vw",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
  }}>
  <label className="toggle">
    <input type="checkbox" checked={darkMode} onChange={()=> setDarkMode(!darkMode)}/>
    <span className="slider"></span>
  </label>
  
  <div id="container" style={{
    backgroundColor: darkMode ?"#1e1e2e" : "#ffffff", color: darkMode ? "white" : "#1a1a2e"
  }}>
    <h1>Weather App</h1>
    <input type="text" placeholder="Enter the city name" value={city} 
    onChange={(e)=>setCity(e.target.value)} style={{
      backgroundColor: darkMode ?"#2a2a3e" : "#e0e0e0", color: darkMode ? "white" : "#1a1a2e"
    }}/>
    <button onClick={fetchWeather} style={{
      backgroundColor: darkMode ? "#6c63ff" : "#4a90e2",
    }}>Search</button>
    
  {weather && (
    <section id="result">
      
      <p>City: {weather.name}</p>
      <p>Temperature: {weather.main.temp}°C</p>
      <p>Condition: {weather.weather[0].description}</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Wind Speed: {weather.wind.speed} m/s</p>
    
  
</section>
)}
  </div>
  </main>
 )
};
export default page;