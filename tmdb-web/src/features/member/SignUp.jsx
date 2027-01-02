import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signUp } from "./memberApi";

import "./Member.css";

export function SignUp() {
  const navi = useNavigate();

  const [memberId, setMemberId] = useState("");
  const [memberPwd, setMemberPwd] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [memberName, setMemberName] = useState("");

  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    signUp({ memberId, memberPwd, memberEmail, memberName })
      .then(() => {
        alert("회원가입이 완료되었습니다.");
        navi("/login");
      })
      .catch((err) => {
        console.error(err.response);
        const resData = err.response?.data;
        if (resData?.data) {
          setErrors(resData.data);
        } else {
          setMessage(resData?.msg ?? "회원가입에 실패했습니다.");
        }
      })
      .finally(() => {
        setLoading(false);
        setMemberId("");
        setMemberPwd("");
        setMemberEmail("");
        setMemberName("");
      });
  };

  return (
    <>
      <section className="auth-box">
        <h1>회원가입</h1>

        {message && <p className="auth-error">{message}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="memberId">아이디</label>
          <input
            type="text"
            id="memberId"
            placeholder="영어, 숫자 4~20자 사이로 입력하세요."
            value={memberId}
            onChange={(e) => setMemberId(e.target.value)}
          />

          {errors.memberId && <p className="field-error">{errors.memberId}</p>}

          <label htmlFor="memberPwd">비밀번호</label>
          <input
            type="password"
            id="memberPwd"
            placeholder="영어, 숫자 8~13자 사이로 입력하세요."
            value={memberPwd}
            onChange={(e) => setMemberPwd(e.target.value)}
          />

          {errors.memberPwd && (
            <p className="field-error">{errors.memberPwd}</p>
          )}

          <label htmlFor="memberEmail">이메일</label>
          <input
            type="text"
            id="memberEmail"
            placeholder="이메일 형식으로 입력하세요."
            value={memberEmail}
            onChange={(e) => setMemberEmail(e.target.value)}
          />

          {errors.memberEmail && (
            <p className="field-error">{errors.memberEmail}</p>
          )}

          <label htmlFor="memberName">이름</label>
          <input
            type="text"
            id="memberName"
            placeholder="2~8자 사이로 입력하세요."
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
          />

          {errors.memberName && (
            <p className="field-error">{errors.memberName}</p>
          )}

          <button className="btn-submit" disabled={loading}>
            회원가입
          </button>
        </form>

        <p className="auth-footer">
          이미 계정이 있다면 <Link to="/login">로그인</Link>
        </p>
      </section>
    </>
  );
}
