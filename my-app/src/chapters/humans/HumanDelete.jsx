import { use, useState } from "react";
import { deleteHuman } from "../api/humanApi";
import { useNavigate } from "react-router";
import { Message } from "./Message";

export function HumanDelete() {
  const [humanNo, setHumanNo] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, isLoading] = useState(false);
  const navi = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (humanNo === "") {
      setMsg("삭제할 회원 번호를 입력하세요.");
      return;
    }
    if (!/\d{1,}/.test(humanNo)) {
      setMsg("회원번호는 숫자만 입력 가능합니다");
      setHumanNo("");
      return;
    }
    if (!confirm("정말로 탈퇴하시겠습니다?")) {
      return;
    }

    deleteHuman(humanNo).then((result) => {
      console.log(result);
      //setMsg("회원을 삭제했습니다.");
      //setHumanNo("");
      isLoading(true);
      setTimeout(() => {
        navi("/");
      }, 5000);
    });
  };

  if (loading) {
    return <h2>회원 탈퇴중입니다...잡시만 기다려주세요...</h2>;
  }

  return (
    <>
      <h2>회원 탈퇴하기</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="deleteNo">회원번호</label>
        <input
          type="text"
          id="deleteNo"
          value={humanNo}
          onChange={(e) => setHumanNo(e.target.value)}
        />
        <p>
          <button>삭제하기</button>
        </p>
      </form>

      <Message msg={msg} />
    </>
  );
}
