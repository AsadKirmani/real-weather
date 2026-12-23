import {
  Avatar,
  Card,
  CardContent,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";
import { ICON_BASE_URL } from "../services/weatherApi";
import type { CurrentWeather, HourlyForecast } from "../types/weather";
import humiditySvg from "../assets/humidity_icon.svg";
import humidityPng from "../assets/humidity.png";
import uvIcon from "../assets/uv.png";
import sunriseIcon from "../assets/sunrise.png";
import sunsetIcon from "../assets/sea.png";
import windIcon from "../assets/wind.png";

interface WeatherProps {
  current: CurrentWeather;
  hourly: HourlyForecast[];
}

function getUvLabel(uvi: number): string {
  if (uvi < 3) return "Low";
  if (uvi < 6) return "Moderate";
  if (uvi < 8) return "High";
  if (uvi < 11) return "Very High";
  return "Extreme";
}

function formatTime(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

const Weather = ({ current, hourly }: WeatherProps) => {
  const condition = current.weather[0];
  const currentDate = new Date(current.dt * 1000).toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div style={{ marginBottom: 10 }} className="weather">
      <Card sx={{ borderRadius: "20px", mb: 1.25 }}>
        <CardContent>
          <Typography variant="caption" gutterBottom color="#757575">
            {currentDate}
          </Typography>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              {condition && (
                <Avatar
                  alt={condition.main}
                  src={`${ICON_BASE_URL}/${condition.icon}@2x.png`}
                  sx={{ width: 64, height: 64 }}
                />
              )}
              <Typography variant="h3">{Math.floor(current.temp)}°</Typography>
            </div>
            <div style={{ textAlign: "right" }}>
              <Typography variant="body2" color="#757575">
                {condition?.main ?? "—"}
              </Typography>
              <Typography variant="caption" color="#757575">
                Feels like {Math.floor(current.feels_like)}°
              </Typography>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              whiteSpace: "nowrap",
              overflowX: "auto",
              marginTop: "12px",
            }}
          >
            {hourly.map((hour) => (
              <div
                key={hour.dt}
                style={{
                  marginRight: "20px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Typography gutterBottom variant="body2" color="#757575">
                  {formatTime(hour.dt)}
                </Typography>
                <Avatar
                  alt={hour.weather[0]?.main ?? "weather"}
                  src={`${ICON_BASE_URL}/${hour.weather[0]?.icon}.png`}
                  sx={{ height: 48, width: 48 }}
                />
                <Typography variant="subtitle1">
                  {Math.floor(hour.temp)}°
                </Typography>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <img
                    src={humiditySvg}
                    alt="humidity"
                    width={14}
                    height={14}
                  />
                  <Typography
                    variant="caption"
                    sx={{ fontSize: "11px" }}
                    color="#757575"
                  >
                    {hour.humidity}%
                  </Typography>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: "20px" }}>
        <CardContent>
          <List>
            <ListItem>
              <ListItemAvatar>
                <Avatar src={uvIcon} sx={{ width: 24, height: 24 }} />
              </ListItemAvatar>
              <ListItemText primary="UV index" />
              <Typography>
                {current.uvi !== undefined ? getUvLabel(current.uvi) : "—"}
              </Typography>
            </ListItem>
            <Divider variant="inset" />
            <ListItem>
              <ListItemAvatar>
                <Avatar src={sunriseIcon} sx={{ width: 24, height: 24 }} />
              </ListItemAvatar>
              <ListItemText primary="Sunrise" />
              <Typography>
                {current.sunrise !== undefined
                  ? formatTime(current.sunrise)
                  : "—"}
              </Typography>
            </ListItem>
            <Divider variant="inset" />
            <ListItem>
              <ListItemAvatar>
                <Avatar src={sunsetIcon} sx={{ width: 24, height: 24 }} />
              </ListItemAvatar>
              <ListItemText primary="Sunset" />
              <Typography>
                {current.sunset !== undefined
                  ? formatTime(current.sunset)
                  : "—"}
              </Typography>
            </ListItem>
            <Divider variant="inset" />
            <ListItem>
              <ListItemAvatar>
                <Avatar src={windIcon} sx={{ width: 24, height: 24 }} />
              </ListItemAvatar>
              <ListItemText primary="Wind" />
              <Typography>
                {Math.floor(current.wind_speed * 3.6)} km/h
              </Typography>
            </ListItem>
            <Divider variant="inset" />
            <ListItem>
              <ListItemAvatar>
                <Avatar src={humidityPng} sx={{ width: 24, height: 24 }} />
              </ListItemAvatar>
              <ListItemText primary="Humidity" />
              <Typography>{current.humidity}%</Typography>
            </ListItem>
          </List>
        </CardContent>
      </Card>
    </div>
  );
};

export default Weather;
