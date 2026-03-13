import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function Detail() {

  const { id } = useParams();

  const [post, setPost] = useState(null);

  useEffect(() => {

    async function fetchPost() {

      const response = await fetch(`https://jsonplaceholder.typicode.com/posts?id=${id}`);
      const data = await response.json();

      setPost(data[0]);   
    }

    fetchPost();

  }, [id]);

  if (!post) return <h2>Loading...</h2>;

  return (

    <div style={{ padding: "40px" }}>

      <h2>Profile Page</h2>

      <div
        style={{
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(122, 219, 161)",
          maxWidth: "500px"
        }}
      >

        <h5> <span className="text-success">User ID:</span> {post.userId}</h5>

        <p><span className="text-success"> Title:</span>{post.title}</p>

        <p> <span className="text-success">Description:</span> {post.body}</p>

      </div>

    </div>

  );
}

export default Detail;







