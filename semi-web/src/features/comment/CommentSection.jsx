import { useEffect, useState } from "react";
import { createComment, getComments } from "./commentApi";
import { formatDate } from "../../util/formatDate";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

const CommentSection = ({ boardNo }) => {
  const { user } = useAuth();
  const [comments, setCommensts] = useState([]);
  const [commentContent, setCommentContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [flag, setFlag] = useState(false);

  useEffect(() => {
    getComments(boardNo)
      .then((list) => setCommensts(list))
      .catch((err) => {
        console.error(err.response);
      });
  }, [boardNo, flag]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    createComment({ commentContent, refBoardNo: boardNo })
      .then(() => {
        setCommentContent("");
        setFlag((flag) => !flag);
      })
      .catch((err) => {
        console.log(err.respons);
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      <h3>댓글 {comments.length}개</h3>

      {user ? (
        <form onSubmit={handleSubmit}>
          <label htmlFor="commentContent">댓글작성</label>
          <textarea
            style={{ resize: "none" }}
            id="commentContent"
            rows="3"
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
          ></textarea>
          <button disabled={loading}>작성하기</button>
        </form>
      ) : (
        <p>
          댓글을 작성하려면 <Link to={"/login"}>로그인</Link>이 필요합니다.
        </p>
      )}

      <hr />

      {comments.map((c) => (
        <article key={c.commentNo}>
          <h3>{c.commentNo}</h3>
          <p style={{ whiteSpace: "pre-line" }}>{c.commentContent}</p>
          <small>{formatDate(c.creaDate)}</small>
        </article>
      ))}
    </>
  );
};

export default CommentSection;
