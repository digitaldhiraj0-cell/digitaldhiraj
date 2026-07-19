export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-white dark:bg-slate-950">
      <div className="grid place-items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 dark:border-white/10 dark:border-t-blue-400" />
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
          Preparing the growth system
        </p>
      </div>
    </div>
  );
}
