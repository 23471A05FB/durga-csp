import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Leaf, ShieldCheck, BarChart3 } from "@/components/icons";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="bg-card p-8 rounded-lg shadow-md border">
        <h1 className="text-4xl font-bold font-headline text-primary mb-2">
          Your Guide to Sustainable Agriculture
        </h1>
        <p className="text-lg text-muted-foreground">
          AgriAware provides comprehensive information and AI-powered tools to
          help you make informed decisions about fertilizers and pesticides,
          promoting safer and more effective farming practices.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <FeatureCard
          icon={<Leaf className="h-8 w-8 text-primary" />}
          title="Product Information"
          description="Explore detailed profiles on a wide range of fertilizers and pesticides."
        />
        <FeatureCard
          icon={<BrainCircuit className="h-8 w-8 text-primary" />}
          title="AI Advisor"
          description="Get tailored recommendations for your specific crop and soil conditions."
        />
        <FeatureCard
          icon={<BarChart3 className="h-8 w-8 text-primary" />}
          title="Data Insights"
          description="Visualize complex data through interactive and easy-to-understand charts."
        />
        <FeatureCard
          icon={<ShieldCheck className="h-8 w-8 text-primary" />}
          title="Safety & Compliance"
          description="Access crucial safety guidelines and an overview of agricultural regulations."
        />
      </div>
       <div className="text-center text-muted-foreground mt-8">
          <p>Use the sidebar to navigate through the different sections of the application.</p>
        </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
        {icon}
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
