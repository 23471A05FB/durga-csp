"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "@/components/icons";
import { fertilizers } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function FertilizerInfo() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFertilizers = fertilizers.filter((fertilizer) =>
    fertilizer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fertilizer.composition.toLowerCase().includes(searchTerm.toLowerCase())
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
          placeholder="Search for fertilizers by name or composition..."
          className="pl-10 w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {filteredFertilizers.map((fertilizer) => {
           const image = getImage(fertilizer.image);
          return (
            <Card key={fertilizer.id} className="flex flex-col overflow-hidden">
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
                <CardTitle>{fertilizer.name}</CardTitle>
                 <CardDescription>
                  <Badge variant={fertilizer.type === 'organic' ? 'secondary' : 'outline'} className="capitalize">
                    {fertilizer.type}
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div>
                  <h4 className="font-semibold">Composition</h4>
                  <p className="text-muted-foreground">{fertilizer.composition}</p>
                </div>
                <div>
                  <h4 className="font-semibold">Usage Guidelines</h4>
                  <p className="text-muted-foreground">{fertilizer.usage}</p>
                </div>
              </CardContent>
              <CardFooter>
                 <div>
                  <h4 className="font-semibold">Environmental Impact</h4>
                  <p className="text-sm text-muted-foreground">{fertilizer.impact}</p>
                </div>
              </CardFooter>
            </Card>
          )
        })}
      </div>
       {filteredFertilizers.length === 0 && (
        <div className="text-center py-12">
            <p className="text-muted-foreground">No fertilizers found matching your search.</p>
        </div>
      )}
    </div>
  );
}
