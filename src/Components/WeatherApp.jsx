import React, { useState } from 'react'
import axios from 'axios'
import styles from '../styling/Weather.module.css';

const WeatherApp = () =>{

const [city,setCity]=useState('');
const [info ,setInfo]=useState(null);


const handleInput=(e)=>{
setCity(e.target.value)
}

const GetWeather=async()=>{
try{
const key='ce408615b58e47054e05c1fd50177c7f';
const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}`
const data=await axios.get(url)
setInfo(data);
console.log(info);
setCity('')

}
catch(err){
console.log(err);
  
}
}


  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.heading}>🌤 Weather App</h1>

        <input
          type="text"
          value={city}
          placeholder="Enter City..."
          onChange={handleInput}
          className={styles.input}
        />

        <button
          onClick={GetWeather}
          className={styles.button}
        >
          Get Weather
        </button>


        {info && (
          <div className={styles.weatherInfo}>
            <h2> {info?.data?.name}</h2>

            <p><strong>🌎 Country:</strong> {info?.data?.sys?.country}</p>

            <p>
              <strong>🌡 Temperature:</strong>
              {" "}
              {Math.floor(info?.data?.main?.temp - 273.15)}°C
            </p>

            <p>
              <strong>💧 Humidity:</strong>
              {" "}
              {info?.data?.main?.humidity}%
            </p>

            <p>
              <strong>💨 Wind Speed:</strong>
              {" "}
              {info?.data?.wind?.speed} m/s
            </p>

            <p>
              <strong>📈 Pressure:</strong>
              {" "}
              {info?.data?.main?.pressure} hPa
            </p>
          </div>
        )}
      </div>
    </div>
  );
}


export default WeatherApp;
