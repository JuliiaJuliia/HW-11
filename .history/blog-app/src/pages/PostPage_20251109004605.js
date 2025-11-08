import { useParams, useNavigate } from "react-router-dom";
import posts from "../../data/posts";

const PostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return <h2>Статья не найдена</h2>;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>

      <button onClick={() => navigate(-1)}>Назад</button>
    </div>
  );
};

export default PostPage;
