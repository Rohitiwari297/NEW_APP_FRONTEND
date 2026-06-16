import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, X, Image as ImageIcon, Video as VideoIcon } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { getCategories } from '../features/category/categorySlicer';
import { createArticle, updateArticle, getArticles } from '../features/article/articleSlicer';

const AddEditArticle = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const { categories } = useSelector((state) => state.category);
  const { articles } = useSelector((state) => state.article);

  const [formData, setFormData] = useState({
    newsName: '',
    content: '',
    catId: '',
    language: 'ENGLISH',
    tags: '',
    image: null,
    images: null,
    video: null,
    videos: null,
  });

  useEffect(() => {
    dispatch(getCategories());
    if (isEditMode) {
      const articleToEdit = articles.find(a => a._id === id);
      if (articleToEdit) {
        setFormData({
          newsName: articleToEdit.newsName || '',
          content: articleToEdit.content || '',
          catId: articleToEdit.category?._id || articleToEdit.category || '',
          language: articleToEdit.language || 'ENGLISH',
          tags: Array.isArray(articleToEdit.tags) ? articleToEdit.tags.map(t => t.startsWith('#') ? t : `#${t}`).join(' ') : (articleToEdit.tags || ''),
          image: articleToEdit.images?.[0]?.url || null,
          video: articleToEdit.videos?.[0]?.url || null,
        });
      }
    }
  }, [id, isEditMode, articles, dispatch]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, images: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoClick = () => {
    videoInputRef.current.click();
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, videos: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, video: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePublish = async () => {
    if (!formData.newsName || !formData.catId) {
      alert("Please fill in the title and category!");
      return;
    }

    const data = new FormData();
    data.append('newsName', formData.newsName);
    data.append('content', formData.content);
    data.append('catId', formData.catId);
    data.append('language', formData.language.toUpperCase());
    data.append('tags', formData.tags);

    if (formData.images) {
      data.append('images', formData.images);
    }
    if (formData.videos) {
      data.append('videos', formData.videos);
    }

    if (isEditMode) {
      await dispatch(updateArticle({ id, data }));
    } else {
      await dispatch(createArticle(data));
    }

    navigate('/articles');
  };

  const handleCancel = () => {
    navigate('/articles');
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">{isEditMode ? 'Edit Article' : 'Add New Article'}</h2>
          <p className="text-muted mb-0">{isEditMode ? 'Modify existing news post.' : 'Create a new news post.'}</p>
        </div>
        <div className="d-flex gap-2">
          <button onClick={handleCancel} className="btn btn-outline-light border-secondary d-flex align-items-center gap-2">
            <X size={18} /> Cancel
          </button>
          <button onClick={handlePublish} className="btn btn-primary-custom d-flex align-items-center gap-2">
            <Save size={18} /> {isEditMode ? 'Update Article' : 'Publish Article'}
          </button>
        </div>
      </div>

      <div className="row">
        <div className="col-12 col-xl-8 mb-4">
          <div className="premium-card p-4 h-100">
            <div className="mb-4">
              <label className="form-label text-muted fw-bold small text-uppercase">Article Title</label>
              <input
                type="text"
                name="newsName"
                value={formData.newsName}
                onChange={handleChange}
                className="form-control form-control-premium form-control-lg"
                placeholder="Enter an engaging title..."
              />
            </div>

            <div className="mb-4">
              <label className="form-label text-muted fw-bold small text-uppercase">Content</label>
              <div className="border border-secondary rounded-3 overflow-hidden" style={{ minHeight: '300px' }}>
                <div className="bg-dark p-2 border-bottom border-secondary d-flex gap-2">
                  <button className="btn btn-sm btn-outline-secondary text-light"><b>B</b></button>
                  <button className="btn btn-sm btn-outline-secondary text-light"><i>I</i></button>
                  <button className="btn btn-sm btn-outline-secondary text-light"><u>U</u></button>
                  <button className="btn btn-sm btn-outline-secondary text-light">H1</button>
                  <button className="btn btn-sm btn-outline-secondary text-light">H2</button>
                </div>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  className="form-control form-control-premium border-0 rounded-0"
                  rows={12}
                  placeholder="Write your article content here..."
                  style={{ resize: 'none' }}
                ></textarea>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-4 mb-4">
          <div className="premium-card p-4 mb-4">
            <h6 className="fw-bold mb-3 border-bottom border-secondary pb-2">Article Settings</h6>

            <div className="mb-3">
              <label className="form-label text-muted small">Category</label>
              <select
                name="catId"
                value={formData.catId || formData.category}
                onChange={handleChange}
                className="form-select form-control-premium"
              >
                <option value="">Select Category...</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id}>{cat.catName}</option>
                ))}
              </select>
            </div>



            <div className="mb-3">
              <label className="form-label text-muted small">Language</label>
              <input
                type="text"
                name="language"
                value={formData.language}
                onChange={handleChange}
                placeholder="e.g. Hindi, English, Punjabi..."
                className="form-control form-control-premium"
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-muted small">Tags (e.g. #viral #trending)</label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className="form-control form-control-premium"
                placeholder="#news #update"
              />
            </div>


          </div>

          <div className="premium-card p-4">
            <h6 className="fw-bold mb-3 border-bottom border-secondary pb-2">Featured Image</h6>

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={handleImageChange}
            />

            <div
              className="border border-secondary border-dashed rounded-3 p-4 text-center cursor-pointer overflow-hidden position-relative"
              style={{ borderStyle: 'dashed', minHeight: '150px' }}
              onClick={handleImageClick}
            >
              {formData.image ? (
                <img src={formData.image} alt="Preview" className="img-fluid w-100 h-100 position-absolute top-0 start-0" style={{ objectFit: 'cover' }} />
              ) : (
                <>
                  <ImageIcon size={48} className="text-muted mb-2 opacity-50" />
                  <p className="text-muted small mb-0">Click to upload or drag and drop<br />SVG, PNG, JPG or GIF (max. 800x400px)</p>
                </>
              )}
            </div>
          </div>

          <div className="premium-card p-4 mt-4">
            <h6 className="fw-bold mb-3 border-bottom border-secondary pb-2">Featured Video</h6>

            <input
              type="file"
              accept="video/*"
              ref={videoInputRef}
              style={{ display: 'none' }}
              onChange={handleVideoChange}
            />

            <div
              className="border border-secondary border-dashed rounded-3 p-4 text-center cursor-pointer overflow-hidden position-relative"
              style={{ borderStyle: 'dashed', minHeight: '150px' }}
              onClick={handleVideoClick}
            >
              {formData.video ? (
                <video src={formData.video} controls className="img-fluid w-100 h-100 position-absolute top-0 start-0" style={{ objectFit: 'cover' }} />
              ) : (
                <>
                  <VideoIcon size={48} className="text-muted mb-2 opacity-50" />
                  <p className="text-muted small mb-0">Click to upload or drag and drop<br />MP4, WebM (max. 50MB)</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEditArticle;
