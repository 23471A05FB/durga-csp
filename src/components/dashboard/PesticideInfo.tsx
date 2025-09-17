"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "@/components/icons";
import { pesticides } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function PesticideInfo() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPesticides = pesticides.filter((pesticide) =>
    pesticide.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pesticide.properties.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getImage = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id);
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for pesticides by name or properties..."
          className="pl-10 w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {filteredPesticides.map((pesticide) => {
          const image = getImage(pesticide.image);
          return (
            <Card key={pesticide.id} className="flex flex-col overflow-hidden">
               {image && (
                <div className="relative h-48 w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    data-ai-hint={image.imageHint}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{pesticide.name}</CardTitle>
                <CardDescription>
                  <Badge variant="outline" className="capitalize">
                    {pesticide.type}
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div>
                  <h4 className="font-semibold">Properties</h4>
                  <p className="text-muted-foreground">{pesticide.properties}</p>
                </div>
                <div>
                  <h4 className="font-semibold">Application Methods</h4>
                  <p className="text-muted-foreground">{pesticide.application}</p>
                </div>
              </CardContent>
              <CardFooter>
                 <div>
                  <h4 className="font-semibold">Ecosystem Effects</h4>
                  <p className="text-sm text-muted-foreground">{pesticide.effects}</p>
                </div>
              </CardFooter>
            </Card>
          )
        })}
      </div>
       {filteredPesticides.length === 0 && (
        <div className="text-center py-12">
            <p className="text-muted-foreground">No pesticides found matching your search.</p>
        </div>
      )}
    </div>
  );
}
