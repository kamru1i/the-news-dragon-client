import React from "react";
import { useLoaderData, useParams } from "react-router-dom";
import NewsCard from "../NewsCard/NewsCard";

const Category = () => {
  const { id } = useParams();
  const categoryNews = useLoaderData();
  const list = Array.isArray(categoryNews) ? categoryNews : [];

  return (
    <div>
      {id && <h2>This Category News: {list.length}</h2>}
      {list.map((news) => (
        <NewsCard key={news._id} news={news}></NewsCard>
      ))}
    </div>
  );
};

export default Category;
