import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import type { WeatherData } from "@shared/schema";
import {
  Cloud,
  Sun,
  CloudRain,
  Wind,
  Droplets,
  TrendingUp,
  MessageCircle,
  FileText,
  BookOpen,
  ShoppingCart,
  MapPin,
  Sunrise,
  Sunset,
  CloudSun,
} from "lucide-react";

const locations = ["Chikodi", "Belagavi", "Bengaluru"];

const quickActions = [
  { label: "Crop Prices", icon: TrendingUp, path: "/prices", color: "bg-emerald-500" },
  { label: "Weather", icon: Cloud, path: "/weather", color: "bg-blue-500" },
  { label: "Chatbot", icon: MessageCircle, path: "/chat", color: "bg-purple-500" },
  { label: "Schemes", icon: FileText, path: "/schemes", color: "bg-orange-500" },
  { label: "Guides", icon: BookOpen, path: "/guides", color: "bg-teal-500" },
  { label: "Marketplace", icon: ShoppingCart, path: "/marketplace", color: "bg-rose-500" },
];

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

export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState("Belagavi");

  const { data: weather, isLoading } = useQuery<WeatherData>({
    queryKey: ["/api/weather", selectedLocation],
  });

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setSelectedLocation("Belagavi");
        },
        () => {}
      );
    }
  }, []);

  const WeatherIcon = weather ? getWeatherIcon(weather.current.condition) : Sun;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold mb-2">Welcome, Farmer</h1>
        <p className="text-muted-foreground">Your daily farming assistant at a glance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
            <CardTitle className="text-xl">Current Weather</CardTitle>
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-40" data-testid="select-location">
                <MapPin className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc} data-testid={`location-${loc.toLowerCase()}`}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex flex-col gap-4">
                <Skeleton className="h-24 w-full" />
                <div className="flex gap-4">
                  <Skeleton className="h-20 flex-1" />
                  <Skeleton className="h-20 flex-1" />
                  <Skeleton className="h-20 flex-1" />
                </div>
              </div>
            ) : weather ? (
              <div>
                <div className="flex items-center gap-6 mb-6">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <WeatherIcon className="w-12 h-12 text-primary" />
                  </div>
                  <div>
                    <div className="text-4xl font-bold" data-testid="text-current-temperature">{weather.current.temperature}°C</div>
                    <div className="text-muted-foreground capitalize" data-testid="text-current-condition">{weather.current.condition}</div>
                    <div className="text-sm text-muted-foreground" data-testid="text-feels-like">Feels like {weather.current.feelsLike}°C</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg" data-testid="stat-humidity">
                    <Droplets className="w-5 h-5 text-blue-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Humidity</div>
                      <div className="font-medium">{weather.current.humidity}%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg" data-testid="stat-wind">
                    <Wind className="w-5 h-5 text-gray-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Wind</div>
                      <div className="font-medium">{weather.current.windSpeed} km/h</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg" data-testid="stat-sunrise">
                    <Sunrise className="w-5 h-5 text-orange-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Sunrise</div>
                      <div className="font-medium">{weather.sunrise}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg" data-testid="stat-sunset">
                    <Sunset className="w-5 h-5 text-orange-600" />
                    <div>
                      <div className="text-sm text-muted-foreground">Sunset</div>
                      <div className="font-medium">{weather.sunset}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-medium mb-3">3-Day Preview</h3>
                  <div className="flex gap-4 overflow-x-auto pb-2">
                    {weather.forecast.slice(0, 3).map((day) => {
                      const DayIcon = getWeatherIcon(day.condition);
                      return (
                        <div
                          key={day.day}
                          className="flex-shrink-0 flex flex-col items-center p-3 bg-muted/30 rounded-lg min-w-[80px]"
                        >
                          <div className="text-sm font-medium">{day.day}</div>
                          <DayIcon className="w-8 h-8 my-2 text-primary" />
                          <div className="text-sm">
                            <span className="font-medium">{day.high}°</span>
                            <span className="text-muted-foreground">/{day.low}°</span>
                          </div>
                          <div className="text-xs text-blue-500 flex items-center gap-1 mt-1">
                            <Droplets className="w-3 h-3" />
                            {day.rainProbability}%
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Unable to load weather data
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Today's Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <h4 className="font-medium text-primary mb-1">Irrigation Alert</h4>
              <p className="text-sm text-muted-foreground">
                Low rain expected this week. Consider scheduling irrigation for your crops.
              </p>
            </div>
            <div className="p-4 bg-orange-500/10 rounded-lg border border-orange-500/20">
              <h4 className="font-medium text-orange-600 dark:text-orange-400 mb-1">Market Update</h4>
              <p className="text-sm text-muted-foreground">
                Tomato prices are up 15% this week. Good time to sell if you have stock.
              </p>
            </div>
            <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <h4 className="font-medium text-blue-600 dark:text-blue-400 mb-1">Season Reminder</h4>
              <p className="text-sm text-muted-foreground">
                December is ideal for sowing wheat and chickpea in Karnataka region.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActions.map((action) => (
            <Link key={action.path} href={action.path}>
              <Card className="hover-elevate cursor-pointer transition-transform duration-200 h-full" data-testid={`card-quick-action-${action.label.toLowerCase().replace(" ", "-")}`}>
                <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                  <div className={`w-14 h-14 rounded-full ${action.color} flex items-center justify-center mb-3`}>
                    <action.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="font-medium text-sm" data-testid={`text-quick-action-${action.label.toLowerCase().replace(" ", "-")}`}>
                    {action.label}
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
          <CardTitle className="text-xl">Recent Market Prices</CardTitle>
          <Link href="/prices">
            <Button variant="outline" size="sm" data-testid="link-view-all-prices">
              View All
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Crop</th>
                  <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Today</th>
                  <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Yesterday</th>
                  <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Change</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Tomato", today: 45, yesterday: 42 },
                  { name: "Onion", today: 28, yesterday: 30 },
                  { name: "Potato", today: 22, yesterday: 22 },
                  { name: "Green Chilli", today: 65, yesterday: 60 },
                ].map((item) => {
                  const change = ((item.today - item.yesterday) / item.yesterday) * 100;
                  return (
                    <tr key={item.name} className="border-b last:border-0" data-testid={`row-price-${item.name.toLowerCase().replace(" ", "-")}`}>
                      <td className="py-3 px-2 font-medium" data-testid={`text-crop-name-${item.name.toLowerCase().replace(" ", "-")}`}>{item.name}</td>
                      <td className="py-3 px-2 text-right" data-testid={`text-today-price-${item.name.toLowerCase().replace(" ", "-")}`}>{item.today}/kg</td>
                      <td className="py-3 px-2 text-right text-muted-foreground">{item.yesterday}/kg</td>
                      <td className={`py-3 px-2 text-right font-medium ${change > 0 ? "text-green-600" : change < 0 ? "text-red-600" : ""}`} data-testid={`text-price-change-${item.name.toLowerCase().replace(" ", "-")}`}>
                        {change > 0 ? "+" : ""}{change.toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
