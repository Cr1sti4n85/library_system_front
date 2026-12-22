export type ApiErrorType = "BAD_CREDENTIALS" | "UNAUTHORIZED";

export class LoginError extends Error {
  public type: ApiErrorType;

  constructor(message: string, type: ApiErrorType) {
    super(message);
    this.name = "LoginError";
    this.type = type;
  }
}
