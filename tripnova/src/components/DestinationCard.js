import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function DestinationCard({ dest }) {
  const { toggleWishlist, isWishlisted } = useApp();
  const wishlisted = isWishlisted(dest.id);

  return (
    <div className="card h-100 shadow-sm position-relative">
      <button
        className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
        onClick={() => toggleWishlist({ id: dest.id, name: dest.name, type: 'destination' })}
      >
        <i className={`bi bi-heart${wishlisted ? '-fill' : ''}`}></i>
      </button>
      <img src={dest.image} className="card-img-top" alt={dest.name} />
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-1">
          <h5 className="card-title mb-0 fw-bold">{dest.name}</h5>
          <span className="badge badge-teal text-white">{dest.category}</span>
        </div>
        <p className="text-muted small mb-2"><i className="bi bi-geo-alt me-1"></i>{dest.country}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="stars small"><i className="bi bi-star-fill"></i> {dest.rating}</span>
          <span className="fw-bold" style={{ color: '#307082' }}>From ${dest.price}</span>
        </div>
      </div>
      <div className="card-footer bg-transparent border-0 pb-3">
        <Link to={`/destinations/${dest.id}`} className="btn btn-teal btn-sm w-100 rounded-pill">
          Explore <i className="bi bi-arrow-right ms-1"></i>
        </Link>
      </div>
    </div>
  );
}
