// UI출력
// 시각적인 요소 + 동적인 데이터
// => 서버로 AJAX 요청 => 서버에서 데이터를 응답받았다고 가정

import { styled } from "styled-components";

const StyledDiv = styled.div`
  width: 100%;
  height: 100px;
  border: 1px solid lightgray;
  padding-left: 15px;
  margin: 35px;
`;

const boards = [
  {
    boardNo: 1,
    boardTitle: "제목입니다1",
    boardWriter: "짱구",
  },
  {
    boardNo: 2,
    boardTitle: "제목입니다2",
    boardWriter: "맹구",
  },
  {
    boardNo: 3,
    boardTitle: "제목입니다3",
    boardWriter: "철수",
  },
];

function BoardInfo({ boardNo, boardTitle, boardWriter }) {
  console.log(boardNo, boardTitle, boardWriter);

  return (
    <StyledDiv>
      <div>번호 : {boardNo}</div>
      <div>제목 : {boardTitle}</div>
      작성자 : <strong>{boardWriter}</strong>
    </StyledDiv>
  );
}

export function Chapter02() {
  return (
    <>
      {boards.length > 0 ? (
        boards.map((e) => <BoardInfo {...e} key={e.boardNo} />)
      ) : (
        <h2>조회 결과가 존재하지 않습니다</h2>
      )}
      {/*
      <BoardInfo {...boards[0]} />
      <BoardInfo {...boards[1]} />
      <BoardInfo {...boards[2]} />
     */}
      {/*
      <StyledDiv>
        <div>{boards[0].boardNo}</div>
        <div>{boards[0].boardTitle}</div>
        작성자 : <strong>{boards[0].boardWriter}</strong>
      </StyledDiv>
      <StyledDiv>
        <div>{boards[1].boardNo}</div>
        <div>{boards[1].boardTitle}</div>
        작성자 : <strong>{boards[1].boardWriter}</strong>
      </StyledDiv>
      <StyledDiv>
        <div>{boards[2].boardNo}</div>
        <div>{boards[2].boardTitle}</div>
        작성자 : <strong>{boards[2].boardWriter}</strong>
      </StyledDiv>
     */}
      <br />
      React의 함수형 컴포넌트는 항상 Pure하게 만들어야함~~(순수함수)
    </>
  );
}
