import { useState } from "react";
import { useEffect, useState } from "react";
import axios from "axios";

const EffectWithAPI = () => {
  const [posts, setpost] = useState([]);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((result) => {
        setpost(Result.data);
        console.log(Result.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [post]);
  return (
    <>
      <h1> work with API</h1>
      <h2>printing post title</h2>
      <ol>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ol>
    </>
  );
};
export default EffectWithAPI;
