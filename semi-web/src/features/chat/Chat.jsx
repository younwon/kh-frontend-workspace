import { useState } from "react";
import { api } from "../../api/axios";

const Chat = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);
    setAnswer("답변을 만들어내고 있어요. 잠시만 기다려주세요!");

    api
      .get("/api/chat", { params: { query } })
      .then((res) => {
        setAnswer(res.data);
        setQuery("");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <h1>학습도우미 사용하기</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="query">질문을 입력하세요</label>
        <textarea
          id="query"
          rows="10"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        ></textarea>

        <p>
          <button disabled={loading}>질문하기</button>
        </p>
      </form>

      <p style={{ whiteSpace: "pre-line" }}>답변 : {answer}</p>
    </>
  );
};

export default Chat;
