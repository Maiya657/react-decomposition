import { WeatherCondition } from "../components/Weather/conditions";

export const WeatherConditionMapper = (cond: WeatherCondition): React.ReactNode => {
  switch (cond) {
    case (WeatherCondition.Sunny):
      return (<>☀️</>);
    case (WeatherCondition.Cloudy):
      return (<>⛅️</>);
    case (WeatherCondition.Rainy):
      return (<>🌧️</>);
    case (WeatherCondition.Storm):
      return (<>⛈️</>);
    case (WeatherCondition.Snowy):
      return (<>🌨️</>);
    default:
      return (<></>);
  }
};
