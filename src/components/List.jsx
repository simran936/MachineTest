import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


function List() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {

    async function fetchData() {

      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await response.json();

      setPosts(data);
    }

    fetchData();

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>Posts</h1>

      <div
        style={{
          display: "grid",
          gap: "20px",
          maxHeight: "80vh",
          overflow: "scroll",
          overflowX:"hidden",
          
        }}
      >

        {posts.map((post) => (

          <Link
            to={`/detail/${post.id}`}
            style={{ textDecoration: "none", color: "black" }}
          >

            <div
              style={{
                padding: "15px",
                borderRadius: "10px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                background: "#fff"
              }}
            >

              <h4>User ID: {post.userId}</h4>

              <h3>{post.title}</h3>

              <p>{post.body}</p>

            </div>

          </Link>

        ))}

      </div>

    </div>

  );
}

export default List;




















