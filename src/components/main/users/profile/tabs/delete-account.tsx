import BaseButton from "@/components/ui/buttons/base-button";

export default function DeleteAccount() {
  return (
    <div className="border-Grey-100 flex w-full flex-col items-start justify-start gap-4 rounded-xl border bg-white p-4 md:flex-row md:items-center md:justify-between">
      <div className="col-start max-w-[368px] gap-2">
        <h2 className="text-Grey-900 text-xl font-medium md:text-2xl">
          Delete my account
        </h2>
        <p className="text-Grey-400 text-sm font-normal md:text-base">
          This action is irreversible. Once completed, all your data will be
          erased from our systems.
        </p>
      </div>
      <BaseButton disabled className="flex-center bg-Red-100! gap-2 px-6 py-3! md:w-fit!">
        Delete Account
      </BaseButton>
    </div>
  );
}
