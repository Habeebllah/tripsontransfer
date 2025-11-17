import EmptyUI from "@/components/ui/empty-ui/empty-ui";

export default function NewRequestTab() {
  return (
    <div className="col-center min-h-[500px] w-full">
      <EmptyUI
        content="No request is available currently"
        className="text-Grey-400 max-w-[170px]"
      />
    </div>
  );
}
