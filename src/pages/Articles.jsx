import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Search, Filter, Eye, X } from 'lucide-react';

const initialArticles = [
  { id: 1, title: 'The Future of Artificial Intelligence in Everyday Life', category: 'Tech', author: 'Jane Doe', date: '2026-05-01', views: '45K', likes: '1.2K', dislikes: '12', comments: '340', status: 'Published', isTrending: true, isTopStory: true, selectFor: 'Both' },
  { id: 2, title: 'Global Summit Reaches Historic Climate Agreement', category: 'World', author: 'Pankaj Bharti', date: '2026-04-27', views: '120K', likes: '5K', dislikes: '45', comments: '1.1K', status: 'Published', isTrending: true, isTopStory: false, selectFor: 'Mobile' },
  { id: 3, title: 'Electric Vehicle Sales Surpass Gas Cars for the First Time', category: 'Business', author: 'Alex Smith', date: '2026-04-26', views: '98K', likes: '3.4K', dislikes: '89', comments: '890', status: 'Published', isTrending: false, isTopStory: true, selectFor: 'Desktop' },
  { id: 4, title: 'New Exoplanet Discovered with Earth-like Conditions', category: 'Science', author: 'Dr. Sarah Lee', date: '2026-04-25', views: '32K', likes: '890', dislikes: '5', comments: '120', status: 'Draft', isTrending: false, isTopStory: false, selectFor: 'Both' },
];

const Articles = () => {
  const [articles, setArticles] = useState([]);
  const [viewArticle, setViewArticle] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedArticles = localStorage.getItem('news_articles');
    if (storedArticles) {
      setArticles(JSON.parse(storedArticles));
    } else {
      localStorage.setItem('news_articles', JSON.stringify(initialArticles));
      setArticles(initialArticles);
    }
  }, []);

  const handleEdit = (id) => {
    navigate(`/articles/edit/${id}`);
  };

  const handleDelete = (id) => {
    const updated = articles.filter(a => a.id !== id);
    setArticles(updated);
    localStorage.setItem('news_articles', JSON.stringify(updated));
  };

  const handleToggleStatus = (id) => {
    const updated = articles.map(a => {
      if (a.id === id) {
        return { ...a, status: a.status === 'Published' ? 'Draft' : 'Published' };
      }
      return a;
    });
    setArticles(updated);
    localStorage.setItem('news_articles', JSON.stringify(updated));
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Articles</h2>
          <p className="text-muted mb-0">Manage your news articles, top stories, and trending content.</p>
        </div>
        <Link to="/articles/new" className="btn btn-primary-custom d-flex align-items-center gap-2">
          <Plus size={18} /> Add New Article
        </Link>
      </div>

      <div className="premium-card p-0 overflow-hidden">
        <div className="p-4 border-bottom border-secondary d-flex justify-content-between align-items-center bg-dark bg-opacity-50">
          <div className="d-flex align-items-center bg-dark rounded-pill px-3 py-2" style={{ width: '300px', border: '1px solid var(--border-color)' }}>
            <Search size={18} className="text-muted me-2" />
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="bg-transparent border-0 text-white w-100" 
              style={{ outline: 'none' }}
            />
          </div>
          <button className="btn btn-outline-light d-flex align-items-center gap-2 border-secondary">
            <Filter size={18} /> Filter
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-premium mb-0 table-hover">
            <thead>
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status / Tags</th>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3 text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.id}>
                  <td className="px-4 py-3">
                    <div className="fw-bold text-truncate" style={{ maxWidth: '250px' }}>{article.title}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge bg-secondary bg-opacity-25 text-light border border-secondary">{article.category}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="d-flex align-items-center gap-2">
                      <div className="form-check form-switch m-0 p-0 d-flex align-items-center">
                        <input 
                          className="form-check-input m-0 me-2" 
                          type="checkbox" 
                          role="switch" 
                          checked={article.status === 'Published'}
                          onChange={() => handleToggleStatus(article.id)}
                        />
                      </div>
                      <div className="d-flex flex-column gap-1 align-items-start">
                        {article.status === 'Published' ? 
                          <span className="badge bg-success bg-opacity-25 text-success rounded-pill px-2">Active</span> : 
                          <span className="badge bg-warning bg-opacity-25 text-warning rounded-pill px-2">Inactive</span>
                        }
                        <div className="d-flex gap-1 mt-1">
                          {article.isTrending && <span className="badge badge-trending" style={{fontSize: '10px'}}>Trending</span>}
                          {article.isTopStory && <span className="badge badge-top-story" style={{fontSize: '10px'}}>Top Story</span>}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">{article.author}</td>
                  <td className="px-4 py-3 text-muted">{article.date}</td>
                  <td className="px-4 py-3 text-end">
                    <button onClick={() => setViewArticle(article)} className="btn btn-sm btn-link text-success p-1"><Eye size={16} /></button>
                    <button onClick={() => handleEdit(article.id)} className="btn btn-sm btn-link text-info p-1"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(article.id)} className="btn btn-sm btn-link text-danger p-1"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-3 border-top border-secondary d-flex justify-content-between align-items-center bg-dark bg-opacity-50">
          <div className="text-muted small">Showing 1 to {articles.length} of {articles.length} entries</div>
          <ul className="pagination pagination-sm mb-0">
            <li className="page-item disabled"><a className="page-link bg-dark border-secondary text-muted" href="#">Previous</a></li>
            <li className="page-item active"><a className="page-link bg-danger border-danger" href="#">1</a></li>
            <li className="page-item"><a className="page-link bg-dark border-secondary text-light" href="#">2</a></li>
            <li className="page-item"><a className="page-link bg-dark border-secondary text-light" href="#">Next</a></li>
          </ul>
        </div>
      </div>

      {/* View Article Modal */}
      {viewArticle && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content premium-card border-secondary">
              <div className="modal-header border-secondary p-4">
                <h5 className="modal-title fw-bold text-white">Article Details</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setViewArticle(null)}></button>
              </div>
              <div className="modal-body p-4 text-light">
                <h4 className="fw-bold mb-3">{viewArticle.title}</h4>
                <div className="d-flex gap-3 mb-4 text-muted small">
                  <span><strong>Author:</strong> {viewArticle.author}</span>
                  <span><strong>Category:</strong> {viewArticle.category}</span>
                  <span><strong>Date:</strong> {viewArticle.date}</span>
                  <span><strong>Platform:</strong> {viewArticle.selectFor || 'Mobile'}</span>
                </div>
                
                <div className="row mb-4">
                  <div className="col-md-6">
                    <div className="border border-secondary rounded-3 overflow-hidden h-100 d-flex align-items-center justify-content-center bg-dark" style={{ minHeight: '200px' }}>
                      {viewArticle.image ? (
                        <img src={viewArticle.image} alt={viewArticle.title} className="img-fluid w-100" style={{ objectFit: 'cover' }} />
                      ) : (
                        <span className="text-muted">No Image Available</span>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="border border-secondary rounded-3 overflow-hidden h-100 d-flex align-items-center justify-content-center bg-dark" style={{ minHeight: '200px' }}>
                      {viewArticle.video ? (
                        <video src={viewArticle.video} controls className="img-fluid w-100" style={{ objectFit: 'cover', maxHeight: '100%' }} />
                      ) : (
                        <span className="text-muted">No Video Available</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-3">
                    <div className="bg-dark bg-opacity-50 border border-secondary rounded-3 p-3 text-center">
                      <div className="text-muted small mb-1">Views</div>
                      <div className="fw-bold fs-5 text-info">{viewArticle.views || '0'}</div>
                    </div>
                  </div>
                  <div className="col-3">
                    <div className="bg-dark bg-opacity-50 border border-secondary rounded-3 p-3 text-center">
                      <div className="text-muted small mb-1">Likes</div>
                      <div className="fw-bold fs-5 text-success">{viewArticle.likes || '0'}</div>
                    </div>
                  </div>
                  <div className="col-3">
                    <div className="bg-dark bg-opacity-50 border border-secondary rounded-3 p-3 text-center">
                      <div className="text-muted small mb-1">Dislikes</div>
                      <div className="fw-bold fs-5 text-danger">{viewArticle.dislikes || '0'}</div>
                    </div>
                  </div>
                  <div className="col-3">
                    <div className="bg-dark bg-opacity-50 border border-secondary rounded-3 p-3 text-center">
                      <div className="text-muted small mb-1">Comments</div>
                      <div className="fw-bold fs-5 text-warning">{viewArticle.comments || '0'}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-dark bg-opacity-50 border border-secondary rounded-3 p-3">
                  <h6 className="fw-bold mb-2">Content Snippet</h6>
                  <p className="text-muted mb-0" style={{ whiteSpace: 'pre-wrap' }}>
                    {viewArticle.content ? viewArticle.content : 'No content available for this article.'}
                  </p>
                </div>
              </div>
              <div className="modal-footer border-secondary p-3">
                <button type="button" className="btn btn-outline-light border-secondary" onClick={() => setViewArticle(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Articles;
