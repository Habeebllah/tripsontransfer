"use client";

import { useRouter } from "next/navigation";
import { showToast } from "@/lib/toast";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { handleSuccess } from "@/helpers/status";
import { logoutAction } from "@/lib/actions/auth.action";
import { useTranslation } from "react-i18next";
import { getI18nData } from "@/helpers/i18n-helper";
import { RelatedUI } from "@/types/translation";

const Logout: React.FC<AuthUserData> = ({ fullName, email }) => {
  const { push } = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useTranslation();
  const td = getI18nData<RelatedUI>(t, "related_content", "ui");

  const handleLogout = async () => {
    try {
      setIsSubmitting(true);
      await logoutAction();
      handleSuccess("Logout successful!", push, "/");
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "Error while logging out",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          className="flex w-full items-center justify-start gap-2 rounded bg-transparent px-4 py-3 text-base font-normal text-[#FF0040] hover:bg-transparent hover:text-[#FF0040]"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.75 15.75H3.75C3.35218 15.75 2.97064 15.592 2.68934 15.3107C2.40804 15.0294 2.25 14.6478 2.25 14.25V3.75C2.25 3.35218 2.40804 2.97064 2.68934 2.68934C2.97064 2.40804 3.35218 2.25 3.75 2.25H6.75"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 12.75L15.75 9L12 5.25"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15.75 9H6.75"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {td?.s4.v4 || "Signing out..."}
            </>
          ) : (
            <span>{td?.s4.v3 || "Log out"}</span>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-auto md:min-w-143.25!"
      >
        <DialogHeader className="pb-2">
          <DialogTitle className="flex-start gap-3">
            <div className="flex-center size-10 rounded-lg bg-[#FF0040] text-white">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.75 15.75H3.75C3.35218 15.75 2.97064 15.592 2.68934 15.3107C2.40804 15.0294 2.25 14.6478 2.25 14.25V3.75C2.25 3.35218 2.40804 2.97064 2.68934 2.68934C2.97064 2.40804 3.35218 2.25 3.75 2.25H6.75"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 12.75L15.75 9L12 5.25"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.75 9H6.75"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="col-start gap-1">
              <h3 className="text-lg font-bold md:text-xl">{td?.s4.v5}</h3>
              <p className="text-xs font-normal text-[#808EA3] md:text-sm">
                {td?.s4.v6}
              </p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="bg-Navsidebar border-cardbordercolor my-6 flex w-full flex-col items-start justify-start gap-6 rounded-lg border px-3 py-4 md:flex-row md:items-start md:justify-between">
          <div className="col-start gap-2">
            <h6 className="text-Grey-800 text-sm font-medium">{td?.s4.v7}</h6>
            <h3 className="text-Grey-500 text-base font-bold">{fullName}</h3>
          </div>
          <div className="col-start gap-2">
            <h6 className="text-Grey-800 text-sm font-medium">{td?.s4.v8}</h6>
            <h3 className="text-Grey-500 text-base font-bold">{email}</h3>
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <label
            htmlFor="remember"
            className="flex-start text-Grey-500 gap-2 text-base font-bold"
          >
            <input
              type="checkbox"
              id="remember"
              defaultChecked
              className="accent-Purple-500 size-4"
            />
            {td?.s4.v9}
          </label>
        </div>
        <div className="flex-between gap-5">
          <DialogClose asChild>
            <Button
              type="button"
              className="text-Grey-500 border-Grey-100 hover:bg-Grey-25 rounded border bg-white px-8 py-2"
            >
              {td?.s4.v10}
            </Button>
          </DialogClose>
          <Button
            type="button"
            onClick={handleLogout}
            className="rounded bg-[#FF0040] px-8 py-3 text-base font-normal text-white hover:bg-[#FF0040]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {td?.s4.v4}
              </>
            ) : (
              <span>{td?.s4.v3}</span>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Logout;
