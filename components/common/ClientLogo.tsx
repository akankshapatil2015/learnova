export default function ClientLogo({ name }: { name: string }) {
  return (
    <div className="flex h-20 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-center text-sm font-extrabold tracking-widest text-slate-500 shadow-sm">
      {name}
    </div>
  );
}
