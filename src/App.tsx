import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Container,
  CssBaseline,
  ThemeProvider,
  createTheme,
  useMediaQuery,
} from "@mui/material";
import Loader from "./components/Loader";
import Header from "./components/Header";
import SearchByCity from "./components/SearchByCity";
import Weather from "./components/Weather";
import DailyForecastDetails from "./components/DailyForecastDetails";
import {
  getCoordsByCity,
  getCurrentWeather,
  getForecast,
} from "./services/weatherApi";
import type {
  CurrentWeather,
  DailyForecast,
  HourlyForecast,
} from "./types/weather";
import "./App.css";

const App = () => {
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: prefersDarkMode ? "dark" : "light",
          background: {
            default: prefersDarkMode ? "#121212" : "#eeeeee",
            paper: prefersDarkMode ? "#1e1e1e" : "#ffffff",
          },
        },
      }),
    [prefersDarkMode],
  );

  const [city, setCity] = useState("");
  const [current, setCurrent] = useState<CurrentWeather | null>(null);
  const [hourly, setHourly] = useState<HourlyForecast[]>([]);
  const [daily, setDaily] = useState<DailyForecast[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const loadWeather = useCallback(
    async (lat: number, lon: number, cityName?: string) => {
      try {
        setIsLoading(true);
        setError(null);

        const [weatherData, forecastData] = await Promise.all([
          getCurrentWeather(lat, lon),
          getForecast(lat, lon),
        ]);

        setCurrent(weatherData.current);
        setHourly(forecastData.hourly);
        setDaily(forecastData.daily);
        setCity(cityName ?? weatherData.city);
      } catch {
        setError("Failed to load weather data. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (!navigator.geolocation) {
      setError(
        "Geolocation is not supported by your browser. Use the search icon to find a city.",
      );
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        loadWeather(position.coords.latitude, position.coords.longitude);
      },
      () => {
        setError(
          "Location access denied. Use the search icon to search for a city.",
        );
        setIsLoading(false);
      },
    );
  }, [loadWeather]);

  const handleSearchCity = async (cityQuery: string) => {
    try {
      const location = await getCoordsByCity(cityQuery);
      if (!location) {
        setError(`City "${cityQuery}" not found.`);
        return;
      }

      setIsSearching(false);
      await loadWeather(location.lat, location.lon, location.name);
    } catch (err) {
      console.error(err);
      setError("City search failed. Please try again later.");
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div>
        {isSearching ? (
          <SearchByCity
            onBack={() => setIsSearching(false)}
            onSearch={handleSearchCity}
          />
        ) : (
          <Header
            city={city || "Real Weather"}
            onSearchClick={() => setIsSearching(true)}
          />
        )}

        <Container
          sx={{
            bgcolor: "background.default",
            py: 2.5,
            minHeight: "calc(100vh - 64px)",
          }}
        >
          {error && (
            <Alert sx={{ mb: 2 }} severity="error">
              {error}
            </Alert>
          )}

          {isLoading && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "60vh",
              }}
            >
              <Loader />
            </Box>
          )}

          {!isLoading && current && (
            <div>
              <Weather current={current} hourly={hourly} />
              <DailyForecastDetails daily={daily} />
            </div>
          )}
        </Container>
      </div>
    </ThemeProvider>
  );
};

export default App;
