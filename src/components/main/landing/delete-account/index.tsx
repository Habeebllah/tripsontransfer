"use client";

import SubmitButton from "@/components/ui/buttons/submit-button";
import InputField from "@/components/ui/form/input-field";
import TextAreaField from "@/components/ui/form/textarea-field";
import { ShieldCheck, Mail, UserRound, TriangleAlert } from "lucide-react";
import useDeleteAccount from "./hooks/use-delete-account";

export default function DeleteAccountSection() {
  const { register, onSubmit, formState } = useDeleteAccount();
  const { errors, isSubmitting } = formState;

  return (
    <section>
      <div className="container py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-6 lg:items-start">
          <div className="space-y-8">
            <div className="col-center gap-7">
              <div className="flex-center bg-Aqua-0 gap-2 rounded-lg px-6 py-2">
                <ShieldCheck className="text-Aqua-300" />
                <p className="text-Grey-500 text-sm font-semibold tracking-wide uppercase">
                  Account Deletion
                </p>
              </div>
              <div className="space-y-1 text-center">
                <h1 className="text-Grey-800 text-3xl font-bold md:text-5xl">
                  We&apos;re Sad to See You Go
                </h1>
                <p className="text-Grey-500 mx-auto max-w-120 text-base md:text-base">
                  Your feedback helps us improve. Please let us know why you are
                  leaving before you proceed.
                </p>
              </div>
            </div>
          </div>

          <div className="border-Grey-100 rounded-2xl border bg-white p-6 shadow-[0_12px_40px_-16px_rgba(9,30,66,0.25)]">
            <form onSubmit={onSubmit} className="space-y-5">
              <TextAreaField
                label="Why are you deleting your account?"
                placeholder="Tell us why you're leaving (optional details about orders, payments, etc.)"
                rows={4}
                {...register("reason")}
                errorMessage={errors.reason}
              />
              <div className="grid gap-4 md:grid-cols-2">
                <InputField
                  icon={""}
                  showIcon={false}
                  label="Full name"
                  placeholder="Enter your full name"
                  type="text"
                  {...register("fullName")}
                  errorMessage={errors.fullName}
                />
                <InputField
                  icon={""}
                  showIcon={false}
                  label="Email"
                  placeholder="your@email.com"
                  type="email"
                  {...register("email")}
                  errorMessage={errors.email}
                  renderLabel={
                    <span className="text-Grey-400 flex items-center gap-1 text-xs font-normal">
                      <Mail size={14} /> Used for confirmation
                    </span>
                  }
                  showRenderLabel
                />
                <InputField
                  icon={""}
                  showIcon={false}
                  label="Username"
                  placeholder="e.g. transit_user01"
                  type="text"
                  {...register("username")}
                  errorMessage={errors.username}
                  renderLabel={
                    <span className="text-Grey-400 flex items-center gap-1 text-xs font-normal">
                      <UserRound size={14} /> Required for verification
                    </span>
                  }
                  showRenderLabel
                  className="md:col-span-2"
                />
              </div>

              <div className="bg-Red-0 text-Red-100 flex items-center gap-2 rounded-lg p-3 text-xs md:text-sm">
                <TriangleAlert />
                <p>
                  <strong>Warning:</strong> This action cannot be undone. All
                  your data associated with GetTranzport will be permanently
                  removed within 48 hours.
                </p>
              </div>

              <SubmitButton isSubmitting={isSubmitting} className="w-full">
                Confirm Account Deletion
              </SubmitButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
