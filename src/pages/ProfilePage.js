import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function ProfilePage() {
  const { currentUser, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    bio: currentUser?.bio || '',
    location: currentUser?.location || ''
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <div className="page-section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Profile</p>
          <h2>Your account</h2>
        </div>
      </div>

      <div className="profile-layout">
        <div className="panel-card profile-card">
          <div className="profile-avatar">{currentUser?.name?.charAt(0) || 'U'}</div>
          <h3>{currentUser?.name}</h3>
          <p>{currentUser?.email}</p>
          <p>{currentUser?.bio}</p>
        </div>

        <div className="panel-card">
          <form onSubmit={handleSubmit} className="auth-form profile-form">
            <label>
              Name
              <input type="text" name="name" value={form.name} onChange={handleChange} />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} />
            </label>
            <label>
              Location
              <input type="text" name="location" value={form.location} onChange={handleChange} />
            </label>
            <label>
              Bio
              <textarea name="bio" rows="5" value={form.bio} onChange={handleChange} />
            </label>
            <button type="submit" className="btn btn-primary">Save changes</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
