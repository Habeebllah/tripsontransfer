"use client";

import SubmitButton from "@/components/ui/buttons/submit-button";
import useContact from "./hook/use-contact";
import InputField from "@/components/ui/form/input-field";
import TextareaField from "@/components/ui/form/textarea-field";
import { SupportForm } from "@/types/translation";

export default function ContactUsForm({ ftd }: { ftd: SupportForm }) {
  const { register, onSubmit, formState } = useContact();
  const { errors, isSubmitting } = formState;

  return (
    <form onSubmit={onSubmit} className="space-y-7 text-sm">
      <div className="space-y-6">
        <InputField
          icon={""}
          showIcon={false}
          label={ftd.l_01}
          type="text"
          placeholder={ftd.lp_01}
          {...register("name")}
          errorMessage={errors.name}
          inputClassName="!pr-0"
        />
        <InputField
          icon={""}
          showIcon={false}
          label={ftd.l_02}
          placeholder={ftd.lp_02}
          type="email"
          {...register("email")}
          errorMessage={errors.email}
          className="md:col-span-2"
        />
        <TextareaField
          label={ftd.l_03}
          placeholder={ftd.lp_03}
          {...register("message")}
          errorMessage={errors.message}
        />
      </div>
      <SubmitButton isSubmitting={isSubmitting} className="w-full">
        {ftd.b_01}
      </SubmitButton>
    </form>
  );
}
