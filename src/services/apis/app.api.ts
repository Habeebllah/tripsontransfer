import { Api } from "./api";

export const contactUsApi = async (body: ContactUsPayload) => {
  return Api.post<ContactUsPayload, ApiResponse>(
    "/app/contact-us/",
    body,
  );
};
