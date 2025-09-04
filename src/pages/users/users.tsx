import "./users.css";
import { api } from "../../shared/config/axios";
import type { User } from "./type";
import { useNavigate } from "react-router-dom";
import { useUserDeleteMutate, useUsersQuery, useUserAddMutate } from "./api";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
import { queryClient } from "../../App";

export const Users = () => {
  const navigate = useNavigate();

  const { isPending, isError, data = [] } = useUsersQuery();
  const { mutate } = useUserDeleteMutate();
  const { mutate: addUser } = useUserAddMutate();

  const handleDelete = async (id: number) => {
    mutate(id, {
      onError: (error) => {
        toast.error(error.message);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
        toast.success("Успешно");
      },
    });
  };

  const handleCreate = () => {
    addUser({name:"User"}, {
      onError: (error) => {
       
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
        toast.success("Успешно");
      },
    })
  }

  if (isPending) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <h1>Error</h1>;
  }

  return (
    <div className="users">
      {data.map((user: User) => (
        <div className="user" key={user.id}>
          <div>
            <div className="user-name">
              <img src={user.image} alt="" />
              <h1>{user.firstName}</h1>
            </div>
            <p>{user.email}</p>
          </div>
          <div className="btns">
            <button onClick={() => handleDelete(user.id)}>Delete</button>
            <button onClick={() => navigate(`/users/${user.id}`)}>
              Update
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
