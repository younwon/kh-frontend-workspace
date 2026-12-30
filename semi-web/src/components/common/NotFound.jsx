import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <>
      <h1>존재하지 않는 주소입니다</h1>
      <p>주소를 다시 확인해보세요</p>
      <p>
        <Link to="/">메인으로</Link>
      </p>
    </>
  );
};
