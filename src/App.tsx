import './App.css'
import Navigation from './components/Navigation/Navigation';
import type { Link as NavigationLink } from './components/Navigation/Navigation';
import News, { type Item } from './components/News/News';
import type { Link } from './components/NewsNavigation/NewsNavigation';
import Popular from './components/Popular/Popular';
import { type Popular as PopularType } from './components/Popular/Popular';
import Searcher from './components/Searcher/Searcher';
import Program from './components/TvProgram/TvProgram';
import type { Program as ProgramType } from './components/TvProgram/TvProgram';
import Weather from './components/Weather/Weather';
import type { Weather as WeatherType } from './components/Weather/Weather';
import { WeatherCondition } from "./components/Weather/conditions";

function App() {
  const siteSettings: {
    topLinks: Link[],
    items: Item[],
    navigation: NavigationLink[],
    weather: WeatherType,
    popular: {
      title: string,
      href: string,
      populars: PopularType[],
    },
    program: {
      title: string,
      href: string,
      programs: ProgramType[],
    },
  } = {
    topLinks: [
      { title: "Сейчас в СМИ", href: "#" },
      { title: "В России", href: "#" },
      { title: "Рекомендуем", href: "#" },
    ],
    items: [
      { text: "Первая новость", icon: "🇷🇺" },
      { text: "Вторая новость", link: "#", icon: "🎶" },
      { text: "Третья новость", icon: "📰" },
      { text: "Четвертая новость", icon: "🥬" },
    ],
    navigation: [
      { title: "Видео", href: "#" },
      { title: "Картинки", href: "#" },
      { title: "Новости", href: "#" },
      { title: "Карты", href: "#" },
      { title: "Маркет", href: "#" },
      { title: "Переводчик", href: "#" },
      { title: "Эфир", href: "#" },
      { title: "Красота", href: "#" },
    ],
    weather: {
      title: "Погода",
      href: "#",
      weatherCondition: WeatherCondition.Sunny,
      temperature: "+10",
      temperatureMorning: "+7",
      temperatureDay: "+10",
      temperatureEvening: "+4",
    },
    popular: {
      title: "Посещаемое",
      href: "#",
      populars: [
        {
          chapterNews: "Недвижимость",
          articleAbout: "- о сталинках",
        },
        {
          chapterNews: "Маркет",
          articleAbout: "- люстры и светильники",
        },
        {
          chapterNews: "Авто.ру",
          articleAbout: "- привод 4х4 до 500 000",
        },
      ]
    },
    program: {
      title: "ТВ Программа",
      href: "#",
      programs: [
        {
          time: "02:00",
          programName: "ТНТ. Best",
          tvChannel: "TNT Internatinal",
        },
        {
          time: "02:15",
          programName: "Джинглики",
          tvChannel: "Карусель INT",
        },
        {
          time: "02:25",
          programName: "Наедине со всеми",
          tvChannel: "Первый",
        },
      ]
    }
  };

  const { topLinks, items, navigation, weather, popular, program } = siteSettings;

  return (
    <>
      <div className="mainConteiner">
        <News topLinks={topLinks} items={items} />
        <Navigation links={navigation} />
        <Searcher />
        <img src="https://picsum.photos/1000/100" alt="Banner picture" />
        <div className="wrapContainer">
          <Weather weather={weather} />
          <Popular {...popular} />
          <Program {...program} />
        </div>
      </div>
    </>

  );
}

export default App