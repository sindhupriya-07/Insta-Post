import { useState } from 'react';

const Post = ({ title, content, image }) => {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div className="post-card">
      <img src={image} alt={content} />
      <h2>{title}</h2>
      <p>{content}</p>
      <button onClick={handleLike}>Like</button>
      <p>Likes: {likes}</p>
    </div>
  );
};

export default Post;   