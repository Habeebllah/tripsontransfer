type GetOptions = {
  method: "GET";
  url: string;
};

type PostOptions<T> = {
  method: "POST";
  url: string;
  body: T | undefined;
};

type PutOptions<T> = {
  method: "PUT";
  url: string;
  body: T;
};

type PatchOptions<T> = {
  method: "PATCH";
  url: string;
  body: T;
};

type DeleteOptions<T> = {
  method: "DELETE";
  url: string;
  body: T | undefined;
};

type OptionsType<T> =
  | GetOptions
  | PostOptions<T>
  | PutOptions<T>
  | PatchOptions<T>
  | DeleteOptions<T>;

type ApiResponseType<R> =
  | { ok: true; status: number; body: R }
  | {
      ok: false;
      status: number;
      body: { code: number; message: string; description: string };
    };
