import Image from "next/image";
import NetworkErrorIcon from "/public/svgs/reload.svg";
import ReloadButton from "./reload-button";
import { getErrorMessage } from "@/utils/error";
import { stripHtml } from "@/helpers/string";

export default function ErrorUI({
  code,
  message,
  description,
}: {
  code: number;
  message?: string;
  description?: string;
}) {
  const errMsg = getErrorMessage(code).message;
  const errDesc = getErrorMessage(code).description;

  return (
    <div className="flex h-full w-full items-center justify-center bg-white py-9">
      <div className="mx-auto flex w-full max-w-[352px] flex-col items-center">
        <div className="mb-4">
          <Image src={NetworkErrorIcon} alt="network error icon" />
        </div>

        <div className="mb-6 space-y-2 text-center">
          <h3 className="text-lg font-semibold">
            {message ? stripHtml(message) : errMsg}
          </h3>
          <p className="text-Grey-600 text-sm">
            {code === 500 || code === 502
              ? errDesc
              : description
                ? description
                : errDesc}
          </p>
        </div>

        {code !== 403 && <ReloadButton />}
      </div>
    </div>
  );
}
