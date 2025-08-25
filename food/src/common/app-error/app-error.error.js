import { responseError } from "../helper/response.helper";

/**
 *  - ham nay la noi xu ly cac loi cua app
 *  - neu co loi xay ra, middleware nay se duoc goi
 */
export const appError = (err,req,res,next) => {
  console.log(`middleware dac biet`, err);
  const resData = responseError(err?.message, err?.statusCode, err?.stack);
  res.status(resData.statusCode).json(resData);
}