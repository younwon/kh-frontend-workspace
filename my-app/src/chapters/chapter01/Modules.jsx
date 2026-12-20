import { Strong, Title } from "./Modules.styles";

export function WhatIsReact() {
  return (
    <>
      <div>
        <h1 style={{ color: "forestgreen", fontSize: "44px" }}>리액트란</h1>
        <Title>스타일이 들어간 제목</Title>
        <Strong>스타일이 들어간 스트롱</Strong>
        <pre className="hello">
          UI(User Interface)를 구현하기 위한 JavaScript Library
          <br />
          자바스크립트 코드를 작성하고 코드의 단위를 Component로 구분함
          <br />
          Component들을 조합해서 복잡한 UI를 구성할 수 있음
          <br />
          SPA(Sing Page Application)을 구현하기 위한 용도로 사용됨
          <strong>화면을 예쁘게 만드는것과 react는 전혀 연관이 없음</strong>
          <br />
          NPM(Node Package Manager)라는 패키지매니저 + JSX(Bable문법)
        </pre>
      </div>
      <hr />
    </>
  );
}

export function WhatIsJsx() {
  return (
    <>
      <h2>JSX란 무엇인가??</h2>
      <pre>
        JSX(JavaScriptXML)는 JavaScript + XML을 활용한 자바스크립트 확장 문법
        <br />
        React.createElement('h1', null, 'Hello~') <br />
        JSX문법으로 리액트 요소 만들기 : <h1>Hello</h1> <br />
        JSX문법을 사용해서 JavaScript코드 내부에서 react의 "Element"를 생성할 수
        있음 + JavaScript의 모든 기능도 이용할 수 있음 + react공식이 같이 쓰라고
        권장함
        <br />
      </pre>
    </>
  );
}

export function WhatIsReactElement() {
  return (
    <>
      <h3>ReactElement란 무엇인가?</h3>
      <pre>
        Componenet를 구성하는 요소 <br />
        화면에 만들어내고 싶은 요소를 작성해서 React가 브라우저에 렌더링 할 수
        있도록 해줌 <br />
        특징 : 불변
        <hr />
        react는 index.html안에 있는 아이디 속성값이 root인 div요소안에서 모든
        요소를 관리
        <br />
        main.jsx에서 root.render()를 호출해서 ReactElement를 전달
        <br />
      </pre>
    </>
  );
}
