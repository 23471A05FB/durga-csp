"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { getAiRecommendations } from "@/app/actions";
import type { RecommendationsOutput } from "@/ai/flows/ai-powered-recommendation";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, BrainCircuit, FlaskConical, Leaf, Loader, ShieldCheck } from "@/components/icons";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  cropType: z
    .string()
    .min(2, { message: "Crop type must be at least 2 characters." }),
  soilConditions: z
    .string()
    .min(10, { message: "Please describe soil conditions in more detail." }),
  pestDiseasePressures: z.string().min(10, {
    message: "Please describe pest pressures in more detail.",
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function RecommendationTool() {
  const [recommendations, setRecommendations] = useState<RecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropType: "",
      soilConditions: "",
      pestDiseasePressures: "",
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await getAiRecommendations(values);
      setRecommendations(result);
    } catch (error) {
      console.error("Failed to get AI recommendations:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get recommendations. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot />
              Your Agricultural Advisor
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">
              Provide details about your crop, soil, and pest pressures to
              receive an AI-powered recommendation for fertilizers and
              pesticides.
            </p>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="cropType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop Type</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Corn, Tomatoes, Wheat" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="soilConditions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Soil Conditions</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Clay soil, pH 6.5, low nitrogen"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="pestDiseasePressures"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pest & Disease Pressures</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Aphid infestation, powdery mildew"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader className="animate-spin" />
                  ) : (
                    <BrainCircuit />
                  )}
                  Get Recommendation
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-3">
        <div className="h-full">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full rounded-lg border-2 border-dashed p-8 text-center">
                <Loader className="h-12 w-12 animate-spin text-primary" />
                <h3 className="mt-4 text-lg font-semibold">Generating Recommendations...</h3>
                <p className="mt-1 text-sm text-muted-foreground">Our AI is analyzing your input. Please wait a moment.</p>
              </div>
            )}
            {!isLoading && !recommendations && (
                 <div className="flex flex-col items-center justify-center h-full rounded-lg border-2 border-dashed p-8 text-center">
                    <Bot className="h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-semibold">Awaiting Your Input</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Fill out the form to get your personalized recommendations.</p>
                </div>
            )}
            {recommendations && (
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold font-headline">AI Recommendations</h2>
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Leaf /> Fertilizer Recommendation</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{recommendations.fertilizerRecommendation}</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><FlaskConical/> Pesticide Recommendation</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{recommendations.pesticideRecommendation}</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle>Environmental Impact</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{recommendations.environmentalImpact}</p>
                        </CardContent>
                    </Card>
                     <Card className="border-yellow-500/50 bg-yellow-500/10">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-yellow-700"><ShieldCheck /> Safety Precautions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-yellow-700/80">{recommendations.safetyPrecautions}</p>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
