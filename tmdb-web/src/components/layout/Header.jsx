import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function Header() {
  const navi = useNavigate();
  const { user, logout, check } = useAuth();

  const handleLogout = () => {
    logout();
    navi("/");
  };

  return (
    <header>
      <a onClick={() => navi("/")}>
        Pocket<span>Media</span>
      </a>

      <nav>
        {!check && user && (
          <>
            <span className="nav-welcome">
              <strong>{user.memberName}</strong>님 환영합니다
            </span>
            <button onClick={handleLogout}>로그아웃</button>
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
