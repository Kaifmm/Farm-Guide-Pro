import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { WeatherData, DayForecast } from "@shared/schema";
import {
  Cloud,
  Sun,
  CloudRain,
  Wind,
  Droplets,
  MapPin,
  Sunrise,
  Sunset,
  Thermometer,
  CloudSun,
  Gauge,
} from "lucide-react";

const locations = ["Chikodi", "Belagavi", "Bengaluru"];

function getWeatherIcon(condition: string) {
  switch (condition.toLowerCase()) {
    case "sunny":
    case "clear":
      return Sun;
    case "partly cloudy":
      return CloudSun;
    case "cloudy":
      return Cloud;
    case "rainy":
    case "rain":
      return CloudRain;
    default:
      return CloudSun;
  }
}

function getWeatherGradient(condition: string) {
  switch (condition.toLowerCase()) {
    case "sunny":
    case "clear":
      return "from-yellow-400 to-orange-500";
    case "partly cloudy":
      return "from-blue-400 to-gray-400";
    case "cloudy":
      return "from-gray-400 to-gray-500";
    case "rainy":
    case "rain":
      return "from-blue-500 to-blue-700";
    default:
      return "from-blue-400 to-blue-500";
  }
}

function ForecastCard({ day, isToday }: { day: DayForecast; isToday: boolean }) {
  const Icon = getWeatherIcon(day.condition);
  const dayId = day.day.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <Card className={`${isToday ? "ring-2 ring-primary" : ""}`} data-testid={`card-forecast-${dayId}`}>
      <CardContent className="p-4 text-center">
        <div className="font-medium mb-1" data-testid={`text-forecast-day-${dayId}`}>{isToday ? "Today" : day.day}</div>
        <div className="text-xs text-muted-foreground mb-3" data-testid={`text-forecast-date-${dayId}`}>{day.date}</div>
        <div className={`w-14 h-14 mx-auto rounded-full bg-gradient-to-br ${getWeatherGradient(day.condition)} flex items-center justify-center mb-3`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        <div className="text-lg font-semibold" data-testid={`text-forecast-temp-${dayId}`}>
          {day.high}° <span className="text-muted-foreground font-normal">/ {day.low}°</span>
        </div>
        <div className="text-sm text-muted-foreground capitalize mt-1" data-testid={`text-forecast-condition-${dayId}`}>{day.condition}</div>
        <div className="flex items-center justify-center gap-4 mt-3 text-sm">
          <div className="flex items-center gap-1 text-blue-500" data-testid={`text-forecast-rain-${dayId}`}>
            <Droplets className="w-4 h-4" />
            <span>{day.rainProbability}%</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground" data-testid={`text-forecast-wind-${dayId}`}>
            <Wind className="w-4 h-4" />
            <span>{day.windSpeed}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Weather() {
  const [selectedLocation, setSelectedLocation] = useState("Belagavi");

  const { data: weather, isLoading } = useQuery<WeatherData>({
    queryKey: ["/api/weather", selectedLocation],
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold mb-2">Weather Forecast</h1>
          <p className="text-muted-foreground">7-day forecast for your farm location</p>
        </div>
        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
          <SelectTrigger className="w-48" data-testid="select-weather-location">
            <MapPin className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {locations.map((loc) => (
              <SelectItem key={loc} value={loc} data-testid={`weather-location-${loc.toLowerCase()}`}>
                {loc}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <Skeleton className="h-48 w-full" />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[...Array(7)].map((_, i) => (
              <Skeleton key={i} className="h-40" />
            ))}
          </div>
        </div>
      ) : weather ? (
        <>
          <Card className={`mb-8 overflow-hidden bg-gradient-to-br ${getWeatherGradient(weather.current.condition)}`}>
            <CardContent className="p-6 md:p-8 text-white">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    {(() => {
                      const Icon = getWeatherIcon(weather.current.condition);
                      return <Icon className="w-16 h-16 md:w-20 md:h-20" />;
                    })()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-5 h-5" />
                      <span className="text-lg">{weather.location}</span>
                    </div>
                    <div className="text-5xl md:text-6xl font-bold mb-1" data-testid="text-weather-temperature">
                      {weather.current.temperature}°C
                    </div>
                    <div className="text-xl capitalize opacity-90" data-testid="text-weather-condition">{weather.current.condition}</div>
                    <div className="text-sm opacity-75" data-testid="text-weather-feels-like">Feels like {weather.current.feelsLike}°C</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3" data-testid="hero-stat-humidity">
                    <Droplets className="w-6 h-6" />
                    <div>
                      <div className="text-sm opacity-75">Humidity</div>
                      <div className="text-lg font-semibold" data-testid="text-hero-humidity">{weather.current.humidity}%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3" data-testid="hero-stat-wind">
                    <Wind className="w-6 h-6" />
                    <div>
                      <div className="text-sm opacity-75">Wind</div>
                      <div className="text-lg font-semibold" data-testid="text-hero-wind">{weather.current.windSpeed} km/h</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3" data-testid="hero-stat-sunrise">
                    <Sunrise className="w-6 h-6" />
                    <div>
                      <div className="text-sm opacity-75">Sunrise</div>
                      <div className="text-lg font-semibold" data-testid="text-hero-sunrise">{weather.sunrise}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3" data-testid="hero-stat-sunset">
                    <Sunset className="w-6 h-6" />
                    <div>
                      <div className="text-sm opacity-75">Sunset</div>
                      <div className="text-lg font-semibold" data-testid="text-hero-sunset">{weather.sunset}</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4">7-Day Forecast</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {weather.forecast.map((day, index) => (
                <ForecastCard key={day.day} day={day} isToday={index === 0} />
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Weather Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <Droplets className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Humidity</div>
                    <div className="text-xl font-semibold">{weather.current.humidity}%</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-500/10 flex items-center justify-center">
                    <Wind className="w-6 h-6 text-gray-500" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Wind Speed</div>
                    <div className="text-xl font-semibold">{weather.current.windSpeed} km/h</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                    <Thermometer className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Feels Like</div>
                    <div className="text-xl font-semibold">{weather.current.feelsLike}°C</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center">
                    <Gauge className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Pressure</div>
                    <div className="text-xl font-semibold">1013 hPa</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4">
                <h3 className="font-medium text-primary mb-2">Farming Advisory</h3>
                <p className="text-sm text-muted-foreground">
                  {weather.current.condition.toLowerCase().includes("rain")
                    ? "Rainy conditions expected. Delay any pesticide spraying and ensure proper drainage in fields."
                    : "Good weather for field activities. Consider irrigation if soil moisture is low."}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-orange-500/5 border-orange-500/20">
              <CardContent className="p-4">
                <h3 className="font-medium text-orange-600 dark:text-orange-400 mb-2">Crop Alert</h3>
                <p className="text-sm text-muted-foreground">
                  {weather.current.humidity > 70
                    ? "High humidity may increase disease risk. Monitor crops for fungal infections."
                    : "Moderate conditions. Regular monitoring of crops recommended."}
                </p>
              </CardContent>
            </Card>
          </div>
        </>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <Cloud className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Unable to load weather data</h3>
            <p className="text-muted-foreground">Please try again later or select a different location.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
