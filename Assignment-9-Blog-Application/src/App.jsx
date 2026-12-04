
import { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:3001/blogs';

const blank = {
  title: '',
  content: '',
  author: '',
  image: ''
};

export default function App() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  async function load() {
    setLoading(true);
    setError('');

    try {
      const response = await axios.get(API);
      setBlogs(response.data);
    } catch {
      setError(
        'Could not load blogs. Make sure JSON Server is running on port 3001.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function save(e) {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      setError('Please enter a title and blog content.');
      return;
    }

    if (form.content.trim().split(/\s+/).length > 1000) {
      setError('Blog content must be 1000 words or fewer.');
      return;
    }

    try {
      const blogData = {
        ...form,
        createdAt: new Date().toISOString().slice(0, 10)
      };

      if (editing) {
        await axios.put(API + '/' + editing, {
          ...blogData,
          id: editing
        });
      } else {
        await axios.post(API, blogData);
      }

      setForm(blank);
      setEditing(null);
      setError('');
      setSelected(null);
      await load();
    } catch {
      setError('Unable to save the blog. Please try again.');
    }
  }

  function edit(blog) {
    setForm({
      title: blog.title,
      content: blog.content,
      author: blog.author || '',
      image: blog.image || ''
    });

    setEditing(blog.id);
    setSelected(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function remove(id) {
    if (!window.confirm('Delete this blog post?')) return;

    try {
      await axios.delete(API + '/' + id);
      setSelected(null);
      await load();
    } catch {
      setError('Unable to delete this post.');
    }
  }

  const filtered = blogs.filter(blog =>
    (
      blog.title +
      ' ' +
      blog.content +
      ' ' +
      blog.author
    )
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="shell">

      <header>
        <div>
          <span className="tag">WRITE · READ · SHARE</span>
          <h1>Thoughtspace<span>.</span></h1>
          <p>Ideas worth sharing.</p>
        </div>

        <div className="count">
          {blogs.length} POSTS
        </div>
      </header>

      {error && (
        <div className="error" role="alert">
          {error}
        </div>
      )}

      <section className="editor">
        <h2>
          {editing ? 'Edit your story' : 'Create a story'}
        </h2>

        <form onSubmit={save}>

          <input
            placeholder="Blog title"
            required
            value={form.title}
            onChange={e =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <div className="row">
            <input
              placeholder="Author name"
              value={form.author}
              onChange={e =>
                setForm({ ...form, author: e.target.value })
              }
            />

            <input
              placeholder="Image URL (optional)"
              value={form.image}
              onChange={e =>
                setForm({ ...form, image: e.target.value })
              }
            />
          </div>

          <textarea
            required
            rows="5"
            placeholder="Write your blog content (maximum 1000 words)..."
            value={form.content}
            onChange={e =>
              setForm({ ...form, content: e.target.value })
            }
          />

          <div className="actions">
            <small>
              {form.content.trim()
                ? form.content.trim().split(/\s+/).length
                : 0}
              /1000 words
            </small>

            <button className="btn" type="submit">
              {editing ? 'Update post' : 'Publish post'}
            </button>

            {editing && (
              <button
                type="button"
                className="light"
                onClick={() => {
                  setEditing(null);
                  setForm(blank);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <div className="bar">
        <h2>Latest stories</h2>

        <input
          className="search"
          placeholder="Search blogs..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading blogs...</p>
      ) : filtered.length === 0 ? (
        <p className="empty">
          No blogs found. Create the first story!
        </p>
      ) : (
        <section className="cards">

          {filtered.map(blog => (
            <article className="card" key={blog.id}>

              {blog.image && (
                <img
                  src={blog.image}
                  alt={blog.title}
                  onError={e => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              )}

              <div className="cardbody">

                <small>
                  {blog.createdAt} · {blog.author || 'Anonymous'}
                </small>

                <h3>{blog.title}</h3>

                <p>
                  {blog.content.slice(0, 155)}
                  {blog.content.length > 155 ? '...' : ''}
                </p>

                <div className="actions">
                  <button
                    className="light"
                    onClick={() => setSelected(blog)}
                  >
                    Read more
                  </button>

                  <button
                    className="light"
                    onClick={() => edit(blog)}
                  >
                    Edit
                  </button>

                  <button
                    className="danger"
                    onClick={() => remove(blog.id)}
                  >
                    Delete
                  </button>
                </div>

              </div>
            </article>
          ))}

        </section>
      )}

      {selected && (
        <div
          className="overlay"
          onClick={() => setSelected(null)}
        >
          <article
            className="modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setSelected(null)}
            >
              ×
            </button>

            <small>
              {selected.createdAt} · {selected.author || 'Anonymous'}
            </small>

            <h2>{selected.title}</h2>

            <p>{selected.content}</p>

            <div className="actions">
              <button
                className="btn"
                onClick={() => edit(selected)}
              >
                Edit story
              </button>

              <button
                className="light"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
          </article>
        </div>
      )}

      <footer>
        Thoughtspace · Built with React and JSON Server
      </footer>

    </main>
  );
}
