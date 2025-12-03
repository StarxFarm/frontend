import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { API_BASE } from '../api/config';

function PromoDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [promo, setPromo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(`${API_BASE}/api/promos/${id}`);
                const data = await res.json();
                setPromo(data);
            } catch (err) {
                console.error('Error loading promo', err);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [id]);

    if (loading) return (
        <section className="info-section">
            <div className="info-inner">
                <p>Memuat detail promo...</p>
            </div>
        </section>
    );

    if (!promo) return (
        <section className="info-section">
            <div className="info-inner">
                <p>Promo tidak ditemukan.</p>
            </div>
        </section>
    );

    return (
        <section className="info-section promo-detail">
            <div className="info-inner promo-detail-inner">
                <div className="promo-detail-grid">
                    <div className="promo-media" style={{ borderRadius: 12, overflow: 'hidden', background: '#fff' }}>
                        <img src={promo.image} alt={promo.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>

                    <div className="promo-body">
                        <p className="info-kicker">PROMO</p>
                        <h1 className="info-title" style={{ marginTop: 6 }}>{promo.title}</h1>
                        <p className="info-lead" style={{ color: '#374151' }}>{promo.description}</p>

                        <div style={{ marginTop: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
                            <div style={{ background: '#fef3f2', color: '#c2410c', padding: '8px 12px', borderRadius: 10, fontWeight: 700 }}>
                                {promo.price}
                            </div>
                            <div style={{ color: '#6b7280' }}>{promo.category}</div>
                        </div>

                        <div style={{ marginTop: 22, display: 'flex', gap: 12 }}>
                            <button onClick={() => navigate('/catalog')} className="btn-primary">Lihat Katalog</button>
                            <Link to="/catalog" className="btn-outline">Cari di Katalog</Link>
                        </div>

                        <div style={{ marginTop: 22 }}>
                            <h3 style={{ margin: '0 0 8px 0' }}>Detail & Syarat</h3>
                            <p style={{ color: '#6b7280' }}>Pastikan membaca syarat dan ketentuan promo. Data diambil dari entri promo admin.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default PromoDetailPage;
