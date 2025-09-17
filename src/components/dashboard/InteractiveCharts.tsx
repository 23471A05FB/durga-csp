"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell, Legend, Tooltip as RechartsTooltip } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const fertilizerData = [
  { name: "Balanced N-P-K", nitrogen: 10, phosphorus: 10, potassium: 10 },
  { name: "Urea", nitrogen: 46, phosphorus: 0, potassium: 0 },
  { name: "Bone Meal", nitrogen: 3, phosphorus: 15, potassium: 0 },
  { name: "Sulfate of Potash", nitrogen: 0, phosphorus: 0, potassium: 50 },
];

const fertilizerChartConfig = {
  nitrogen: { label: "Nitrogen (N)", color: "hsl(var(--chart-1))" },
  phosphorus: { label: "Phosphorus (P)", color: "hsl(var(--chart-2))" },
  potassium: { label: "Potassium (K)", color: "hsl(var(--chart-3))" },
};

const pesticideData = [
    { name: 'Herbicide', value: 450, fill: "var(--color-herbicide)" },
    { name: 'Insecticide', value: 300, fill: "var(--color-insecticide)" },
    { name: 'Fungicide', value: 250, fill: "var(--color-fungicide)" },
  ];
  
const pesticideChartConfig = {
    herbicide: { label: 'Herbicides', color: 'hsl(var(--chart-1))' },
    insecticide: { label: 'Insecticides', color: 'hsl(var(--chart-2))' },
    fungicide: { label: 'Fungicides', color: 'hsl(var(--chart-4))' },
}

export default function InteractiveCharts() {
  return (
    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Fertilizer Nutrient Content (%)</CardTitle>
          <CardDescription>
            Comparison of Nitrogen, Phosphorus, and Potassium levels in common
            fertilizers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={fertilizerChartConfig} className="h-80">
            <BarChart data={fertilizerData} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="name"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis />
              <RechartsTooltip cursor={false} content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="nitrogen" stackId="a" fill="var(--color-nitrogen)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="phosphorus" stackId="a" fill="var(--color-phosphorus)" />
              <Bar dataKey="potassium" stackId="a" fill="var(--color-potassium)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Common Pesticide Types</CardTitle>
          <CardDescription>
            Distribution of commonly used pesticide categories.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
            <ChartContainer config={pesticideChartConfig} className="h-80">
                <PieChart>
                <RechartsTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <Pie
                    data={pesticideData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    labelLine={false}
                    label={({
                      cx,
                      cy,
                      midAngle,
                      innerRadius,
                      outerRadius,
                      value,
                      index,
                    }) => {
                      const RADIAN = Math.PI / 180
                      const radius = 25 + innerRadius + (outerRadius - innerRadius)
                      const x = cx + radius * Math.cos(-midAngle * RADIAN)
                      const y = cy + radius * Math.sin(-midAngle * RADIAN)
   
                      return (
                        <text
                          x={x}
                          y={y}
                          className="fill-muted-foreground text-xs"
                          textAnchor={x > cx ? "start" : "end"}
                          dominantBaseline="central"
                        >
                          {pesticideData[index].name} ({value})
                        </text>
                      )
                    }}
                >
                </Pie>
                <Legend />
                </PieChart>
            </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
