import { object } from "yup";
import * as yup from "yup";

export const loginSchema = object({
  username: yup.string().required("username хатман мебошад!"),
  password: yup
    .string()
    .min(4, "Минимум 4 символ")
    .max(20, "Максимум 20 символ")
    .required("username хатман мебошад!"),
}).required();
