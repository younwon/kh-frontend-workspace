export function Study() {
  const handleReq = () => {
    fetch("http://localhost:8009/study")
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
  };

  return (
    <>
      <h1>스프링 서버로 요청보내기</h1>

      <button onClick={handleReq}>시작~~</button>
    </>
  );
  /*
    브라우저에서 block
    1. localhost:5173의 JS가 브라우저에게 저 서버 localhost:8009에서 데이터좀 받아와
    2. 브라우저는 일단 출발 -> 서버는 응답
    3. 브라우저가 응답 헤더를 까봄 -> Access-Control-Allow-Origin이 찍혀있나?
    4. 안찍혀있으면 브라우즈는 JS에 데이터를 안넘겨줌

    origin(출처) => 프로토콜 / 도메인 / 포트 => 셋 중 하나라도 다르면 다른 출처
  */
}
