export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-linen text-ink dark:bg-[#11110f] dark:text-white">
      <div className="text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-current/15">
          <span className="h-5 w-5 animate-spin rounded-tl-full rounded-br-full bg-current" />
        </div>
        <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.22em] text-current/45">
          Curating the corner
        </p>
      </div>
    </div>
  );
}
