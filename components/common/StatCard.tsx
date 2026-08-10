import Card from "./Card";

export default function StatCard({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <Card className="h-full text-center">
      <p className="text-4xl font-extrabold text-blue-600">{value}</p>
      <p className="mt-3 leading-6 text-slate-600">{label}</p>
    </Card>
  );
}
