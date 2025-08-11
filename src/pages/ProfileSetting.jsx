import { useState } from 'react';
import { useAuth } from '../firebase/useAuth';
import { updateProfile, updatePassword } from 'firebase/auth';
import { auth } from '../firebase/firebase';

export default function ProfileSetting() {
  const { user } = useAuth();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  


  const reauthenticate = async (password) => {
    const credential = auth.EmailAuthProvider.credential(user.email, password);
    try {
      await auth.currentUser.reauthenticateWithCredential(credential);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      throw new Error('Current password is incorrect.');
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      if (displayName !== user.displayName) {
        await updateProfile(user, { displayName });
      }

      if (newPassword) {
        if (newPassword !== confirmPassword) {
          setError("New passwords don't match.");
          setLoading(false);
          return;
        }

        // Reauthenticate first for security
        await reauthenticate(currentPassword);

        await updatePassword(user, newPassword);
      }

      setMessage('Profile updated successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  return (
    <div>
      <h2>Profile Settings</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleUpdateProfile}>
        <label>
          Display Name:
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
          />
        </label>

        <label>
          Current Password (required to change password):
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
          />
        </label>

        <label>
          New Password:
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password"
          />
        </label>

        <label>
          Confirm New Password:
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Updating...' : 'Update Profile'}
        </button>
      </form>
    </div>
  );
}



