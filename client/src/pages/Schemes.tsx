import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { GovernmentScheme } from "@shared/schema";
import {
  Search,
  FileText,
  CheckCircle,
  ExternalLink,
  Building,
  Users,
  Wallet,
  Leaf,
} from "lucide-react";

const categories = [
  { id: "all", name: "All Schemes", icon: FileText },
  { id: "subsidy", name: "Subsidies", icon: Wallet },
  { id: "insurance", name: "Insurance", icon: Building },
  { id: "credit", name: "Credit", icon: Users },
  { id: "welfare", name: "Welfare", icon: Leaf },
];

export default function Schemes() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: schemes, isLoading } = useQuery<GovernmentScheme[]>({
    queryKey: ["/api/schemes"],
  });

  const filteredSchemes = schemes?.filter((scheme) => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || scheme.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-semibold mb-2">Government Schemes</h1>
        <p className="text-muted-foreground">
          Explore agricultural schemes and benefits available for farmers
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1 md:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search schemes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-schemes"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat.id)}
              data-testid={`filter-${cat.id}`}
            >
              <cat.icon className="w-4 h-4 mr-2" />
              {cat.name}
            </Button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      ) : filteredSchemes && filteredSchemes.length > 0 ? (
        <Accordion type="single" collapsible className="space-y-4">
          {filteredSchemes.map((scheme) => (
            <AccordionItem
              key={scheme.id}
              value={scheme.id}
              className="border rounded-lg overflow-hidden"
              data-testid={`scheme-${scheme.id}`}
            >
              <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/50">
                <div className="flex items-start gap-4 text-left w-full pr-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-semibold">{scheme.name}</h3>
                      <Badge variant="secondary" className="capitalize text-xs">
                        {scheme.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {scheme.description}
                    </p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="ml-16 space-y-6">
                  <div>
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Eligibility Criteria
                    </h4>
                    <ul className="space-y-2">
                      {scheme.eligibility.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-500" />
                      Required Documents
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {scheme.documents.map((doc, index) => (
                        <Badge key={index} variant="outline" className="text-sm">
                          {doc}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button asChild data-testid={`apply-${scheme.id}`}>
                      <a href={scheme.applyLink} target="_blank" rel="noopener noreferrer">
                        Apply Now
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                    <Button variant="outline" data-testid={`download-form-${scheme.id}`}>
                      Download Form
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No schemes found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or category filter.
            </p>
          </CardContent>
        </Card>
      )}

      <Card className="mt-8 bg-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">Need Help Applying?</h3>
              <p className="text-muted-foreground">
                Visit your nearest Common Service Center (CSC) or Krishi Vigyan Kendra (KVK)
                for assistance with scheme applications.
              </p>
            </div>
            <Button variant="outline" data-testid="button-find-center">
              Find Nearest Center
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
