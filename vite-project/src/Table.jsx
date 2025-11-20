import React, { useState } from "react";
import { users as initialUsers } from "./data/users";

const Table = () => {
  const [users, setUsers] = useState(initialUsers);
  const [editUserId, setEditUserId] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  const handleEditClick = (user) => {
    setEditUserId(user.id);
    setEditFormData({
      name: user.name,
      role: user.role,
      status: user.status,
      promote: user.promote,
      rating: user.rating,
      lastLogin: user.lastLogin,
      social: [...user.social],
    });
  };

  const handleCancelClick = () => {
    setEditUserId(null);
    setEditFormData({});
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "social") {
      setEditFormData({
        ...editFormData,
        social: value.split(",").map((s) => s.trim()),
      });
    } else {
      setEditFormData({
        ...editFormData,
        [name]: type === "checkbox" ? checked : value,
      });
    }
  };

  const handleSaveClick = (userId) => {
    const updatedUsers = users.map((user) =>
      user.id === userId ? { ...user, ...editFormData } : user
    );
    setUsers(updatedUsers);
    setEditUserId(null);
  };

  return (
    <table className="user-table">
      <thead>
        <tr>
          <th>User</th>
          <th>Role</th>
          <th>Status</th>
          <th>Social</th>
          <th>Promote</th>
          <th>Rating</th>
          <th>Last Login</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>
              {editUserId === user.id ? (
                <input
                  type="text"
                  name="name"
                  value={editFormData.name}
                  onChange={handleInputChange}
                />
              ) : (
                <div style={{ display: "flex", alignItems: "center" }}>
                  <img
                    src={user.avatar}
                    alt={user.name}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      marginRight: 10,
                    }}
                  />
                  {user.name}
                </div>
              )}
            </td>
            <td>
              {editUserId === user.id ? (
                <input
                  type="text"
                  name="role"
                  value={editFormData.role}
                  onChange={handleInputChange}
                />
              ) : (
                user.role
              )}
            </td>
            <td>
              {editUserId === user.id ? (
                <select
                  name="status"
                  value={editFormData.status}
                  onChange={handleInputChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              ) : (
                <span
                  style={{
                    color: user.status === "Active" ? "green" : "red",
                    fontWeight: "bold",
                  }}
                >
                  {user.status}
                </span>
              )}
            </td>
            <td>
              {editUserId === user.id ? (
                <input
                  type="text"
                  name="social"
                  value={editFormData.social.join(", ")}
                  onChange={handleInputChange}
                />
              ) : (
                user.social.join(", ")
              )}
            </td>
            <td>
              {editUserId === user.id ? (
                <input
                  type="checkbox"
                  name="promote"
                  checked={editFormData.promote}
                  onChange={handleInputChange}
                />
              ) : (
                <input type="checkbox" checked={user.promote} readOnly />
              )}
            </td>
            <td>
              {editUserId === user.id ? (
                <input
                  type="number"
                  step="0.1"
                  name="rating"
                  value={editFormData.rating}
                  onChange={handleInputChange}
                />
              ) : (
                <span style={{ color: user.ratingTrend === "up" ? "green" : "red" }}>
                  {user.rating}
                </span>
              )}
            </td>
            <td>
              {editUserId === user.id ? (
                <input
                  type="text"
                  name="lastLogin"
                  value={editFormData.lastLogin}
                  onChange={handleInputChange}
                />
              ) : (
                user.lastLogin
              )}
            </td>
            <td>
              {editUserId === user.id ? (
                <>
                  <button onClick={() => handleSaveClick(user.id)}>Save</button>
                  <button onClick={handleCancelClick}>Cancel</button>
                </>
              ) : (
                <button onClick={() => handleEditClick(user)}>Edit</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;