import { WeatherConditionMapper } from "../../mappers/weather";
import type { WeatherCondition } from "./conditions";

type Props = {
  weather: Weather;
}

export type Weather = {
  href: string;
  title: string;
  weatherCondition: WeatherCondition;
  temperature: string;
  temperatureDay: string;
  temperatureMorning: string;
  temperatureEvening: string;
}

function Weather({weather}: Props) {
  return (
    <div className="columnContainer offers">
      <a href={weather.href}>{weather.title}</a>
      <div className="weatherContainer">
        <div className="weatherActual">
          {WeatherConditionMapper(weather.weatherCondition)}
          <span className="weatherTemperature">{weather.temperature}°</span>
        </div>
        <div className="weatherDetails">
          <div className="weatherMorning">
            Утром {weather.temperatureMorning}°
          </div>
          <div className="weatherDay">
            Днем {weather.temperatureDay}°
          </div>
          <div className="weatherEvening">
            Вечером {weather.temperatureEvening}°
          </div>
        </div>
      </div>
    </div>
  )
} 

export default Weather
