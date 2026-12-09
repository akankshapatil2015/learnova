import Card from "./Card";
import type { Stat } from "@/types";

export default function StatCard({ value, label }: Stat) {
  return (
    <Card className="h-full text-center">
      <p className="text-3xl font-extrabold text-brand-600 sm:text-4xl">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600 sm:mt-3 sm:text-base">{label}</p>
    </Card>
  );
}
