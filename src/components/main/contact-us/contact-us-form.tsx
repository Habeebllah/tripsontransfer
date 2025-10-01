"use client";

import SubmitButton from "@/components/ui/buttons/submit-button";
import useContact from "./hook/use-contact";
import InputField from "@/components/ui/form/input-field";
import TextareaField from "@/components/ui/form/textarea-field";

export default function ContactUsForm() {
  const { register, onSubmit, formState } = useContact();
  const { errors, isSubmitting } = formState;

  return (
    <form onSubmit={onSubmit} className="space-y-7 text-sm">
      <div className="space-y-6">
        <InputField
          icon={""}
          showIcon={false}
          label="Name"
          type="text"
          placeholder="Your full name"
          {...register("fullName")}
          errorMessage={errors.fullName}
          inputClassName="!pr-0"
        />
        <InputField
          icon={""}
          showIcon={false}
          label="Email"
          placeholder="Your email address"
          type="email"
          {...register("email")}
          errorMessage={errors.email}
          className="md:col-span-2"
        />
        <TextareaField
          label="Message"
          placeholder="Your message"
          {...register("message")}
          errorMessage={errors.message}
        />
      </div>
      <SubmitButton isSubmitting={isSubmitting} className="w-full !py-2">
        Send Message
      </SubmitButton>
    </form>
  );
}
