import { useState } from 'react';

const initial = { name: '', role: 'Classmate', rating: '5', message: '', agree: false };
const MAX = 200;

export default function GuestbookForm() {
  const [form, setForm] = useState(initial);
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.message.trim().length < 5) {
      setError('Please write at least 5 characters in your comment.');
      return;
    }
    setError('');
    setEntries((prev) => [{ ...form, id: Date.now() }, ...prev]); // memory only, nothing saved
    setForm(initial);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="form">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required
                 value={form.name} onChange={handleChange} />
        </div>

        <div className="field">
          <label htmlFor="role">I am a</label>
          <select id="role" name="role" value={form.role} onChange={handleChange}>
            <option>Classmate</option>
            <option>Professor</option>
            <option>Recruiter</option>
            <option>Visitor</option>
          </select>
        </div>

        <fieldset className="field">
          <legend>How do you rate this website?</legend>
          {['1', '2', '3', '4', '5'].map((n) => (
            <label key={n} className="inline">
              <input type="radio" name="rating" value={n}
                     checked={form.rating === n} onChange={handleChange} /> {n}
            </label>
          ))}
        </fieldset>

        <div className="field">
          <label htmlFor="message">Comment</label>
          <textarea id="message" name="message" rows="4" maxLength={MAX}
                    value={form.message} onChange={handleChange} />
          <small>{form.message.length}/{MAX} characters</small>
        </div>

        <div className="field">
          <label className="inline">
            <input type="checkbox" name="agree" required
                   checked={form.agree} onChange={handleChange} />
            {' '}I agree my comment may be displayed on this page
          </label>
        </div>

        {error && <p role="alert" className="error">{error}</p>}
        <button type="submit" className="btn">Sign Guestbook</button>
      </form>

      <h2>Comments ({entries.length})</h2>
      {entries.length === 0 ? (
        <p>No comments yet. Be the first!</p>
      ) : (
        <ul className="entries">
          {entries.map((en) => (
            <li key={en.id}>
              <strong>{en.name}</strong> ({en.role}) rated it {en.rating}/5
              <p>{en.message}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}