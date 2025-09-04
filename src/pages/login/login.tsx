import { useForm } from "react-hook-form";
import "./login.css";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "./schema";
import { loginFormData } from "./constants";
import type { LoginForm } from "./type";
import { api } from "../../shared/config/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: yupResolver(loginSchema),
    defaultValues: loginFormData,
  });

  const navigate = useNavigate();

  const submit = async (loginForm: LoginForm) => {
    try {
      const response = await api.post("/user/login", loginForm);
      localStorage.setItem("token", response.data.accessToken);
      navigate("/users");
      toast.success("Успешно!");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit(submit)}>
      <input type="text" placeholder="Username" {...register("username")} />
      {errors.username?.message && (
        <p style={{ color: "red" }}>{errors.username?.message}</p>
      )}
      <input type="password" placeholder="Password" {...register("password")} />
      {errors.password?.message && (
        <p style={{ color: "red" }}> {errors.password?.message}</p>
      )}
      <button type="submit">Login</button>
    </form>
  );
};
