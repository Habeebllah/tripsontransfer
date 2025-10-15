import AccountInfoForm from "./account-info-form";

export default function AccountInfo() {
  return (
    <div className="col-start border-Grey-50 w-full gap-5 rounded-xl border bg-white">
      <h2 className="text-Grey-900 w-full border-b px-5 py-2 text-base font-medium md:text-lg">
        Account Information
      </h2>
      <AccountInfoForm />
    </div>
  );
}
