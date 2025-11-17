import EmptyUI from "@/components/ui/empty-ui/empty-ui";

export default function ScheduledTab() {
  return (
    <div className="col-center min-h-[500px] w-full">
      <EmptyUI
        iconSource="/svgs/no-ride.svg"
        content="No trips yet"
        className="text-Grey-400 max-w-[170px]"
      />
    </div>
  );
}
