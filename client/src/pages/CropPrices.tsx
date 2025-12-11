import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CropPrice } from "@shared/schema";
import { Search, TrendingUp, TrendingDown, Minus, MapPin } from "lucide-react";

const markets = [
  { id: "chikodi", name: "Chikodi" },
  { id: "belagavi", name: "Belagavi" },
  { id: "bengaluru", name: "Bengaluru" },
];

const categories = [
  { id: "all", name: "All" },
  { id: "vegetables", name: "Vegetables" },
  { id: "fruits", name: "Fruits" },
  { id: "crops", name: "Crops" },
];

export default function CropPrices() {
  const [selectedMarket, setSelectedMarket] = useState("belagavi");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: prices, isLoading } = useQuery<CropPrice[]>({
    queryKey: ["/api/prices", selectedMarket],
  });

  const filteredPrices = prices?.filter((price) => {
    const matchesCategory = selectedCategory === "all" || price.category === selectedCategory;
    const matchesSearch = price.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getPriceChange = (today: number, yesterday: number) => {
    const change = ((today - yesterday) / yesterday) * 100;
    return {
      value: change,
      icon: change > 0 ? TrendingUp : change < 0 ? TrendingDown : Minus,
      color: change > 0 ? "text-green-600" : change < 0 ? "text-red-600" : "text-muted-foreground",
      bgColor: change > 0 ? "bg-green-500/10" : change < 0 ? "bg-red-500/10" : "bg-muted",
    };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-semibold mb-2">Crop Prices</h1>
        <p className="text-muted-foreground">Today's market prices from local mandis</p>
      </div>

      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <Select value={selectedMarket} onValueChange={setSelectedMarket}>
              <SelectTrigger className="md:w-48" data-testid="select-market">
                <MapPin className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Select Market" />
              </SelectTrigger>
              <SelectContent>
                {markets.map((market) => (
                  <SelectItem key={market.id} value={market.id} data-testid={`market-${market.id}`}>
                    {market.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.id)}
                  data-testid={`filter-${cat.id}`}
                >
                  {cat.name}
                </Button>
              ))}
            </div>

            <div className="relative flex-1 md:max-w-xs md:ml-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search crops..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-crops"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <span className="capitalize">{markets.find((m) => m.id === selectedMarket)?.name}</span>
            <Badge variant="secondary" className="font-normal">
              {filteredPrices?.length || 0} items
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-4">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : filteredPrices && filteredPrices.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground uppercase tracking-wide">
                      Item
                    </th>
                    <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground uppercase tracking-wide">
                      Today's Price
                    </th>
                    <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground uppercase tracking-wide hidden sm:table-cell">
                      Yesterday's Price
                    </th>
                    <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground uppercase tracking-wide">
                      Change
                    </th>
                    <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground uppercase tracking-wide hidden md:table-cell">
                      Unit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPrices.map((price) => {
                    const change = getPriceChange(price.todayPrice, price.yesterdayPrice);
                    const ChangeIcon = change.icon;
                    return (
                      <tr key={price.id} className="border-b last:border-0 hover-elevate" data-testid={`price-row-${price.id}`}>
                        <td className="py-4 px-6">
                          <div className="font-medium" data-testid={`text-crop-name-${price.id}`}>{price.name}</div>
                          <div className="text-sm text-muted-foreground capitalize md:hidden">
                            {price.category} • {price.unit}
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <span className="text-lg font-semibold" data-testid={`text-today-price-${price.id}`}>{price.todayPrice}</span>
                          <span className="text-sm text-muted-foreground">/{price.unit}</span>
                        </td>
                        <td className="py-4 px-6 text-right text-muted-foreground hidden sm:table-cell" data-testid={`text-yesterday-price-${price.id}`}>
                          {price.yesterdayPrice}/{price.unit}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-md ${change.bgColor}`} data-testid={`text-price-change-${price.id}`}>
                            <ChangeIcon className={`w-4 h-4 ${change.color}`} />
                            <span className={`font-medium ${change.color}`}>
                              {change.value > 0 ? "+" : ""}
                              {change.value.toFixed(1)}%
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right text-muted-foreground capitalize hidden md:table-cell" data-testid={`text-unit-${price.id}`}>
                          {price.unit}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12" data-testid="empty-state-crops">
              <Search className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="font-medium text-lg mb-1" data-testid="text-no-crops-found">No crops found</h3>
              <p className="text-muted-foreground" data-testid="text-empty-state-message">
                Try adjusting your search or filter to find what you're looking for
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mt-4 text-sm text-muted-foreground text-center" data-testid="text-price-disclaimer">
        Prices are indicative and may vary. Last updated: Today, 8:00 AM
      </div>
    </div>
  );
}
