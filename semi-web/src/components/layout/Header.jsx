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

        {!check && user && (
          <>
            <a onClick={() => navi("/password")}>비밀번호변경</a>
            <a onClick={() => navi("/delete")}>탈퇴하기</a>
            <button onClick={logout}>로그아웃</button>
          </>
        )}

        {!check && !user && (
          <>
            <a onClick={() => navi("/signup")}>회원가입</a>
            <a onClick={() => navi("/login")}>로그인</a>
          </>
        )}
      </nav>
    </header>
  );
}
