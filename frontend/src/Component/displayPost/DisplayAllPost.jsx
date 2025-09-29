import React, { useEffect, useState } from "react";

const DisplayPost = () => {
  const [AllPost, setAllPost] = useState([]);
  useEffect(() => {
    fetch(`http://localhost:9000/Post/AllPost`)
      .then((response) => response.json())
      .then((data) => {
        console.log("Posts fetched:", data);
        if (Array.isArray(data)) {
          setAllPost(data);
        }
      })
      .catch((error) => {
        console.error("Error fetching Post", error);
      });
  }, []);
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-black min-h-screen">
      {AllPost.map((post) => (
        <div
          key={post.id}
          className="block max-w-sm p-6 !bg-black text-white border border-gray-200 rounded-lg shadow-sm"
        >
          <h1 className="text-center">{post.title}</h1>
          <span className="bg-gray-800 text-white text-xs font-medium px-2.5 py-0.5 rounded-sm">
            {post.category}
          </span>
          <p>{post.content}</p>
          <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-sm">
            {post.datepublished}
          </span>
        </div>
      ))}
    </div>
  );
};
export default DisplayPost;
