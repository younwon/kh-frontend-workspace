import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { login as requestLogin } from "./memberApi";

import "./Member.css";

const Login = () => {
  const navi = useNavigate();

  const [message, setMessage] = useState("");
  const [memberId, setMemberId] = useState("");
  const [memberPwd, setMemberPwd] = useState("");

  const { login } = useAuth();

  const handelSubmit = (e) => {
    e.preventDefault();

    requestLogin({ memberId, memberPwd })
      .then((res) => {
        console.log(res.data);
        login(res.data);
        navi("/");
      })
      .catch((err) => {
        console.error(err.response);
        setMessage(err.response?.data?.msg ?? "로그인에 실패했습니다.");
      });
  };

  return (
    <>
      <section className="auth-box">
        <h1>로그인</h1>

        {message && <p className="auth-error">{message}</p>}

        <form className="auth-form" onSubmit={handelSubmit}>
          <label htmlFor="memberId">아이디</label>
          <input
            type="text"
            id="memberId"
            value={memberId}
            onChange={(e) => setMemberId(e.target.value)}
          />
          <label htmlFor="memberPwd">비밀번호</label>
          <input
            type="password"
            id="memberPwd"
            value={memberPwd}
            onChange={(e) => setMemberPwd(e.target.value)}
          />
          <button className="btn-submit">로그인</button>
        </form>

        <p className="auth-footer">
          아직 회원이 아니라면 <Link to="/signup">회원가입</Link>
        </p>
      </section>
    </>
  );
};

export default Login;
