import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import sun_icon from './sun.png';
import cloudy_icon from './cloudy.png';
import rainny_icon from './rainny.png';

const Weather = () => {
    const [weatherData, setWeatherData] = useState(false)
    const inputRef = useRef(null)

    const getWeatherData = async (city) => {
        if(city === ""){
            setWeatherData(false);
            alert("please enter your city")
            return;
        }
        try {
            const url = `https://api.weatherapi.com/v1/current.json?key=${import.meta.env.VITE_APP_ID}&q=${city}`
            const response = await fetch(url)
            const data = await response.json()
            console.log(data)
            setWeatherData({
                humidity: data.current.humidity,
                wind: data.current.wind_kph,
                location: data.location.name,
                country: data.location.country,
                condition: data.current.condition.text,
                condition_icon: "https:" + data.current.condition.icon,
                temperature: data.current.temp_c,
                feels_like: data.current.feelslike_c,
            })
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getWeatherData("Dhaka")
    }, [])

    return (
        <div className='weather'>
            <div className='search-bar'>
                <input ref={inputRef} type="text" placeholder='Search for a city' />
                <i className="bx bx-search" onClick={() => { getWeatherData(inputRef.current.value) }}></i>
            </div>

            {weatherData ? <>
                <img src={weatherData.condition_icon} alt='condition' className='weather_icon' />
                <p className='temperature'>{weatherData.temperature}°c</p>
                <p className='location'>{weatherData.location},{weatherData.country}</p>
                <p className='condition'>{weatherData.condition}</p>
                <p className='feels-like'>{weatherData.feels_like}°</p>

                <div className='weather-data'>
                    <div className='col-data'>
                        <div className='col'>
                            <i className="bx bx-cloud-rain"></i>
                        </div>
                        <div className="text-box">
                            <p>{weatherData.humidity} %</p>
                            <span>Humidity</span>
                        </div>
                    </div>
                    <div className='col-data'>
                        <div className='col'>
                            <i className="bx bx-wind"></i>
                        </div>
                        <div className="text-box">
                            <p>{weatherData.wind} Kph</p>
                            <span>Wind Speed</span>
                        </div>
                    </div>
                </div>
            </>:<>
            <p className='loading'>loading.....</p>
            </>}
            
        </div>
    )
}

export default Weather