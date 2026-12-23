import { Avatar, Box, Card, CardContent, Typography } from "@mui/material";
import { ICON_BASE_URL } from "../services/weatherApi";
import type { DailyForecast } from "../types/weather";
import humiditySvg from "../assets/humidity_icon.svg";

interface DailyForecastDetailsProps {
  daily: DailyForecast[];
}

function formatDay(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toLocaleString("en-IN", {
    weekday: "long",
  });
}

const DailyForecastDetails = ({ daily }: DailyForecastDetailsProps) => {
  return (
    <Box sx={{ mb: 1.25 }}>
      <Card sx={{ borderRadius: "20px" }}>
        <CardContent>
          {daily.map((day) => (
            <Box
              key={day.dt}
              sx={{
                display: "flex",
                alignItems: "center",
                py: 1,
              }}
            >
              <Typography sx={{ flex: 1 }}>{formatDay(day.dt)}</Typography>

              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                }}
              >
                <img src={humiditySvg} alt="humidity" width={14} height={14} />
                <Typography variant="caption">{day.humidity}%</Typography>
                <Avatar
                  src={`${ICON_BASE_URL}/${day.weather[0]?.icon}.png`}
                  alt={day.weather[0]?.main ?? "weather"}
                  sx={{ width: 28, height: 28 }}
                />
              </Box>

              <Typography sx={{ flex: 1, textAlign: "right" }}>
                {Math.floor(day.temp.min)}° / {Math.floor(day.temp.max)}°
              </Typography>
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default DailyForecastDetails;
