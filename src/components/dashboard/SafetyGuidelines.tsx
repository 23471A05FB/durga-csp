import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { safetyGuidelines } from "@/lib/data";
import { ShieldCheck } from "@/components/icons";

export default function SafetyGuidelines() {
  return (
    <div className="max-w-4xl mx-auto">
        <div className="bg-card p-6 rounded-lg shadow-md border mb-8">
            <h2 className="text-2xl font-bold font-headline text-primary mb-2">
                Handling Chemicals Safely
            </h2>
            <p className="text-muted-foreground">
                Working with fertilizers and pesticides requires care and attention to detail. Following these guidelines is essential to protect your health, the health of others, and the environment. Always prioritize safety.
            </p>
        </div>
      <Accordion type="single" collapsible className="w-full">
        {safetyGuidelines.map((guideline) => (
          <AccordionItem key={guideline.id} value={guideline.id} className="bg-card border rounded-md mb-2 px-4">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    {guideline.title}
                </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              {guideline.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
