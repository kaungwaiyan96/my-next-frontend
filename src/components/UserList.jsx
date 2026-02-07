import { useEffect, useState, useCallback } from "react";
// import { useUser } from "../contexts/UserContext"; // No longer needed if not logging out

export default function UserList() {
  // const { logout } = useUser();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const API_URL = import.meta.env.VITE_API_URL;

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/user`, {
        // credentials: "include" 
      });
      const data = await res.json();
      if (res.ok) {
        setUsers(data.users || []); 
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError(err.toString());
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch(`${API_URL}/api/user/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchUsers();
      } else {
        const data = await res.json();
        alert("Failed to delete: " + (data.message || "Unknown error"));
      }
    } catch (err) {
      alert("Error deleting user: " + err.message);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
        const res = await fetch(`${API_URL}/api/user/${editingUser._id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                firstname: editingUser.firstname,
                lastname: editingUser.lastname,
                email: editingUser.email,
                status: editingUser.status
            })
        });
        if (res.ok) {
            setEditingUser(null);
            fetchUsers();
        } else {
            const data = await res.json();
            alert("Failed to update: " + (data.message || "Unknown error"));
        }
    } catch (err) {
        alert("Error updating user: " + err.message);
    }
  };

  if (loading && users.length === 0) return <div>Loading users...</div>;
  if (error) return <div>Error loading users: {error}</div>;

  return (
    <div className="user-list-container">
      <h2>User Management</h2>
      
      {editingUser && (
        <div className="edit-form" style={{ marginBottom: "20px", padding: "15px", border: "1px solid #444", borderRadius: "8px", backgroundColor: "#2a2a2a" }}>
            <h3>Edit User: {editingUser.username}</h3>
            <form onSubmit={handleUpdate} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
                <div>
                    <label style={{ display: "block", marginBottom: "5px" }}>First Name:</label>
                    <input 
                        type="text"
                        style={{ width: "100%", padding: "8px" }}
                        value={editingUser.firstname || ""} 
                        onChange={e => setEditingUser({...editingUser, firstname: e.target.value})}
                    />
                </div>
                <div>
                    <label style={{ display: "block", marginBottom: "5px" }}>Last Name:</label>
                    <input 
                        type="text"
                        style={{ width: "100%", padding: "8px" }}
                        value={editingUser.lastname || ""} 
                        onChange={e => setEditingUser({...editingUser, lastname: e.target.value})}
                    />
                </div>
                <div>
                    <label style={{ display: "block", marginBottom: "5px" }}>Email:</label>
                    <input 
                        type="email"
                        style={{ width: "100%", padding: "8px" }}
                        value={editingUser.email || ""} 
                        onChange={e => setEditingUser({...editingUser, email: e.target.value})}
                    />
                </div>
                <div>
                    <label style={{ display: "block", marginBottom: "5px" }}>Status:</label>
                    <select 
                        style={{ width: "100%", padding: "8px" }}
                        value={editingUser.status || "ACTIVE"} 
                        onChange={e => setEditingUser({...editingUser, status: e.target.value})}
                    >
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="INACTIVE">INACTIVE</option>
                    </select>
                </div>
                <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                    <button type="submit" style={{ backgroundColor: "#4CAF50", color: "white" }}>Save</button>
                    <button type="button" onClick={() => setEditingUser(null)} style={{ backgroundColor: "#f44336", color: "white" }}>Cancel</button>
                </div>
            </form>
        </div>
      )}

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
                <tr style={{ borderBottom: "1px solid #444" }}>
                    <th style={{ padding: "10px" }}>Username</th>
                    <th style={{ padding: "10px" }}>First Name</th>
                    <th style={{ padding: "10px" }}>Last Name</th>
                    <th style={{ padding: "10px" }}>Email</th>
                    <th style={{ padding: "10px" }}>Status</th>
                    <th style={{ padding: "10px" }}>Actions</th>
                </tr>
            </thead>
            <tbody>
                {users.length > 0 ? (
                    users.map(user => (
                        <tr key={user._id} style={{ borderBottom: "1px solid #333" }}>
                            <td style={{ padding: "10px" }}>{user.username}</td>
                            <td style={{ padding: "10px" }}>{user.firstname}</td>
                            <td style={{ padding: "10px" }}>{user.lastname}</td>
                            <td style={{ padding: "10px" }}>{user.email}</td>
                            <td style={{ padding: "10px" }}>{user.status}</td>
                            <td style={{ padding: "10px", display: "flex", gap: "5px" }}>
                                <button onClick={() => setEditingUser(user)} style={{ fontSize: "0.8em", padding: "5px 10px" }}>Edit</button>
                                <button onClick={() => handleDelete(user._id)} style={{ fontSize: "0.8em", padding: "5px 10px", backgroundColor: "#d32f2f" }}>Delete</button>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="6" style={{ padding: "20px", textAlign: "center" }}>No users found.</td>
                    </tr>
                )}
            </tbody>
        </table>
      </div>
    </div>
  );
}
