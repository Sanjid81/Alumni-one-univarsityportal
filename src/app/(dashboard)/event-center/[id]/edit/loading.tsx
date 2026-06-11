export default function EventEditLoading() {
  return (
    <div className="flex flex-col gap-5 p-6 pb-6 pt-8">
      <div className="h-4 w-80 animate-pulse rounded-md bg-border" />
      <div className="flex flex-col gap-5 xl:flex-row">
        <div className="h-[1100px] flex-1 animate-pulse rounded-md bg-border" />
        <div className="h-[900px] w-full animate-pulse rounded-md bg-border xl:w-[506px]" />
      </div>
    </div>
  );
}
