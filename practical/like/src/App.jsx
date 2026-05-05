import { useEffect, useState } from 'react'

function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch users");
        }

        return response.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="panel">
      <h2>Names and Websites</h2>
      {loading && <p>Loading users...</p>}
      {error && <p className="error">{error}</p>}
      <div className="user-grid">
        {users.map((user) => (
          <article className="user-card" key={user.id}>
            <h3>{user.name}</h3>
            <a href={`https://jsonplaceholder.typicode.com/users}`} target="_blank" rel="noreferrer">
              {user.website}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <section className="panel center">
      <h2>like </h2>
      <button
        className="heart-button"
        aria-label="Toggle like"
        onClick={() => setLiked(!liked)}
      >
        {liked ? "\u2764\uFE0F" : "\uD83E\uDD0D"}
      </button>
      <p>{liked ? "Liked" : "Not liked"}</p>
    </section>
  );
}


export default function App() {
  return (
    <main>
      <h1>Liked button</h1>
      <LikeButton />
      <UsersList />
    </main>
  );
}

