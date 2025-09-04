import { useUsersQuery } from "../users/api";

export const Posts = () => {
  const { data = [] } = useUsersQuery();

  return <h1>Posts</h1>;
};
