import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { getCategories, createCategory, updateCategory } from '../features/category/categorySlicer';
import { getArticles } from '../features/article/articleSlicer';

const Categories = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.category);
  const { articles } = useSelector((state) => state.article);
  const [showModal, setShowModal] = useState(false);
  const [editingCat, setEditingCat] = useState(null);

  // Form State
  const [catName, setCatName] = useState('');
  const [discription, setDiscription] = useState('');
  const [catStatus, setCatStatus] = useState('Active');

  useEffect(() => {
    dispatch(getCategories());
    dispatch(getArticles());
  }, [dispatch]);

  const handleOpenModal = (cat = null) => {
    if (cat) {
      setEditingCat(cat);
      setCatName(cat.catName);
      setDiscription(cat.discription || '');
      setCatStatus(cat.status === false ? 'Inactive' : 'Active');
    } else {
      setEditingCat(null);
      setCatName('');
      setDiscription('');
      setCatStatus('Active');
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingCat(null);
    setCatName('');
  };

  const handleSave = async () => {
    if (!catName.trim()) return;

    if (editingCat) {
      await dispatch(updateCategory({ id: editingCat._id, data: { catName, discription } }));
    } else {
      await dispatch(createCategory({ catName, discription }));
    }

    dispatch(getCategories());
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      // Assume there is a deleteCategory thunk if needed, but for now just log or skip if not implemented
      console.log("Delete category", id);
      // await dispatch(deleteCategory(id));
      // dispatch(getCategories());
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Categories</h2>
          <p className="text-muted mb-0">Manage news sections and categories.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn btn-primary-custom d-flex align-items-center gap-2">
          <Plus size={18} /> Add Category
        </button>
      </div>

      <div className="row">
        {categories.map((cat) => {
          const articleCount = articles.filter(a => (a.category?._id || a.category) === cat._id).length;
          return (
            <div className="col-12 col-md-6 col-xl-4 mb-4" key={cat._id}>
              <div className="premium-card p-4 h-100 d-flex flex-column justify-content-between">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h4 className="fw-bold mb-0">{cat.catName}</h4>
                  <div className="d-flex gap-2">
                    <button onClick={() => handleOpenModal(cat)} className="btn btn-sm btn-link text-info p-0">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(cat._id)} className="btn btn-sm btn-link text-danger p-0">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center mt-4">
                  <div>
                    <div className="text-muted small text-uppercase">Total Articles</div>
                    <div className="fw-bold fs-5">{articleCount}</div>
                  </div>
                  {/* {cat.status === 'Active' ? (
                  <span className="badge bg-success bg-opacity-25 text-success rounded-pill px-3 py-2">Active</span>
                ) : (
                  <span className="badge bg-secondary bg-opacity-25 text-light rounded-pill px-3 py-2">Inactive</span>
                )} */}
                </div>
              </div>
            </div>
          );
        })}
        {categories.length === 0 && (
          <div className="col-12 text-center py-5 text-muted">
            <p>No categories found. Create one to get started!</p>
          </div>
        )}
      </div>

      {/* React Bootstrap Modal for Add/Edit Category */}
      <Modal show={showModal} onHide={handleCloseModal} centered contentClassName="bg-dark text-light border border-secondary shadow-lg">
        <Modal.Header closeButton closeVariant="white" className="border-secondary">
          <Modal.Title className="fw-bold">{editingCat ? 'Edit Category' : 'Add New Category'}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          <Form.Group className="mb-3">
            <Form.Label className="text-muted small fw-bold text-uppercase">Category Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. Health, Politics..."
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              className="bg-transparent text-light border-secondary"
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="text-muted small fw-bold text-uppercase">Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="About this category..."
              value={discription}
              onChange={(e) => setDiscription(e.target.value)}
              className="bg-transparent text-light border-secondary"
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="text-muted small fw-bold text-uppercase">Status</Form.Label>
            <Form.Select
              value={catStatus}
              onChange={(e) => setCatStatus(e.target.value)}
              className="bg-transparent text-light border-secondary"
            >
              <option value="Active" className="bg-dark">Active</option>
              <option value="Inactive" className="bg-dark">Inactive</option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer className="border-secondary">
          <Button variant="outline-light" onClick={handleCloseModal} className="border-secondary">
            Cancel
          </Button>
          <Button variant="danger" onClick={handleSave}>
            {editingCat ? 'Save Changes' : 'Create Category'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Categories;
