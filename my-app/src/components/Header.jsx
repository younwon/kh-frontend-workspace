import { useNavigate } from "react-router";
import "./Layout.css";

export function Header() {
  const navi = useNavigate();
  return (
    <header className="header">
      <nav className="nav">
        <a onClick={() => navi("/")}>홈으로</a>
        <a onClick={() => navi("/chap01")}>챕터1</a>
        <a onClick={() => navi("/chap02")}>챕터2</a>
        <a onClick={() => navi("/chap03")}>챕터3</a>
        <a onClick={() => navi("/study")}>스터디</a>
        <a onClick={() => navi("/humans")}>회원목록조회</a>
        <a onClick={() => navi("/human")}>회원상세조회</a>
        <a onClick={() => navi("/create")}>회원추가</a>
        <a onClick={() => navi("/delete")}>회원삭제</a>
        <a onClick={() => navi("/foods")}>부산맛집</a>
      </nav>
    </header>
  );
}
