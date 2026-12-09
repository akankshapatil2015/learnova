/** Text wordmark for a (fictional) client company. */
export default function ClientLogo({ name }: { name: string }) {
  return (
    <div className="flex h-14 items-center justify-center rounded-xl border border-slate-200 bg-white px-2 text-center text-xs font-bold sm:h-16 sm:px-4 sm:text-sm tracking-tight text-slate-600">
      {name}
    </div>
  );
}
