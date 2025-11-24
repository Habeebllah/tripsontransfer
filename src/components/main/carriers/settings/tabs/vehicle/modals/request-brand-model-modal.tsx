import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useRequestBrandModelForm } from "../hooks/use-request-brand-model-form";
import InputField from "@/components/ui/form/input-field";
import SubmitButton from "@/components/ui/buttons/submit-button";

export default function RequestBrandModelModal({
  title = "Brand",
}: {
  title?: string;
}) {
  const { onSubmit, formState, isSuccessOpen, setIsSuccessOpen, register } =
    useRequestBrandModelForm();
  const { isSubmitting, errors } = formState;

  return (
    <Dialog open={isSuccessOpen} onOpenChange={setIsSuccessOpen}>
      <DialogTrigger asChild>
        <button
          onClick={() => setIsSuccessOpen(true)}
          className="text-Primary-300 text-sm font-medium hover:underline"
        >
          {title} not found?
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto !p-0 sm:max-w-[425px]"
      >
        <DialogHeader className="border-Grey-100 border-b px-4 py-4">
          <DialogTitle className="!text-start">
            Request to add brand and model
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="col-start w-full gap-6 px-4 py-6">
          <InputField
            icon={""}
            showIcon={false}
            label="Brand"
            placeholder="Enter brand name"
            type="text"
            {...register("brand")}
            errorMessage={errors.brand}
            className="w-full"
            required
          />
          <InputField
            icon={""}
            showIcon={false}
            label="Model"
            placeholder="Enter model"
            type="text"
            {...register("model")}
            errorMessage={errors.model}
            className="w-full"
            required
          />
          <p className="w-full text-center text-sm font-normal">
            we will verify this information within 5 days
          </p>
          <SubmitButton
            isSubmitting={isSubmitting}
            className="!bg-Grey-900 hover:!bg-Grey-90 mt-6 px-6"
          >
            Submit
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
