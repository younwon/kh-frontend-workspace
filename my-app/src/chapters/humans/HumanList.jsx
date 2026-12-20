import axios from "axios";
import { useEffect, useState } from "react";

export function HumanList() {
  const [humans, setHumans] = useState([]);
  const [msg, setMsg] = useState("불러오는 중 입니다...");

  const loadHumans = () => {
    axios.get("http://localhost:8009/humans").then((res) => {
      //console.log(res.data.data);
      setHumans(res.data.data);
      setMsg(
        res.data.data.length === 0 ? "등록된 회원이 존재하지 않습니다." : "",
      );
    });
  };

  useEffect(() => {
    loadHumans();
  }, []);

  if (msg) {
    // 화면 렌더링 -> useEffect의 loadHumans()실행
    return <h3>{msg}</h3>;
  }

  return (
    <>
      <h2>회원 목록</h2>

      {msg && <p>{msg}</p>}

      {humans.length > 0 && (
        <table>
          <caption>전체 {humans.length}명</caption>
          <thead>
            <tr>
              <th>번호</th>
              <th>이름</th>
              <th>나이</th>
            </tr>
          </thead>
          <tbody>
            {humans.map((h) => (
              <tr key={h.humanNo}>
                <td>{h.humanNo}</td>
                <td>{h.humanName}</td>
                <td>{h.humanAge}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
