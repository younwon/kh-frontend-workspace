import axios from "axios";
import { useState } from "react";
import { getHuman } from "../api/humanApi";

export function HumanDetail() {
  const [humanNo, setHumanNo] = useState("");
  const [msg, setMsg] = useState("");
  const [human, setHuman] = useState(null);

  const handleSubmit = (e) => {
    // form태그의 기본이벤트제거
    e.preventDefault();

    if (humanNo === "") {
      setMsg("조회할 회원보호를 입력해주세요.");
      setHuman(null);
      return;
    }

    if (!/\d{1,}/.test(humanNo)) {
      setMsg("회원번호는 숫자만 입력해주세요");
      setHuman(null);
      setHumanNo("");
      return;
    }

    //axios
    //.get(`http://localhost:8009/humans/${humanNo}`)
    getHuman(humanNo)
      .then((res) => {
        //console.log(res.data.data);
        setHuman(res);
        setMsg("");
        setHumanNo("");
      })
      .catch((err) => {
        console.log(err.response.data.message);
        setMsg(err.response.data.message);
      });
  };

  return (
    <>
      <h2>상세조회</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="no">회원번호</label>
        <input
          type="text"
          id="no"
          onChange={(e) => setHumanNo(e.target.value)}
          value={humanNo}
        />
        <p>
          <button>조회하기</button>
        </p>
      </form>

      {msg && (
        <p>
          <strong>{msg}</strong>
        </p>
      )}
      {human && (
        <article>
          <h3>{human.humanName}</h3>
          <p>
            회원번호 {human.humanNo}번 <br />
            나이 {human.humanAge}세
          </p>
        </article>
      )}
    </>
  );
}
