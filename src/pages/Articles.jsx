import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, Filter, Eye, X, ThumbsUp, MessageSquare, Bookmark } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { getArticles, deleteArticle, updateArticle } from '../features/article/articleSlicer';
import { getCategories } from '../features/category/categorySlicer';
import { Link, useNavigate } from 'react-router-dom';

const Articles = () => {
  const dispatch = useDispatch();
  const { articles } = useSelector((state) => state.article);
  const { categories } = useSelector((state) => state.category);
  const [viewArticle, setViewArticle] = useState(null);
  const [search, setSearch] = useState('');
  const [lang, setLang] = useState('');
  const [catId, setCatId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(getArticles({
        search,
        lang,
        catId
      }));
    }, 500);

    return () => clearTimeout(timer);
  }, [dispatch, search, lang, catId]);

  const handleEdit = (id) => {
    navigate(`/articles/edit/${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this article?")) {
      await dispatch(deleteArticle(id));
      dispatch(getArticles({ search, lang, catId }));
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'draft' : 'active';
    await dispatch(updateArticle({ id, data: { status: newStatus } }));
    dispatch(getArticles({ search, lang, catId }));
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
        <div className="p-4 border-bottom border-secondary d-flex flex-wrap gap-3 justify-content-between align-items-center bg-dark bg-opacity-50">
          <div className="d-flex align-items-center bg-dark rounded-pill px-3 py-2" style={{ width: '300px', border: '1px solid var(--border-color)' }}>
            <Search size={18} className="text-muted me-2" />
            <input
              type="text"
              placeholder="Search articles..."
              className="bg-transparent border-0 text-white w-100"
              style={{ outline: 'none' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="d-flex gap-3">
            <select
              className="form-select form-control-premium bg-dark text-white border-secondary rounded-pill px-4"
              style={{ width: '150px' }}
              value={lang}
              onChange={(e) => setLang(e.target.value)}
            >
              <option value="">Language</option>
              <option value="Hindi">Hindi</option>
              <option value="English">English</option>
              <option value="Tamil">Tamil</option>
              <option value="Telugu">Telugu</option>
            </select>

            <select
              className="form-select form-control-premium bg-dark text-white border-secondary rounded-pill px-4"
              style={{ width: '200px' }}
              value={catId}
              onChange={(e) => setCatId(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat._id}>{cat.catName}</option>
              ))}
            </select>

            <button
              onClick={() => { setSearch(''); setLang(''); setCatId(''); }}
              className="btn btn-outline-secondary rounded-pill px-4 d-flex align-items-center gap-2"
            >
              <X size={16} /> Reset
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-premium mb-0 table-hover">
            <thead>
              <tr>
                <th className="px-4 py-3" style={{ width: '80px' }}>Media</th>
                <th className="px-4 py-3">Details</th>
                <th className="px-4 py-3">Category / Lang</th>
                <th className="px-4 py-3">Status / Tags</th>
                <th className="px-4 py-3">Engagement</th>
                <th className="px-4 py-3 text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article._id}>
                  <td className="px-4 py-3">
                    <div className="rounded overflow-hidden bg-dark border border-secondary d-flex align-items-center justify-content-center" style={{ width: 60, height: 40 }}>
                      {article.images?.[0]?.url ? (
                        <img src={article.images[0].url.startsWith('http') ? article.images[0].url : `https://app.mirrornow.cloud/${article.images[0].url}`} className="w-100 h-100" style={{ objectFit: 'cover' }} alt="" />
                      ) : article.videos?.[0]?.url ? (
                        <div className="text-info small">Video</div>
                      ) : (
                        <span className="text-muted" style={{ fontSize: '10px' }}>No Media</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="fw-bold text-truncate mb-1" style={{ maxWidth: '250px' }}>{article.newsName}</div>
                    <div className="d-flex align-items-center gap-2">
                      <span className="text-muted small">By {article.createdBy?.name || 'Admin'}</span>
                      <span className="text-muted small">•</span>
                      <span className="text-muted small">{new Date(article.createdAt).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="d-flex flex-column gap-1">
                      <span className="badge bg-secondary bg-opacity-10 text-light border border-secondary border-opacity-25 w-fit">
                        {typeof article.category === 'object' ? article.category?.catName : article.category}
                      </span>
                      <span className="badge bg-info bg-opacity-10 text-info border border-info border-opacity-25 w-fit" style={{ fontSize: '10px' }}>
                        {article.language}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="d-flex flex-column gap-2">
                      {/* Status toggle commented out as per request */}
                      <div className="form-check form-switch m-0 p-3 d-flex align-items-center gap-2" style={{ minWidth: '100px' }}>
                        <input
                          className="form-check-input m-0"
                          type="checkbox"
                          role="switch"
                          checked={article.status === 'active'}
                          onChange={() => handleToggleStatus(article._id, article.status)}
                          style={{ cursor: 'pointer' }}
                        />
                        <span className={`small text-capitalize ${article.status === 'active' ? 'text-success' : 'text-warning'}`}>{article.status || 'draft'}</span>
                      </div>
                      <div className="d-flex flex-wrap gap-1">
                        {Array.isArray(article.tags) ? (
                          article.tags.map((tag, i) => (
                            tag && <span key={i} className="text-info" style={{ fontSize: '11px' }}>{tag.startsWith('#') ? tag : `#${tag}`}</span>
                          ))
                        ) : (
                          typeof article.tags === 'string' && article.tags.split(' ').map((tag, i) => (
                            tag && <span key={i} className="text-info" style={{ fontSize: '11px' }}>{tag.startsWith('#') ? tag : `#${tag}`}</span>
                          ))
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="d-flex gap-3 text-muted small">
                      <span title="Likes" className="d-flex align-items-center gap-1"><ThumbsUp size={14} />{article.likesCount || 0}</span>
                      <span title="Comments" className="d-flex align-items-center gap-1"><MessageSquare size={14} />{article.commentsCount || 0}</span>
                      <span title="Saves" className="d-flex align-items-center gap-1"><Bookmark size={14} />{article.savesCount || 0}</span>
                    </div>
                    <div className="mt-1">
                      {article.isTrending && <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25 me-1" style={{ fontSize: '10px' }}>Trending</span>}
                      {article.isTopStory && <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25" style={{ fontSize: '10px' }}>Top Story</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-end">
                    <button onClick={() => setViewArticle(article)} className="btn btn-sm btn-link text-success p-1"><Eye size={16} /></button>
                    <button onClick={() => handleEdit(article._id)} className="btn btn-sm btn-link text-info p-1"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(article._id)} className="btn btn-sm btn-link text-danger p-1"><Trash2 size={16} /></button>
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
                <h4 className="fw-bold mb-3">{viewArticle.newsName}</h4>
                <div className="d-flex gap-3 mb-4 text-muted small">
                  <span><strong>Author:</strong> {viewArticle.createdBy?.fullName || viewArticle.createdBy?.name}</span>
                  <span><strong>Category:</strong> {typeof viewArticle.category === 'object' ? viewArticle.category?.catName : viewArticle.category}</span>
                  <span><strong>Language:</strong> {viewArticle.language || 'English'}</span>
                  <span><strong>Date:</strong> {new Date(viewArticle.createdAt).toLocaleDateString()}</span>
                  <span><strong>Location:</strong> {viewArticle.location || 'N/A'}</span>
                </div>

                <div className="d-flex flex-wrap gap-2 mb-4">
                  {Array.isArray(viewArticle.tags) ? (
                    viewArticle.tags.map((tag, i) => (
                      <span key={i} className="badge bg-dark border border-secondary text-info">{tag.startsWith('#') ? tag : `#${tag}`}</span>
                    ))
                  ) : (
                    typeof viewArticle.tags === 'string' && viewArticle.tags.split(' ').map((tag, i) => (
                      tag && <span key={i} className="badge bg-dark border border-secondary text-info" style={{ fontSize: '11px' }}>{tag.startsWith('#') ? tag : `#${tag}`}</span>
                    ))
                  )}
                </div>

                <div className="row mb-4">
                  <div className="col-md-6">
                    <div className="border border-secondary rounded-3 overflow-hidden h-100 d-flex align-items-center justify-content-center bg-dark" style={{ minHeight: '200px' }}>
                      {viewArticle.images?.[0]?.url ? (
                        <img src={`https://app.mirrornow.cloud/${viewArticle.images[0].url}`} alt={viewArticle.newsName} className="img-fluid w-100" style={{ objectFit: 'cover' }} />
                      ) : (
                        <span className="text-muted">No Image Available</span>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="border border-secondary rounded-3 overflow-hidden h-100 d-flex align-items-center justify-content-center bg-dark" style={{ minHeight: '200px' }}>
                      {viewArticle.videos?.[0]?.url ? (
                        <video src={`https://app.mirrornow.cloud/${viewArticle.videos[0].url}`} controls className="img-fluid w-100" style={{ objectFit: 'cover', maxHeight: '100%' }} />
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
                      <div className="fw-bold fs-5 text-success">{viewArticle.likesCount || '0'}</div>
                    </div>
                  </div>
                  <div className="col-3">
                    <div className="bg-dark bg-opacity-50 border border-secondary rounded-3 p-3 text-center">
                      <div className="text-muted small mb-1">Dislikes</div>
                      <div className="fw-bold fs-5 text-danger">{viewArticle.dislikesCount || '0'}</div>
                    </div>
                  </div>
                  <div className="col-3">
                    <div className="bg-dark bg-opacity-50 border border-secondary rounded-3 p-3 text-center">
                      <div className="text-muted small mb-1">Comments</div>
                      <div className="fw-bold fs-5 text-warning">{viewArticle.commentsCount || '0'}</div>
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
