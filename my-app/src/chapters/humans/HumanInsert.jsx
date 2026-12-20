import { useState } from "react";
import { createHuman } from "../api/humanApi";

export function HumanInsert() {
  const [humanNo, setHumanNo] = useState("");
  const [humanName, setHumanName] = useState("");
  const [humanAge, setHumanAge] = useState("");

  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState([]);

  const handleSubmit = (e) => {
    const obj = {
      a: "a",
      b: null,
    };

    console.log(obj.b);

    e.preventDefault();

    const body = undefined;
    console.log(body?.body); // ? => 욥셔널체이닝 없으면 멈춰서 undefined(멈추지 않게)
    console.log(body?.body ?? `요청을 처리하지 못했습니다`); // null병합 : null하고 undefined만 뒤에
    console.log(null || `요청을 처리못함`); // 이건 한계가 있음

    const human = {
      humanNo: humanNo,
      humanName: humanName,
      humanAge: humanAge,
    };

    createHuman(human)
      .then((res) => {
        console.log(res);
        setMsg("회원 등록에 성공했습니다.");
        setErrors("");
        setHumanNo("");
        setHumanName("");
        setHumanAge("");
      })
      .catch((err) => {
        console.log(err.response.data);
        setMsg(err.response.data.message);
        //console.log(Object.values(err.response.data.data));
        setErrors(Object.values(err.response.data.data));
      });
  };

  return (
    <>
      <h2>등록</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="no">회원번호</label>
        <input
          type="number"
          id="no"
          onChange={(e) => setHumanNo(e.target.value)}
          value={humanNo}
        />
        <label htmlFor="name">이름</label>
        <input
          type="text"
          id="name"
          onChange={(e) => setHumanName(e.target.value)}
          value={humanName}
        />
        <label htmlFor="age">나이</label>
        <input
          type="number"
          id="age"
          onChange={(e) => setHumanAge(e.target.value)}
          value={humanAge}
        />
        <p>
          <button>등록하기</button>
        </p>
      </form>

      {msg && (
        <p>
          <strong>{msg}</strong>
        </p>
      )}
      {errors.length > 0 && (
        <ul>
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}
    </>
  );
}
