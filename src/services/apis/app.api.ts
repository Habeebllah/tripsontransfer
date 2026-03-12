import { Api } from "./api";

export const contactUsApi = async (body: ContactUsPayload) => {
  return Api.post<ContactUsPayload, ApiResponse>(
    "/app/contact-us/",
    body,
  );
};

export const deleteAccountApi = async (body: DeleteAccountPayload) => {
  return Api.post<DeleteAccountPayload, ApiResponse>(
    "/app/account-delete-request/",
    body,
  );
};
