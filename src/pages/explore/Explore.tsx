import { useState } from "react";
import Navbar from "../../components/layout/Navbar";

// Lista simulada de usuários
const users = [
  { id: 1, username: "ana" },
  { id: 2, username: "lucas" },
  { id: 3, username: "maria" },
  { id: 4, username: "gustavo" },
  { id: 5, username: "bianca" },
  { id: 6, username: "carlos" },
  { id: 7, username: "juliana" },
  { id: 8, username: "marcos" },
  { id: 9, username: "patricia" },
];

export default function Explore() {
  const [query, setQuery] = useState("");

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="page explore-page">
      <h2>Explore</h2>

      <input
        type="search"
        placeholder="Buscar por @username"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
        className="search-input"
      />

      <div className="grid">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div key={user.id} className="card">
              {/* Placeholder avatar */}
              <div className="avatar-placeholder" />
              <p>@{user.username}</p>
            </div>
          ))
        ) : (
          <p className="no-results">Nenhum usuário encontrado.</p>
        )}
      </div>

      <Navbar />
    </div>
  );
}