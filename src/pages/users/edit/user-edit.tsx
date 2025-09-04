import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "../../../shared/config/axios";
import { User } from "../type";
import { useForm } from "react-hook-form";

export const UserEdit = () => {
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);

  const { register, handleSubmit } = useForm<{ firstName: string }>({
    values: user ? user : { firstName: "" },
  });

  const getUser = async () => {
    try {
      const response = await api.get(`/users/${id}`);
      setUser(response.data);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    getUser();
  }, [id]);

  const submit = async (data: { firstName: string }) => {
    try {
      const response = await api.put(`/users/${id}`, data);
      setUser(response.data);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)}>
      <input type="text" placeholder="firstName" {...register("firstName")} />
      <button type="submit">Edit</button>
    </form>
  );
};
