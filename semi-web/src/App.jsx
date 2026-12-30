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

function App() {
  const [user, setUser] = useState(null);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={<div style={{ height: "400px" }}>메인페이지</div>}
        />

        <Route path="/boards" element={<BoardList />} />
        <Route path="/boards/:boardNo" element={<BoardDetail />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRoute />}>
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/password" element={<CHangePassword />} />
          <Route path="/delete" element={<DeleteAccount />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
