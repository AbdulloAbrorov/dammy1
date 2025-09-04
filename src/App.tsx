import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Login } from "./pages/login/login";
import { Users } from "./pages/users/users";
import { Posts } from "./pages/posts/posts";
import { ToastContainer } from "react-toastify";
import { UserEdit } from "./pages/users/edit/user-edit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <nav style={{ display: "flex", gap: 10 }}>
          <Link to="/users">Users</Link>
          <Link to="/posts">Posts</Link>
        </nav>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserEdit />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="*" element={<h1>Not Found</h1>} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
