import { useEffect, useRef } from "react";

export function KakaoMap({ lat, lng, address }) {
  const hasKakao = Boolean(window.kakao);

  const mapBox = useRef(null); // document.getElementById를 대신함

  useEffect(() => {
    if (!hasKakao) {
      return;
    }
    const { kakao } = window;

    kakao.maps.load(() => {
      const position = new kakao.maps.LatLng(lat, lng);

      const map = new kakao.maps.Map(mapBox.current, {
        center: position,
        level: 3,
      });
      const marker = new kakao.maps.Marker({ position });
      marker.setMap(map);
    });
  }, [hasKakao, lat, lng]);

  if (!hasKakao) {
    return (
      <p>
        <strong>지도를 불러오지 못했습니다.</strong>
      </p>
    );
  }

  return (
    <figure>
      <div ref={mapBox} style={{ width: "100%", height: "400px" }}></div>
      <figcaption>{address}</figcaption>
    </figure>
  );
}
