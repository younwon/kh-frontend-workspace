import { useEffect, useState } from "react";
import { changePassword } from "./memberApi";

const CHangePassword = () => {
  const [memberPwd, setMemberPwd] = useState("");
  const [updatePwd, setUpdatePwd] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    changePassword({ memberPwd, updatePwd })
      .then(() => {
        setMemberPwd("");
        setUpdatePwd("");
        setMessage("");
        setDone("비밀번호를 변경했습니다.");
        //setTimeout(() => setDone(""), 2000);
      })
      .catch((err) => {
        //console.error(err.response)
        setMessage(err.response.data.msg ?? "비밀번호 변경에 실패했습니다.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!done) {
      return;
    }

    const timer = setTimeout(() => setDone(""), 2000);
    return () => clearTimeout(timer); // done이 또 바뀌거나 화면을 벗어나면 타이머 취소
  }, [done]);

  return (
    <>
      <h1>비밀번호 변경</h1>
      <p>비밀번호를 바꿔보아요</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="memberPwd">현재 비밀번호</label>
        <input
          type="password"
          value={memberPwd}
          onChange={(e) => setMemberPwd(e.target.value)}
          disabled={loading}
        />
        <label htmlFor="updatePwd">새 비밀번호</label>
        <input
          type="password"
          value={updatePwd}
          onChange={(e) => setUpdatePwd(e.target.value)}
          disabled={loading}
        />
        <p>
          <button disabled={loading}>변경하기</button>
        </p>
      </form>

      {done && <p style={{ color: "lightblue" }}>{done}</p>}
      {message && <p style={{ color: "red" }}>{message}</p>}
    </>
  );
};

export default CHangePassword;
