import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getBoards } from "./boardApi";
import { formatDate } from "../../util/formatDate";
import { Link, useNavigate } from "react-router-dom";

const BoardList = () => {
  const { user } = useAuth();
  const [boards, setBoards] = useState([]);
  const [page, setPage] = useState(0);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(false);
  const navi = useNavigate();

  useEffect(() => {
    getBoards(page)
      .then((res) => {
        //console.log(res);
        setBoards([...boards, ...res]);
        setHasMore(res.length === 5);
      })
      .catch((err) => {
        setMessage(err.response.body);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [page]);

  const handleMore = () => {
    setLoading(true);
    setPage((page) => page + 1);
  };

  if (loading) {
    return <p>게시글을 불러오는 중입니다...</p>;
  }

  return (
    <>
      <h1>게시판</h1>
      <p>어서오세요~ 게시글을 작성해보세요~~</p>

      {user && (
        <p>
          <button onClick={() => navi("/boards/form")}>작성하기</button>{" "}
        </p>
      )}

      {boards.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>번호</th>
              <th>제목</th>
              <th>작성자</th>
              <th>작성일</th>
            </tr>
          </thead>
          <tbody>
            {boards.map((b) => (
              <tr key={b.boardNo}>
                <td>{b.boardNo}</td>
                <td>
                  <Link to={`/boards/${b.boardNo}`}>{b.boardTitle}</Link>
                </td>
                <td>{b.boardWriter}</td>
                <td>{formatDate(b.createDate).slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {hasMore && (
        <p>
          <button onClick={handleMore} disabled={loading}>
            더 보기
          </button>
        </p>
      )}
    </>
  );
};

export default BoardList;
