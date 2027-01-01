import { use, useEffect, useState } from "react";
import { getMedia } from "./mediaApi";
import { Link, useNavigate } from "react-router-dom";

import "./MediaList.css";

const MediaList = () => {
  const IMG_URL = import.meta.env.IMG_URL ?? "https://image.tmdb.org/t/p/";

  const [page, setPage] = useState(1);
  const [media, setMedia] = useState([]);
  const [total, setTotal] = useState();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const navi = useNavigate();

  useEffect(() => {
    getMedia(page)
      .then((res) => {
        console.log(res);
        setMedia([...media, ...res.results]);
        setTotal(res.total_results);
      })
      .catch((err) => {
        setMessage(err.response.body);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [page]);

  const handelMore = () => {
    setLoading(true);
    setPage((page) => page + 1);
  };

  return (
    <>
      <h1>영화 & TV드라마</h1>

      <section className="media-grid">
        {media.map((content) => (
          <article
            key={`${content.id}-${content.media_type}`}
            className="media-card"
            onClick={() => navi(`/media/${content.media_type}/${content.id}`)}
          >
            <div className="poster-box">
              <span className="type-badge">
                {content.media_type === "movie" ? "영화" : "TV"}
              </span>

              {content.poster_path ? (
                <img
                  src={`${IMG_URL}w200${content.poster_path}`}
                  alt={content.title || content.name}
                />
              ) : (
                <div>이미지 없음</div>
              )}
            </div>

            <div className="card-body">
              <h3 className="card-title">{content.title || content.name}</h3>
              <p>
                <div className="card-meta">
                  <span>{content.release_date || content.first_air_date}</span>
                  <span className="rating">
                    ★ {Number(content.vote_average).toFixed(1)}
                  </span>
                </div>
              </p>
            </div>
            <hr />
          </article>
        ))}
      </section>

      {loading && <p className="status-msg">데이터를 불러오는 중입니다..</p>}

      {media.length < total && (
        <div className="more-wrap">
          <button className="btn-more" onClick={handelMore} disabled={loading}>
            더보기
          </button>
          <p className="more-count">
            전체 {total}건 중 {media.length}건
          </p>
        </div>
      )}
    </>
  );
};

export default MediaList;
