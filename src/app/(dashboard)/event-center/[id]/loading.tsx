export default function EventDetailLoading() {
  return (
    <div className="flex flex-col gap-5 p-6 pb-6 pt-8">
      <div className="h-4 w-64 animate-pulse rounded-md bg-border" />
      <div className="h-[280px] animate-pulse rounded-md bg-border" />
      <div className="flex flex-col gap-5 xl:flex-row">
        <div className="h-[520px] flex-1 animate-pulse rounded-md bg-border" />
        <div className="h-[720px] w-full animate-pulse rounded-md bg-border xl:w-[654px]" />
      </div>
    </div>
  );
}
