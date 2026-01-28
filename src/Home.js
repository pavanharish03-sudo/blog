import React, { useState, useCallback } from "react";
import Input from "./Input";
import PostDisplay from "./PostDisplay";

function Home() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posts, setPosts] = useState([]);

  const createPost = useCallback(() => {
    if (!title || !description) return;

    // setPosts([...posts, { title, description }]);
    setPosts((prevPost) => [...prevPost, { title, description }]);
    setTitle("");
    setDescription("");
  }, [title, description]);

  const deletePost = useCallback((indexToDelete) => {
    setPosts((prevPost) =>
      prevPost.filter((_, index) => index !== indexToDelete)
    );
  }, []);

  return (
    <div className="text-center ma-20">
      <div className="mb-20">
        <Input
          title={title}
          description={description}
          setTitle={setTitle}
          setDescription={setDescription}
        />
        <button
          data-testid="create-button"
          className="mt-10"
          onClick={createPost}
        >
          Create Post
        </button>
      </div>

      <div className="posts-section">
        <PostDisplay posts={posts} onDelete={deletePost} />
      </div>
    </div>
  );
}

export default Home;
