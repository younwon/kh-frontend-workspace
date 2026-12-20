import { useEffect, useState } from "react";
import { getFoods } from "../api/foodApi";
import { Message } from "../humans/Message";
import { useNavigate } from "react-router";

export function Foods() {
  const [msg, setMsg] = useState("맛집을 불러오는 중입니다.");
  const [foods, setFoods] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [loading, isLoading] = useState(true);
  const navi = useNavigate();

  useEffect(() => {
    getFoods(pageNo)
      .then((res) => {
        //console.log(res);
        setFoods((foods) => [...foods, ...res.item]);
        setTotalCount(res.totalCount);
      })
      .catch(() => {
        setMsg("잠시 후 다시 시도해주세요");
      })
      .finally(() => {
        isLoading(false);
        setMsg("");
      });
  }, [pageNo]);

  const handleMore = () => {
    isLoading(true);
    //setPageNo(pageNo + 1); 항상 이전 값을 바탕으로 다음값을 만들 떄는 함수형으로 쓴다
    setPageNo((pageNo) => pageNo + 1);
  };

  return (
    <>
      <h2>부산 맛집 알아보기</h2>

      <p>
        부산광역시 공공데이터에서 받아온 맛집 목록이다. <br />
        가게 이름을 누르면 정보를 볼 수 있다.
      </p>

      {foods.map((food) => (
        <article key={food.UC_SEQ}>
          <h3>
            <a onClick={() => navi(`/foods/${food.UC_SEQ}`)}>
              {food.MAIN_TITLE}
            </a>
          </h3>
          <p>
            <small>{food.GUGUN_NM}</small> <br />
            {food.RPRSNTV_MENU}
          </p>
          <img src={food.MAIN_IMG_NORMAL} alt="식당메뉴" />
        </article>
      ))}

      <Message msg={msg} />
      {loading && <p>데이터를 불러오는 중...</p>}

      {foods.length < totalCount && (
        <p>
          <button onClick={handleMore} disabled={loading}>
            더 보기
          </button>{" "}
          <br />
          <small>
            전체 {totalCount}건 중 {foods.length}건
          </small>
        </p>
      )}
    </>
  );
}
