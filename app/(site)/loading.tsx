import { Section } from "@/components/section";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <Section className="py-10">
      <div className="grid gap-4">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Skeleton className="aspect-[4/5] w-full" />
          <Skeleton className="aspect-[4/5] w-full" />
          <Skeleton className="aspect-[4/5] w-full" />
          <Skeleton className="aspect-[4/5] w-full" />
        </div>
      </div>
    </Section>
  );
}
