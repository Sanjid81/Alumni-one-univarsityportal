export default function SpaceManagementLoading() {
  return (
    <div className="flex flex-col gap-5 p-6 pb-6">
      <div className="flex flex-col gap-3">
        <div className="h-8 w-96 animate-pulse rounded-md bg-border" />
        <div className="h-4 w-[420px] animate-pulse rounded-md bg-border" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-[125px] animate-pulse rounded-md bg-border"
          />
        ))}
      </div>
      <div className="h-[600px] animate-pulse rounded-md bg-border" />
    </div>
  );
}
