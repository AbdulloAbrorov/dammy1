import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { api } from "../../shared/config/axios";

export const useUsersQuery = () => {
  return useQuery({
    queryKey: ["users"],
    staleTime: 50000,
    queryFn: async () => {
      try {
        const response = await api.get("/users");
        return response.data.users;
      } catch (error: any) {
        toast.error(error.message);
      }
    },
  });
};

export const useUserDeleteMutate = () => {
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/users/${id}`);
    },
  });
};

export const useUserAddMutate = () => {
  return useMutation({
    mutationFn: async (data: any) => {
      await api.post(`/users`, data);
    },
  });
};
