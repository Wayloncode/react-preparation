import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Posts = () => {
  let navigate = useNavigate();
  const { id } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState();
  const [searchID, setSearchID] = useState(id);

  async function fetchPosts(userID) {
    setLoading(true);
    const { data } = await axios.get(
      `https://jsonplaceholder.typicode.com/posts?userId=${userID}`,
    );
    setPosts(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchPosts(searchID);
  }, []);

  return (
    <>
      <div className="post__search">
        <button onClick={() => navigate("/")}>← Back</button>
        <div className="post__search--container">
          <label className="post__search--label">Search by Id</label>
          <input
            type="number"
            value={searchID}
            onChange={(event) => setSearchID(event.target.value)}
            onKeyUp={(event) => {
              event.key === "Enter" && fetchPosts(searchID);
            }}
          />
          <button onClick={() => fetchPosts(searchID)}>Enter</button>
        </div>
      </div>
      {posts.map((post) =>
        !loading ? (
          <div className="post" key={post.id}>
            <div className="post__title">{post.title}</div>
            <p className="post__body">{post.body}</p>
          </div>
        ) : (
          <div className="post" key={post.id}>
            <div className="post__title">
              <div className="post__title--skeleton"></div>
            </div>
            <div className="post__body">
              <p className="post__body--skeleton"></p>
            </div>
          </div>
        ),
      )}
    </>
  );
};

export default Posts;
