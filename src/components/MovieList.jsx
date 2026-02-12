import React from "react";
import MovieItem from "./MovieItem";
const MovieList = ({ data }) => {
  return (
    <div
      style={{
        width: "1400px",
        alignItems: "center",
        justifyContent: "space-between",
        margin: "auto",
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
        gap: "20px",
      }}
    >
      {data?.length > 0
        ? data.map((item) => <MovieItem {...item} key={item.Title} />)
        : "Loading..."}
    </div>
  );
};

export default MovieList;
