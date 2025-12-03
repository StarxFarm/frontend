// frontend/src/pages/ProductDetailPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { API_BASE } from '../api/config';

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(true);



  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await fetch(`${API_BASE}/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error('Error loading product', err);
      } finally {
        setLoadingProduct(false);
      }
    }
    loadProduct();
  }, [id]);


  if (loadingProduct) {
    return (
      <section className="info-section">
        <div className="info-inner">
          <p>Memuat detail produk...</p>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="info-section">
        <div className="info-inner">
          <p>Produk tidak ditemukan.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="info-section">
      <div className="info-inner product-detail-hero" style={{ display: 'block' }}>
        <div style={{ background: '#fff', borderRadius: 12, padding: 18, boxShadow: '0 8px 30px rgba(2,6,23,0.06)' }}>
          <div style={{ display: 'flex', gap: 18 }}>
            <div style={{ width: 420, height: 340, borderRadius: 12, overflow: 'hidden', background: '#f8fafc' }}>
              <img src={product.image || '/'} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1 }}>
              <p className="info-kicker">DETAIL PRODUK</p>
              <h1 className="info-title" style={{ marginTop: 6 }}>{product.name}</h1>
              <p style={{ color: '#4b5563', marginTop: 8 }}>{product.description}</p>

              <div style={{ marginTop: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
                <span style={{ fontSize: 22, fontWeight: 700, color: '#111827' }}>Rp {Number(product.price).toLocaleString('id-ID')}</span>
                <span style={{ color: '#6b7280' }}>Stok: {product.stock ?? 'N/A'}</span>
              </div>

              <div style={{ marginTop: 18 }}>
                <h4 style={{ margin: '0 0 6px 0' }}>Spesifikasi singkat</h4>
                {product.specs ? (
                  <pre style={{ background: '#f3f4f6', padding: 12, borderRadius: 8, fontSize: 13, color: '#374151', overflowX: 'auto' }}>{product.specs}</pre>
                ) : (
                  <p style={{ color: '#6b7280' }}>Spesifikasi belum tersedia.</p>
                )}
              </div>

              <div style={{ marginTop: 18 }}>
                <Link to="/catalog" className="back-link">← Kembali ke katalog</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Order panel removed as requested */}
      </div>
    </section>
  );
}

export default ProductDetailPage;
