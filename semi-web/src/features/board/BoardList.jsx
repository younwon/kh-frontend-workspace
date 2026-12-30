import { useAuth } from "../../context/AuthContext";

const BoardList = () => {
  const { user } = useAuth();
  const [boards, setBoards] = useState([]);

  return (
    <>
      <h1>게시판</h1>
      <p>어서오세요~ 게시글을 작성해보세요~~</p>

      {user && (
        <p>
          <button>작성하기</button>{" "}
        </p>
      )}
    </>
  );
};

export default BoardList;
