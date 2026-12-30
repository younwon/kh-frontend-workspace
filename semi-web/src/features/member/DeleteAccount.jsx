import { useState } from "react";
import { deleteAccount } from "./memberApi";

const DeleteAccount = () => {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!confirm("정말 탈퇴하시겠습니까?")) {
      return;
    }
    setLoading(true);

    deleteAccount(password)
      .then(() => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.replace("/");
      })
      .catch((err) => {
        setLoading(false);
        setMessage(err.response.data.msg);
      });
  };

  if (loading) {
    return (
      <>
        <h1>회원 탈퇴 중 입니다... 잠시만 기다려주세요...</h1>
      </>
    );
  }

  return (
    <>
      <h1>회원 탈퇴</h1>
      <p style={{ color: "red" }}>무를 수 없음</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="password">비밀번호 확인</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <p>
          <button>탈퇴하기</button>
        </p>
      </form>

      {message && <p>{message}</p>}
    </>
  );
};

export default DeleteAccount;
