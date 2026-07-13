export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-background">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-14 w-14">
          <div className="absolute inset-0 rounded-full border-2 border-border" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-primary to-accent" />
          </div>
        </div>
        <p className="font-display text-sm tracking-wide text-muted-foreground">
          Curating your experience…
        </p>
      </div>
    </div>
  );
}
