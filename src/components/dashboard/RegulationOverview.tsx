import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { regulations } from "@/lib/data";
import { Gavel } from "@/components/icons";

export default function RegulationOverview() {
  return (
    <div className="max-w-4xl mx-auto">
        <div className="bg-card p-6 rounded-lg shadow-md border mb-8">
            <h2 className="text-2xl font-bold font-headline text-primary mb-2">
                Navigating Agricultural Law
            </h2>
            <p className="text-muted-foreground">
                The use of fertilizers and pesticides is governed by several key federal regulations in the United States. Understanding these laws is crucial for compliance and environmental stewardship.
            </p>
        </div>
      <Accordion type="single" collapsible className="w-full">
        {regulations.map((regulation) => (
          <AccordionItem key={regulation.id} value={regulation.id} className="bg-card border rounded-md mb-2 px-4">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline text-left">
                <div className="flex items-center gap-3">
                    <Gavel className="h-5 w-5 text-primary" />
                    {regulation.title}
                </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              {regulation.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
