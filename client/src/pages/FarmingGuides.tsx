import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { CropGuide } from "@shared/schema";
import {
  Search,
  Leaf,
  Calendar,
  Droplets,
  FlaskConical,
  TrendingUp,
  Clock,
  Sun,
  ChevronRight,
} from "lucide-react";

export default function FarmingGuides() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGuide, setSelectedGuide] = useState<CropGuide | null>(null);

  const { data: guides, isLoading } = useQuery<CropGuide[]>({
    queryKey: ["/api/guides"],
  });

  const filteredGuides = guides?.filter((guide) =>
    guide.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold mb-2">Farming Guides</h1>
          <p className="text-muted-foreground">Complete cultivation guides for popular crops</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search crops..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-guides"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      ) : filteredGuides && filteredGuides.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => (
            <Card
              key={guide.id}
              className="hover-elevate cursor-pointer transition-transform duration-200"
              onClick={() => setSelectedGuide(guide)}
              data-testid={`guide-card-${guide.id}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Leaf className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg mb-1">{guide.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {guide.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">
                        <Calendar className="w-3 h-3 mr-1" />
                        {guide.season}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {guide.duration}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-end mt-4 text-sm text-primary">
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <Leaf className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No crops found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search to find the crop guide you need.
            </p>
          </CardContent>
        </Card>
      )}

      <Dialog open={!!selectedGuide} onOpenChange={() => setSelectedGuide(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedGuide && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Leaf className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <div className="text-xl">{selectedGuide.name}</div>
                    <div className="text-sm font-normal text-muted-foreground">
                      {selectedGuide.season} Season
                    </div>
                  </div>
                </DialogTitle>
              </DialogHeader>

              <Tabs defaultValue="overview" className="mt-4">
                <TabsList className="w-full justify-start overflow-x-auto flex-nowrap">
                  <TabsTrigger value="overview" data-testid="tab-guide-overview">Overview</TabsTrigger>
                  <TabsTrigger value="sowing" data-testid="tab-guide-sowing">Sowing</TabsTrigger>
                  <TabsTrigger value="irrigation" data-testid="tab-guide-irrigation">Irrigation</TabsTrigger>
                  <TabsTrigger value="fertilizer" data-testid="tab-guide-fertilizer">Fertilizer</TabsTrigger>
                  <TabsTrigger value="harvest" data-testid="tab-guide-harvest">Harvest</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-4 space-y-4" data-testid="tab-content-overview">
                  <p className="text-muted-foreground" data-testid="text-guide-description">{selectedGuide.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg" data-testid="stat-guide-season">
                      <Calendar className="w-5 h-5 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Season</div>
                        <div className="font-medium" data-testid="text-guide-season">{selectedGuide.season}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg" data-testid="stat-guide-duration">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Duration</div>
                        <div className="font-medium" data-testid="text-guide-duration">{selectedGuide.duration}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg" data-testid="stat-guide-yield">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Expected Yield</div>
                        <div className="font-medium" data-testid="text-guide-yield">{selectedGuide.yield}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg" data-testid="stat-guide-spacing">
                      <Sun className="w-5 h-5 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Spacing</div>
                        <div className="font-medium" data-testid="text-guide-spacing">{selectedGuide.spacing}</div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="sowing" className="mt-4" data-testid="tab-content-sowing">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        Sowing Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Best Sowing Time</h4>
                        <p className="text-muted-foreground" data-testid="text-sowing-time">{selectedGuide.sowingTime}</p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Spacing Requirements</h4>
                        <p className="text-muted-foreground" data-testid="text-sowing-spacing">{selectedGuide.spacing}</p>
                      </div>
                      <div className="p-4 bg-primary/5 rounded-lg border border-primary/20" data-testid="tip-sowing">
                        <h4 className="font-medium text-primary mb-2">Tip</h4>
                        <p className="text-sm text-muted-foreground">
                          Ensure soil is well-prepared and moist before sowing for best germination rates.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="irrigation" className="mt-4" data-testid="tab-content-irrigation">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Droplets className="w-5 h-5 text-blue-500" />
                        Irrigation Schedule
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4" data-testid="text-irrigation-info">{selectedGuide.irrigation}</p>
                      <div className="p-4 bg-blue-500/5 rounded-lg border border-blue-500/20" data-testid="tip-irrigation">
                        <h4 className="font-medium text-blue-600 dark:text-blue-400 mb-2">
                          Water Management Tip
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Monitor soil moisture regularly. Overwatering can be as harmful as underwatering.
                          Consider drip irrigation for water efficiency.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="fertilizer" className="mt-4" data-testid="tab-content-fertilizer">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FlaskConical className="w-5 h-5 text-orange-500" />
                        Fertilizer Application
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4" data-testid="text-fertilizer-info">{selectedGuide.fertilizer}</p>
                      <div className="p-4 bg-orange-500/5 rounded-lg border border-orange-500/20" data-testid="tip-fertilizer">
                        <h4 className="font-medium text-orange-600 dark:text-orange-400 mb-2">
                          Application Note
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Apply fertilizers based on soil test recommendations. Split application
                          gives better results than single dose application.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="harvest" className="mt-4" data-testid="tab-content-harvest">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-500" />
                        Harvest Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Crop Duration</h4>
                        <p className="text-muted-foreground" data-testid="text-harvest-duration">{selectedGuide.duration}</p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Expected Yield</h4>
                        <p className="text-muted-foreground" data-testid="text-harvest-yield">{selectedGuide.yield}</p>
                      </div>
                      <div className="p-4 bg-green-500/5 rounded-lg border border-green-500/20" data-testid="tip-harvest">
                        <h4 className="font-medium text-green-600 dark:text-green-400 mb-2">
                          Harvest Tip
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Harvest at the right maturity stage for best quality and market price.
                          Early morning harvesting is recommended for vegetables.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
