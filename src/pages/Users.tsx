import { useNavigate } from 'react-router-dom';
import { useUsers } from '../context/UsersContext';
import { useAuth } from '../context/AuthContext';
import './Users.css';

export const Users = () => {
  const { users, deleteUser } = useUsers();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleViewDetails = (userId: number) => {
    navigate(`/users/${userId}`);
  };

  const handleDelete = (userId: number, userName: string) => {
    if (window.confirm(`Are you sure you want to delete ${userName}?`)) {
      deleteUser(userId);
    }
  };

  return (
    <div className="users-container">
      <div className="users-header">
        <h1>Users Management</h1>
        <p className="users-count">Total Users: {users.length}</p>
      </div>
      
      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Department</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`role-badge ${user.role}`}>
                    {user.role}
                  </span>
                </td>
                <td>{user.department}</td>
                <td>{user.phone}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => handleViewDetails(user.id)}
                      className="btn-view"
                    >
                      View
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => handleDelete(user.id, `${user.firstName} ${user.lastName}`)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
