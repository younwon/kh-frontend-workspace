import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function Header() {
  const navi = useNavigate();
  const { user, logout, check } = useAuth();

  return (
    <header>
      <a onClick={() => navi("/")}>웹 개발</a>

      <nav>
        <a onClick={() => navi("/boards")}>게시판</a>

        {user ? (
          <>
            <button onClick={logout}>로그아웃</button>
            <small>{user.memberName} 님</small>
          </>
        ) : (
          <>
            <a onClick={() => navi("/signup")}>회원가입</a>
            <a onClick={() => navi("/login")}>로그인</a>
          </>
        )}
      </nav>
    </header>
  );
}
