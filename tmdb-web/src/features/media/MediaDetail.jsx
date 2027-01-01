import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getContent } from "./mediaApi";

import "./MediaDetail.css";

const MediaDetail = () => {
  const IMG_URL = import.meta.env.IMG_URL ?? "https://image.tmdb.org/t/p/";
  const { mediaType, mediaId } = useParams();
  const navi = useNavigate();

  const [media, setMedia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getContent(mediaType, mediaId)
      .then((res) => {
        setMedia(res);
      })
      .catch((err) => {
        setMessage(err.response.body);
      })
      .finally(() => setLoading(false));
  }, [mediaType, mediaId]);

  if (loading) {
    return <p className="detail-status">상세 정보를 불러오는 중입니다...</p>;
  }

  if (message) {
    return <p className="detail-status">{message}</p>;
  }

  if (!media) {
    return null;
  }

  return (
    <section>
      <button className="btn-back" onClick={() => navi(-1)}>
        ← 목록으로
      </button>

      <div className="detail-hero">
        <div className="detail-poster">
          {media.poster_path ? (
            /* 이 부분 수정: 상세 포스터 크기에 맞게 w500으로 변경 */
            <img
              src={`${IMG_URL}w500${media.poster_path}`}
              alt={media.title || media.name}
            />
          ) : (
            <div className="detail-poster-empty">이미지 없음</div>
          )}
        </div>

        {/* 이 부분 수정: 우측 작품 상세 정보 영역 */}
        <div className="detail-info">
          <h1>{media.title || media.name}</h1>
          <p className="original-title">
            {media.original_title || media.original_name}
          </p>

          <div className="meta-row">
            <span>{mediaType === "movie" ? "영화" : "TV"}</span>
            <span>·</span>
            <span>{media.release_date || media.first_air_date}</span>
            <span>·</span>
            <span>
              {mediaType === "movie"
                ? `${media.runtime || 0}분`
                : `시즌 ${media.number_of_seasons || 0}개`}
            </span>
            <span>·</span>
            <span className="rating">
              ★ {Number(media.vote_average || 0).toFixed(1)}
            </span>
          </div>

          {media.genres?.length > 0 && (
            <div className="genre-list">
              {media.genres.map((g) => (
                <span key={g.id} className="genre-tag">
                  {g.name}
                </span>
              ))}
            </div>
          )}

          <h3 className="overview-title">줄거리</h3>
          <p className="overview-text">
            {media.overview || "등록된 줄거리가 없습니다."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default MediaDetail;
