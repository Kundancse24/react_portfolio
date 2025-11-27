import React, { useEffect, useState } from "react";

const Submissions = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:8081";
    fetch(`${baseUrl}/api/contacts`)
      .then(async (res) => {
        if (!res.ok) throw new Error(await res.text());
        return res.json();
      })
      .then((data) => setItems(data))
      .catch(() => setError("Failed to load submissions"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <h1>Submissions</h1>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <table className="table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {items.map((c, i) => (
              <tr key={i}>
                <td>{c.fullname}</td>
                <td>{c.email}</td>
                <td>{c.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
};

export default Submissions;
