import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { SignUp } from "./features/member/SignUp";
import { Login } from "./features/member/Login";
import { useState } from "react";
import { MyPage } from "./features/member/Mypage";
import { PrivateRoute } from "./components/common/PrivateRoute";
import CHangePassword from "./features/member/ChangePassword";
import { NotFound } from "./components/common/NotFound";
import DeleteAccount from "./features/member/DeleteAccount";
import BoardList from "./features/board/BoardList";
import BoardDetail from "./features/board/BoardDetail";
import BoardForm from "./features/board/BoardForm";
import Chat from "./features/chat/Chat";

function App() {
  const [user, setUser] = useState(null);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Chat />} />

        <Route path="/boards" element={<BoardList />} />
        <Route path="/boards/:boardNo" element={<BoardDetail />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRoute />}>
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/password" element={<CHangePassword />} />
          <Route path="/delete" element={<DeleteAccount />} />
          <Route path="/boards/form" element={<BoardForm />} />
          <Route path="/boards/:boardNo/form" element={<BoardForm />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
