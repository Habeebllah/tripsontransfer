"use client";

import SubmitButton from "@/components/ui/buttons/submit-button";
import { useAddVehicleForm } from "./hooks/use-add-vehicle-form";
import { Controller } from "react-hook-form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Check, ChevronDown, Search } from "lucide-react";
import RequestBrandModelModal from "./modals/request-brand-model-modal";
import { cn } from "@/lib/utils";
import InputField from "@/components/ui/form/input-field";
import SelectField from "@/components/ui/form/select-field";

const colorOptions = [
  { label: "Beige", value: "beige" },
  { label: "Black", value: "black" },
  { label: "Blue", value: "blue" },
  { label: "Brown", value: "brown" },
  { label: "Gold", value: "gold" },
  { label: "Grey", value: "grey" },
  { label: "Orange", value: "orange" },
  { label: "Purple", value: "purple" },
  { label: "Red", value: "red" },
  { label: "Silver", value: "silver" },
  { label: "White", value: "white" },
  { label: "Yellow", value: "yellow" },
];

export default function AddVehicleForm() {
  const { control, onSubmit, formState, register } = useAddVehicleForm();
  const { isSubmitting, errors } = formState;

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) =>
    (currentYear - i).toString(),
  );
  const manufactureYearOptions = years.map((year) => ({
    name: year,
    value: year,
  }));

  return (
    <form onSubmit={onSubmit} className="col-start w-full gap-6">
      <Controller
        name="brand"
        control={control}
        render={({ field }) => (
          <div className="col-start w-full gap-2">
            <label htmlFor="brand" className="text-sm font-medium">
              Brand
            </label>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  className={cn(
                    "bg-Grey-10 border-Grey-100 flex-between h-12 w-full rounded-lg border px-4",
                    field.value ? "text-Grey-900" : "text-Grey-300",
                    errors.brand && "border-red-500",
                  )}
                >
                  <span className="flex-start gap-2">
                    {field.value ? field.value : "Select brand"}
                  </span>
                  <ChevronDown />
                </button>
              </DialogTrigger>
              <DialogContent
                aria-describedby={undefined}
                className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0! sm:max-w-[425px]"
              >
                <DialogHeader className="border-Grey-100 border-b px-4 py-4">
                  <DialogTitle className="flex-start gap-2 text-start!">
                    <span>Brand Search</span> <RequestBrandModelModal />
                  </DialogTitle>
                </DialogHeader>
                <div className="w-full space-y-2 px-4 pb-10">
                  <div className="relative w-full py-3">
                    <Search className="text-muted-foreground absolute top-[40%] left-[2%] h-4 w-4" />
                    <input
                      type="text"
                      placeholder="Search brand name"
                      className="border-input bg-Grey-10 ring-offset-Grey-100 placeholder:text-Grey-300 focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 pl-8 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                      // value={searchTerm}
                      // onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      //   setSearchTerm(e.target.value)
                      // }
                    />
                  </div>
                  {["Toyota", "Honda", "Ford"].map((brand) => (
                    <DialogClose
                      key={brand}
                      className="flex-between w-full cursor-pointer p-2 hover:bg-gray-100"
                      onClick={() => {
                        field.onChange(brand);
                      }}
                    >
                      <span>{brand}</span>
                      {field.value === brand && <Check />}
                    </DialogClose>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )}
      />
      <Controller
        name="manufactureYear"
        control={control}
        render={({ field }) => (
          <SelectField
            {...field}
            label="Manufacture year"
            placeholder="Select year"
            options={manufactureYearOptions}
            className={cn(
              "bg-Grey-10 border-Grey-100 min-h-12 w-full",
              errors.manufactureYear && "border-red-500",
            )}
            handleValue={field.onChange}
          />
        )}
      />
      <Controller
        name="model"
        control={control}
        render={({ field }) => (
          <div className="col-start w-full gap-2">
            <label htmlFor="model" className="text-sm font-medium">
              Model
            </label>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  className={cn(
                    "bg-Grey-10 border-Grey-100 flex-between h-12 w-full rounded-lg border px-4",
                    field.value ? "text-Grey-900" : "text-Grey-300",
                    errors.model && "border-red-500",
                  )}
                >
                  <span className="flex-start gap-2">
                    {field.value ? field.value : "Select model"}
                  </span>
                  <ChevronDown />
                </button>
              </DialogTrigger>
              <DialogContent
                aria-describedby={undefined}
                className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0! sm:max-w-[425px]"
              >
                <DialogHeader className="border-Grey-100 border-b px-4 py-4">
                  <DialogTitle className="flex-start gap-2 text-start!">
                    <span>Model Search</span>{" "}
                    <RequestBrandModelModal title="Model" />
                  </DialogTitle>
                </DialogHeader>
                <div className="w-full space-y-2 px-4 pb-10">
                  <div className="relative w-full py-3">
                    <Search className="text-muted-foreground absolute top-[40%] left-[2%] h-4 w-4" />
                    <input
                      type="text"
                      placeholder="Search model name"
                      className="border-input bg-Grey-10 ring-offset-Grey-100 placeholder:text-Grey-300 focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 pl-8 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                      // value={searchTerm}
                      // onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      //   setSearchTerm(e.target.value)
                      // }
                    />
                  </div>
                  {["ELS", "XSE", "XLE"].map((model) => (
                    <DialogClose
                      key={model}
                      className="flex-between w-full cursor-pointer p-2 hover:bg-gray-100"
                      onClick={() => {
                        field.onChange(model);
                      }}
                    >
                      <span>{model}</span>
                      {field.value === model && <Check />}
                    </DialogClose>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )}
      />
      <Controller
        name="color"
        control={control}
        render={({ field }) => (
          <div className="col-start w-full gap-2">
            <label htmlFor="color" className="text-sm font-medium">
              Color
            </label>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  className={cn(
                    "bg-Grey-10 border-Grey-100 flex-between h-12 w-full rounded-lg border px-4 capitalize",
                    field.value ? "text-Grey-900" : "text-Grey-300",
                    errors.color && "border-red-500",
                  )}
                >
                  <span className="flex-start gap-2">
                    {field.value ? (
                      <span className="flex-start gap-2">
                        <span
                          className={cn(
                            "border-grey-100 size-5 rounded-full border",
                            {
                              "bg-beige": field.value === "beige",
                              "bg-black": field.value === "black",
                              "bg-blue-500": field.value === "blue",
                              "bg-brown-500": field.value === "brown",
                              "bg-gold-500": field.value === "gold",
                              "bg-gray-500": field.value === "grey",
                              "bg-orange-500": field.value === "orange",
                              "bg-purple-500": field.value === "purple",
                              "bg-red-500": field.value === "red",
                              "bg-silver-500": field.value === "silver",
                              "bg-white": field.value === "white",
                              "bg-yellow-500": field.value === "yellow",
                            },
                          )}
                          style={{
                            backgroundColor:
                              field.value === "beige"
                                ? "#F5F5DC"
                                : field.value === "silver"
                                  ? "#C0C0C0"
                                  : field.value,
                          }}
                        />
                        <span>{field.value}</span>
                      </span>
                    ) : (
                      "Select color"
                    )}
                  </span>
                  <ChevronDown />
                </button>
              </DialogTrigger>
              <DialogContent
                aria-describedby={undefined}
                className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0! sm:max-w-[425px]"
              >
                <DialogHeader className="border-Grey-100 border-b px-4 py-4">
                  <DialogTitle className="flex-start gap-2 text-start!">
                    Select Color
                  </DialogTitle>
                </DialogHeader>
                <div className="w-full space-y-2 px-4 pb-10">
                  {colorOptions.map((color) => (
                    <DialogClose
                      key={color.label}
                      className="flex-between w-full cursor-pointer p-2 hover:bg-gray-100"
                      onClick={() => {
                        field.onChange(color.value);
                      }}
                    >
                      <span className="flex-start gap-2">
                        <span
                          className={cn(
                            "border-grey-100 size-5 rounded-full border",
                            {
                              "bg-beige": color.value === "beige",
                              "bg-black": color.value === "black",
                              "bg-blue-500": color.value === "blue",
                              "bg-brown-500": color.value === "brown",
                              "bg-gold-500": color.value === "gold",
                              "bg-gray-500": color.value === "grey",
                              "bg-orange-500": color.value === "orange",
                              "bg-purple-500": color.value === "purple",
                              "bg-red-500": color.value === "red",
                              "bg-silver-500": color.value === "silver",
                              "bg-white": color.value === "white",
                              "bg-yellow-500": color.value === "yellow",
                            },
                          )}
                          style={{
                            backgroundColor:
                              color.value === "beige"
                                ? "#F5F5DC"
                                : color.value === "silver"
                                  ? "#C0C0C0"
                                  : color.value,
                          }}
                        />
                        <span>{color.label}</span>
                      </span>
                      {field.value === color.value && <Check />}
                    </DialogClose>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )}
      />
      <InputField
        icon={""}
        showIcon={false}
        label="License plate number"
        placeholder="Enter your license plate number"
        type="text"
        {...register("licensePlateNumber")}
        errorMessage={errors.licensePlateNumber}
        className="w-full"
      />
      <InputField
        icon={""}
        showIcon={false}
        label="Number of passenger seats"
        placeholder="00"
        type="text"
        {...register("numberOfPassengerSeats")}
        errorMessage={errors.numberOfPassengerSeats}
        className="w-full"
        inputMode="numeric"
      />
      <InputField
        icon={""}
        showIcon={false}
        label="Number of lugguage places"
        placeholder="00"
        type="text"
        {...register("numberOfLuggagePlaces")}
        errorMessage={errors.numberOfLuggagePlaces}
        className="w-full"
        inputMode="numeric"
      />
      <SubmitButton
        isSubmitting={isSubmitting}
        className="bg-Grey-900! hover:bg-Grey-90! w-full"
      >
        Save And Continue
      </SubmitButton>
    </form>
  );
}
