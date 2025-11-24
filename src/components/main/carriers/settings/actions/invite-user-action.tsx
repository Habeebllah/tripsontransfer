"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useInviteUser } from "./hooks/use-invite-user";
import BaseButton from "@/components/ui/buttons/base-button";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";
import { cn } from "@/lib/utils";

export default function InviteUserAction() {
  const {
    isSubmitting,
    showModal,
    setShowModal,
    roleOptions,
    handleToggleOption,
    onSubmit,
    register,
    errors,
  } = useInviteUser();

  const roleDataOptions = [
    {
      label: "Carrier’s Manager",
      value: "carrier",
    },
    {
      label: "Driver",
      value: "driver",
    },
    {
      label: "Manager",
      value: "manager",
    },
  ];

  return (
    <Dialog open={showModal} onOpenChange={setShowModal}>
      <DialogTrigger asChild>
        <BaseButton className="!bg-Grey-900 hover:!bg-Grey-90 w-full">
          Add New User
        </BaseButton>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
      >
        <DialogHeader className="border-Grey-50 w-full border-b p-2">
          <DialogTitle className="text-Grey-900 text-start text-xl font-semibold md:text-2xl">
            Invite User
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="w-full space-y-5 px-5 pb-6">
          <InputField
            icon={""}
            showIcon={false}
            label="Email"
            placeholder="Your email address"
            type="email"
            {...register("email")}
            errorMessage={errors.email}
            required
          />
          <div className="col-start my-6 w-full gap-3">
            <label
              htmlFor="roles"
              className="text-grey-900 text-sm font-medium"
            >
              Roles
            </label>
            <div className="w-full flex-row flex-wrap items-center gap-3">
              {roleDataOptions.map((role) => (
                <button
                  type="button"
                  key={role.value}
                  className={cn(
                    "ml-4 rounded-full border px-4 py-2 first:ml-0",
                    roleOptions.includes(role.value)
                      ? "border-green-500 bg-green-100"
                      : "border-Grey-300 bg-grey-10",
                  )}
                  onClick={() => handleToggleOption(role.value)}
                >
                  <span
                    className={cn(
                      "text-sm font-medium",
                      roleOptions.includes(role.value)
                        ? "text-green-700"
                        : "text-Grey-900",
                    )}
                  >
                    {role.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <SubmitButton
            disabled={isSubmitting}
            isSubmitting={isSubmitting}
            className="!bg-Grey-900 hover:!bg-Grey-90 w-full"
          >
            Send Invite
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
