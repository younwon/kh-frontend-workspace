import { useNavigate } from "react-router-dom";

export function Header() {
  const navi = useNavigate();

  return (
    <header>
      <a onClick={() => navi("/")}>
        Pocket<span>Media</span>
      </a>

      <nav>
        <a onClick={() => navi("/media")}>영화·TV</a>
        <a onClick={() => navi("/signup")}>회원가입</a>
        <a onClick={() => navi("/login")}>로그인</a>
      </nav>
    </header>
  );
}
