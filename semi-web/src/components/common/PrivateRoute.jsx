import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
/*
    앞으로 할 것
    토큰 만료 시 자동 재발급
    로그아웃 시 서버에도 요청

    전체 흐름
    로그인(앞단에서의)
    아이디/비밀번호 입력 후 버튼 클릭 => POST 요청 => token2개 + 회원정보 응답 
    => AuthContext login(res.data) 호출 => 토큰은 localStorage, 회원의 정보 user State => useAuth()를 사용하는 컴포넌트가 전부 다시 그려짐
    --------------------------------------------------------------------------------------------
    로그인 후 모든 요청
    요청 인터셉터가 토큰을 헤더에 포함 => 서버의 JwtFilter가 읽음
    --------------------------------------------------------------------------------------------
    화면 전환
    PrivateRoute가 user 확인 => 있으며 outlet, 없으면 /login
    ---------------------------------------------------------------------------------------------
    새로고침
    state가 사라지는 이슈 => localStorage에 있는 token으로 갱신 -> /me GET 요청 user복구, 그동안 check가 true
*/
export function PrivateRoute() {
  const { user, check } = useAuth();

  if (check) {
    return <p>로그인 상태를 확인 중 입니다.</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
