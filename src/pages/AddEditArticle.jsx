import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, X, Image as ImageIcon, Video as VideoIcon } from 'lucide-react';

const AddEditArticle = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    author: 'Admin User',
    isTrending: false,
    isTopStory: false,
    image: null,
    video: null,
    selectFor: 'Mobile',
    isActive: true,
  });

  useEffect(() => {
    if (isEditMode) {
      const existingArticles = JSON.parse(localStorage.getItem('news_articles')) || [];
      const articleToEdit = existingArticles.find(a => a.id === Number(id) || a.id === String(id));
      if (articleToEdit) {
        setFormData({
          title: articleToEdit.title || '',
          content: articleToEdit.content || '',
          category: articleToEdit.category || '',
          author: articleToEdit.author || 'Admin User',
          isTrending: articleToEdit.isTrending || false,
          isTopStory: articleToEdit.isTopStory || false,
          image: articleToEdit.image || null,
          video: articleToEdit.video || null,
          selectFor: articleToEdit.selectFor || 'Mobile',
          isActive: articleToEdit.isActive !== false,
        });
      }
    }
  }, [id, isEditMode]);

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
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const videoInputRef = useRef(null);

  const handleVideoClick = () => {
    videoInputRef.current.click();
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, video: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePublish = () => {
    if (!formData.title || !formData.category) {
      alert("Please fill in the title and category!");
      return;
    }

    const existingArticles = JSON.parse(localStorage.getItem('news_articles')) || [];

    if (isEditMode) {
      const updatedArticles = existingArticles.map(a => {
        if (a.id === Number(id) || a.id === String(id)) {
          return {
            ...a,
            ...formData,
            status: formData.isActive ? 'Published' : 'Draft'
          };
        }
        return a;
      });
      localStorage.setItem('news_articles', JSON.stringify(updatedArticles));
    } else {
      const newArticle = {
        id: Date.now(),
        ...formData,
        date: new Date().toISOString().split('T')[0],
        views: '0',
        likes: '0',
        dislikes: '0',
        comments: '0',
        status: formData.isActive ? 'Published' : 'Draft',
      };
      const updatedArticles = [newArticle, ...existingArticles];
      localStorage.setItem('news_articles', JSON.stringify(updatedArticles));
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
                name="title"
                value={formData.title}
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
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-select form-control-premium"
              >
                <option value="">Select Category...</option>
                <option value="World">World</option>
                <option value="Business">Business</option>
                <option value="Tech">Tech</option>
                <option value="Science">Science</option>
                <option value="Sports">Sports</option>
                <option value="Entertainment">Entertainment</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label text-muted small">Select For</label>
              <select 
                name="selectFor"
                value={formData.selectFor}
                onChange={handleChange}
                className="form-select form-control-premium"
              >
                <option value="Mobile">Mobile</option>
                <option value="Desktop">Desktop</option>
                <option value="Both">Both</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label text-muted small">Author</label>
              <input 
                type="text" 
                name="author"
                value={formData.author}
                onChange={handleChange}
                className="form-control form-control-premium" 
              />
            </div>

            <div className="form-check form-switch mb-2">
              <input 
                name="isTrending"
                checked={formData.isTrending}
                onChange={handleChange}
                className="form-check-input" 
                type="checkbox" 
                role="switch" 
                id="trendingSwitch" 
              />
              <label className="form-check-label ms-2" htmlFor="trendingSwitch">Mark as Trending Now</label>
            </div>
            
            <div className="form-check form-switch mb-2">
              <input 
                name="isTopStory"
                checked={formData.isTopStory}
                onChange={handleChange}
                className="form-check-input" 
                type="checkbox" 
                role="switch" 
                id="topStorySwitch" 
              />
              <label className="form-check-label ms-2" htmlFor="topStorySwitch">Feature as Top Story</label>
            </div>

            <div className="form-check form-switch">
              <input 
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className="form-check-input" 
                type="checkbox" 
                role="switch" 
                id="activeSwitch" 
              />
              <label className="form-check-label ms-2" htmlFor="activeSwitch">Active Status</label>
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
                  <p className="text-muted small mb-0">Click to upload or drag and drop<br/>SVG, PNG, JPG or GIF (max. 800x400px)</p>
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
                  <p className="text-muted small mb-0">Click to upload or drag and drop<br/>MP4, WebM (max. 50MB)</p>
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
