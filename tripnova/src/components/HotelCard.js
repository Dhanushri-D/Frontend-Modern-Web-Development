import React from 'react';

export default function HotelCard({ hotel }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < hotel.rating);

  return (
    <div className="card h-100 shadow-sm">
      <div className="position-relative">
        <img src={hotel.image} className="card-img-top" alt={hotel.name} />
        <span className="badge badge-orange text-white position-absolute top-0 end-0 m-2">{hotel.category}</span>
      </div>
      <div className="card-body">
        <h5 className="fw-bold mb-1">{hotel.name}</h5>
        <p className="text-muted small mb-2"><i className="bi bi-geo-alt me-1"></i>{hotel.location}</p>
        <div className="mb-2">
          {stars.map((filled, i) => (
            <i key={i} className={`bi bi-star${filled ? '-fill' : ''} stars small`}></i>
          ))}
        </div>
        <div className="d-flex flex-wrap gap-1 mb-3">
          {hotel.amenities.slice(0, 4).map(a => (
            <span key={a} className="badge bg-light text-dark border small">
              <i className="bi bi-check-circle me-1" style={{ color: '#307082' }}></i>{a}
            </span>
          ))}
          {hotel.amenities.length > 4 && (
            <span className="badge bg-light text-dark border small">+{hotel.amenities.length - 4} more</span>
          )}
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <span className="fw-bold fs-5" style={{ color: '#EA9940' }}>${hotel.price}</span>
            <span className="text-muted small"> /night</span>
          </div>
          <button className="btn btn-teal btn-sm rounded-pill px-3">Book Now</button>
        </div>
      </div>
    </div>
  );
}
