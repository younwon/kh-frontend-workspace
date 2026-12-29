import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as requestLogin } from "./memberApi";
import { useAuth } from "../../context/AuthContext";

/*
    클라이언트 저장 공간
                    localStorage(이거사용)            sessionStorage          Cookie          Memory(variable)
    유지기간        지울때까지                          탭닫으면 삭제             만료때까지        탭닫으면삭제
    전송방법        직접헤더포함                        직접헤더포함               자동             직접헤더포함
    JS에서읽기      가능                                가능                   불가능(HttpOnly)      가능
*/

export function Login() {
  const navi = useNavigate();
  const [message, setMessage] = useState("");

  const [memberId, setMemberId] = useState("");
  const [memberPwd, setMemberPwd] = useState("");

  const { login, user, logout } = useAuth();

  //console.log(memberId, memberPwd);
  const handleSubmit = (e) => {
    e.preventDefault();

    requestLogin({ memberId, memberPwd })
      .then((res) => {
        //console.log(res.data)
        //localStorage.setItem("accessToken", res.data.accessToken);
        //localStorage.setItem("refreshToken", res.data.refreshToken);
        //console.log(value);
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
      {message && (
        <p>
          <strong>{message}</strong>
        </p>
      )}
      <form onSubmit={handleSubmit}>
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
        <p>
          <button>로그인</button>
        </p>
      </form>

      <p>
        아직 회원이 아니라면 <Link to="/signup">회원가입</Link>
      </p>
    </>
  );
}
