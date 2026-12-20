/*
    컴포넌트 내부에서 변경이 가능한 데이터 값을 관리해야할 경우
    props는 불변객체기 때문에 사용할 수 없음

    화면에 표시하는 값, 변화해야하는 값, 그 외의 상태 등 모두 State를 통해서 관리
    ex) 숫자, 문자, 배열, 객체, 논리, null, 버튼을 클릭했는가? / 모달이 열렸는가?
    / 에러가 발생했는가? / 숫자값이 증가·감소했는가? /문자를 작성했는가? 지웠는가?
    / 배열에 요소가 추가되었는가? / 객체가 생성되었는가? / 속성이 있는가?...

    함수형 컴포넌트에서는 State를 관리하기 위해서 useState라는 Hook을 사용

    Hook : react 16.8 버전부터 새롭게 추가된 기능 react쓰면서 유용하게 사용하는 내장함수
    Hook이 나오기 이전에는 클래스 컴포넌트를 사용

*/

import { useEffect, useState } from "react";

export function Chapter03() {
  //let count = 0;
  const [count, setCount] = useState(0);
  /*
    구조 분해 할당

    useState호출 시 배열이 반환됨 : 요소는 두개
    [인자값으로 전달한 값이 대입되어있는 변수, 변수를 조작할 수 있는 setter]
    컴표넌트내부에서 값을 사용해야하는 경우 무조건 state라는 개념을 이용해야함
    useState()호출 시에는 반드시 인자값을 넘겨야함 --> 처음에는 초기값
    문자, 숫자, 논리, 객체, 배열, undefind, NaN, null
  */

  const onClickButton = () => {
    //count = count + 1;
    //console.log(count);
    setCount((count) => count + 1);
  };
  /*
    리엑트에서 컴포넌트 함수를 호출 => 렌더링 => 헌재 DOM하고 가상 DOM하고 비교 => 바뀐 부분만 DOM 반영 => 커밋

    J.S / JQuery => DOM을 고친다
    react => DOM을 직접 거드리지 않는다 => 데이터만 바꾼다

    버튼을 클릭했을 때 setter를 호출해서 state를 변경했더니 수치가 바뀌고 화면이 변경됨

    컴포넌트가 재렌더링 되었기 때문에
    함수형컴포넌트는 State(상태)가 변경될 때마다 처음부터 다시 수행됨
    react는 Virtual DOM이라는 개념을 사용해서 변경된 부분만 실제 DOM에 반영 => 이 과정을 재렌더링이라고 표현함
    
    새로운값 set -> state 변경 -> 함수형컴포넌트 다시 호출 -> 실제 DOM 가상 DOM 비교 -> 바뀐 부분만 재렌더링

    react 재렌더링 조건
    1. setter를 이용한 state의 변경
    2. props값이 변경
    3. 재렌더링이 일어난 컴포넌트의 모든 하위 컴포넌트
   */

  //=================================

  /*
    이 컴포넌트가 첫 렌더링(MOUNT), 재렌더링(UPDATE) 될 때 무언가 수행하고 싶다. 
    -> useEffect(() =>{}, [])
    [] => 첫 렌더링때만 수행하고 싶을 때
    {state, state, state} => 각각의 state가 set될 때마다 수행 

    Hook 사용 시 주의사항
    - 최상위 블럭에서만 호출해서 사용해야함(반복, 조건, 함수 내부에서 호출 금지)
    - React의 함수컴포넌트에서만 사용가능
  */

  useEffect(() => {
    alert("안녕~~");
  }, [count]);

  const [text, setText] = useState("");
  const inputText = (e) => {
    setText(e.target.value);
  };

  return (
    <>
      <h1>매우매우 중요 매우매우</h1>
      <hr />
      <h3>{count}</h3>
      <button onClick={onClickButton}>님들 눌러보셈 숫자가 증가함</button>
      <hr />
      <h2>사용자에게 값 입력받기</h2>
      <br />
      <br />
      <input type="text" onChange={inputText} />
      <br />
      <span>사용자가 입력한 값 : {text}</span>
    </>
  );
}
