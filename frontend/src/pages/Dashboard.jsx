import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import SearchBar from '../components/SearchBar';
import ItemCard from '../components/ItemCard';
import SkeletonCard from '../components/SkeletonCard';
import AddItemPanel from '../components/AddItemPanel';
import Toast from '../components/Toast';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    itemName: '', description: '', type: 'Lost', location: '', contactInfo: ''
  });

  const navigate = useNavigate();
  const currentUserId = localStorage.getItem('userId');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      fetchItems();
    }
  }, [navigate]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await api.get('/items');
      setItems(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setLoading(true);
    try {
      if (!query.trim()) {
        await fetchItems();
      } else {
        const res = await api.get(`/items/search?name=${query}`);
        setItems(res.data);
      }
    } catch (err) {
      showToast('Search failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const openPanel = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        itemName: item.itemName,
        description: item.description,
        type: item.type,
        location: item.location,
        contactInfo: item.contactInfo
      });
    } else {
      setEditingItem(null);
      setFormData({
        itemName: '', description: '', type: 'Lost', location: '', contactInfo: ''
      });
    }
    setIsPanelOpen(true);
  };

  const closePanel = () => {
    setIsPanelOpen(false);
    setEditingItem(null);
  };

  const onFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await api.put(`/items/${editingItem._id}`, formData);
        showToast('Item updated successfully', 'success');
      } else {
        await api.post('/items', formData);
        showToast('Item reported successfully', 'success');
      }
      closePanel();
      fetchItems();
    } catch (err) {
      showToast(err.response?.data?.message || 'Operation failed', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await api.delete(`/items/${id}`);
        showToast('Item deleted', 'success');
        fetchItems();
      } catch (err) {
        showToast(err.response?.data?.message || 'Delete failed', 'error');
      }
    }
  };

  const filteredItems = items.filter(item => {
    if (activeTab === 'found') return item.type === 'Found';
    if (activeTab === 'lost') return item.type === 'Lost';
    return true;
  });

  const totalLost = items.filter(i => i.type === 'Lost').length;
  const totalFound = items.filter(i => i.type === 'Found').length;

  return (
    <div className="app-container">
      <Navbar />
      <div className="dashboard-layout">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="main-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '32px' }}>Dashboard</h2>
            <button className="btn-primary" style={{ width: 'auto', padding: '0 24px' }} onClick={() => openPanel()}>
              Report Item
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '48px' }}>
            <StatCard label="TOTAL ITEMS" value={items.length} />
            <StatCard label="LOST ITEMS" value={totalLost} />
            <StatCard label="FOUND ITEMS" value={totalFound} />
            <StatCard label="RESOLVED" value={0} />
          </div>

          <div style={{ marginBottom: '32px' }}>
            <SearchBar onSearch={handleSearch} />
          </div>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : filteredItems.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {filteredItems.map(item => (
                <ItemCard 
                  key={item._id} 
                  item={item} 
                  currentUserId={currentUserId} 
                  onEdit={openPanel} 
                  onDelete={handleDelete} 
                />
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 0' }}>
              <div style={{ width: '120px', height: '120px', marginBottom: '24px', opacity: 0.2, color: 'var(--text-primary)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Nothing reported yet</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Be the first to report a lost or found item</p>
              <button className="btn-primary" style={{ width: 'auto', padding: '0 24px', marginTop: '24px' }} onClick={() => openPanel()}>
                Report Item
              </button>
            </div>
          )}
        </main>
      </div>

      <AddItemPanel 
        isOpen={isPanelOpen} 
        onClose={closePanel} 
        formData={formData} 
        setFormData={setFormData} 
        onSubmit={onFormSubmit}
        editingItem={editingItem}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
