import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  CssBaseline,
  ThemeProvider,
  Typography,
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
import { MyLocation, Search } from "@mui/icons-material";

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

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError(
        "Geolocation is not supported by your browser. Use the search to find a city.",
      );
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        loadWeather(position.coords.latitude, position.coords.longitude);
      },
      (geoError) => {
        if (geoError.code === geoError.PERMISSION_DENIED) {
          setError(
            "Location permission is blocked. Allow it from the browser site settings (lock/settings icon in the address bar), or search for a city.",
          );
        } else if (geoError.code === geoError.POSITION_UNAVAILABLE) {
          setError(
            "Unable to detect your location. Make sure your phone GPS/Location is turned on.",
          );
        } else {
          setError("Location request timed out. Please try again.");
        }
        setIsLoading(true);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 30000 },
    );
  }, [loadWeather]);

  useEffect(() => {
    let active = true;
    const checkLocationPermission = async () => {
      if (!navigator.geolocation) {
        setIsLoading(false);
        return;
      }
      try {
        if ("permissions" in navigator) {
          const status = await navigator.permissions.query({
            name: "geolocation",
          });
          if (!active) return;
          if (status.state === "granted") {
            requestLocation();
            return;
          }
        }
      } catch (error) {
        console.error(error);
      }
      if (active) {
        setIsLoading(false);
      }
    };
    checkLocationPermission();
    return () => {
      active = false;
    };
  }, [requestLocation]);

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
            onLocationClick={requestLocation}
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
          {!isLoading && !current && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 2,
                py: 8,
              }}
            >
              <Typography variant="h6">
                Check weather for your location
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tap below to allow location access, or search for any city.
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  gap: 1.5,
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                <Button
                  variant="contained"
                  color="secondary"
                  startIcon={<MyLocation />}
                  onClick={requestLocation}
                >
                  Use my location
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  startIcon={<Search />}
                  onClick={() => setIsSearching(true)}
                >
                  Search city
                </Button>
              </Box>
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
