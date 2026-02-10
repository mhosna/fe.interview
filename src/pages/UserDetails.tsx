import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUsers } from '../context/UsersContext';
import { useAuth } from '../context/AuthContext';
import { User } from '../types';
import './UserDetails.css';

export const UserDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { getUserById, updateUser } = useUsers();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [formData, setFormData] = useState<User | null>(null);

  useEffect(() => {
    if (id) {
      const foundUser = getUserById(parseInt(id));
      if (foundUser) {
        setUser(foundUser);
        setFormData(foundUser);
      } else {
        navigate('/users');
      }
    }
  }, [id, getUserById, navigate]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => prev ? {
      ...prev,
      [name]: value
    } : null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (id && formData) {
      updateUser(parseInt(id), formData);
      setUser(formData);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="user-details-container">
      <div className="user-details-header">
        <button onClick={() => navigate('/users')} className="back-btn">
          ← Back to Users
        </button>
        <h1>User Details</h1>
      </div>

      <div className="user-details-card">
        {!isEditing ? (
          <div className="user-info-display">
            <div className="user-avatar">
              <div className="avatar-circle">
                {user.firstName[0]}{user.lastName[0]}
              </div>
              <h2>{user.firstName} {user.lastName}</h2>
              <span className={`role-badge ${user.role}`}>{user.role}</span>
            </div>

            <div className="user-details-grid">
              <div className="detail-item">
                <label>Email</label>
                <p>{user.email}</p>
              </div>
              <div className="detail-item">
                <label>Password</label>
                <p>{'•'.repeat(user.password.length)}</p>
              </div>
              <div className="detail-item">
                <label>Phone</label>
                <p>{user.phone}</p>
              </div>
              <div className="detail-item">
                <label>Department</label>
                <p>{user.department}</p>
              </div>
              <div className="detail-item">
                <label>Address</label>
                <p>{user.address}</p>
              </div>
              <div className="detail-item">
                <label>Join Date</label>
                <p>{user.joinDate}</p>
              </div>
            </div>

            {isAdmin && (
              <div className="action-section">
                <button onClick={() => setIsEditing(true)} className="edit-btn">
                  Edit User
                </button>
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="user-edit-form">
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData?.firstName || ''}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData?.lastName || ''}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData?.email || ''}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="text"
                  id="password"
                  name="password"
                  value={formData?.password || ''}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData?.phone || ''}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="department">Department</label>
                <input
                  type="text"
                  id="department"
                  name="department"
                  value={formData?.department || ''}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData?.role || 'user'}
                  onChange={handleInputChange}
                  required
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="joinDate">Join Date</label>
                <input
                  type="date"
                  id="joinDate"
                  name="joinDate"
                  value={formData?.joinDate || ''}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group full-width">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData?.address || ''}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="save-btn">
                Save Changes
              </button>
              <button type="button" onClick={handleCancel} className="cancel-btn">
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
