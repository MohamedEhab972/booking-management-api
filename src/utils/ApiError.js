export const errorResponce = ({
  status = 400,
  message = "Somthing went wrong",
  extra = null,
} = {}) => {
  throw new Error(message, { cause: { status, extra } });
};

export const BadRequestException = ({
  message = "Bad request",
  extra = null,
} = {}) => {
  return errorResponce({ status: 400, message, extra });
};

export const NotFoundException = ({
  message = "Not found",
  extra = null,
} = {}) => {
  return errorResponce({ status: 404, message, extra });
};

export const UnauthorizedException = ({
  message = "Unauthorized",
  extra = null,
} = {}) => {
  return errorResponce({ status: 401, message, extra });
};

export const ForbiddenException = ({
  message = "Forbidden",
  extra = null,
} = {}) => {
  return errorResponce({ status: 403, message, extra });
};

export const globalErrorHandler = (err, req, res, next) => {
  res
    .status(err.cause?.status || 500)
    .json({ status: false, message: err.message || "Internal Server Error" });
};
