import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

/**
 * IngredientModal
 * - Matches visual style in your reference (large pill image, orange ingredient text)
 * - Dish image is square, large, centered; ingredient label is orange
 * - Includes Remove button when showRemove is true
 */
export default function IngredientModal({
  isOpen,
  onClose,
  dish,
  showRemove = false,
  onRemove,
}) {
  const navigate = useNavigate();
  
  if (!isOpen || !dish) return null;

  const onOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleIngredientClick = () => {
    onClose(); // Close the modal first
    navigate(`/ingredient/${dish.id}`); // Navigate to the ingredient page
  };

  const ingredients = dish.ingredients || [];

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Ingredient details"
      onClick={onOverlayClick}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div
  style={{
    width: '400px',
    height: '100px',
    borderRadius: '15px',
    overflow: 'hidden',
    border: '3px solid #f5e8d9', // Soft amber border
    background: '#fffaf2', // Ambient light peach background
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.1)', // Slightly enhanced shadow
    margin: '0 auto', // Centered on the page
  }}
>
  <img
    src={dish.image}
    alt={`${dish.name} image`}
    style={{
      width: '190px',
      height: '150px',
      objectFit: 'cover',
      borderRadius: '20px', // Slightly larger radius to match container
    }}
  />
</div>
          

        </div>
        <div className="modal-body">
          <div
  className="modal-hero"
  style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '18px',
  }}
>
  <h3
    style={{
      margin: 0,
      color: 'var(--accent)',
      fontSize: '1.2rem',
      fontWeight: '700',
      letterSpacing: '.01em',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      flexWrap: 'wrap', // wraps on small screens
      flex: 1 // take available space
    }}
  >
    {dish.name}
    <span
      className={`dish-type-pill ${dish.type === 'Veg' ? 'veg' : ''}`}
      aria-label={`Dish type: ${dish.type}`}
    >
      {dish.type === 'Non-Veg' ? '🔴' : '🟢'}
    </span>
  </h3>

  <button
    className="btn btn-danger add-remove"
    onClick={onClose}
    aria-label="Close ingredient modal"
    style={{
      flexShrink: 0 // prevents shrinking on smaller screens
    }}
  >
    Remove
  </button>
</div>

            <div>
              <strong style={{ color: 'var(--primary)' }}>{dish.category?.name}</strong>
              <p className="muted" style={{ margin: '11px 0 0', fontSize: '1.03rem' }}>
                {dish.description}
              </p>
            </div>
          
          <div>
            <h4
              onClick={handleIngredientClick}
              style={{
                margin: '20px 0 9px',
                color: 'var(--warning)',
                fontWeight: 700,
                fontSize: '1.08rem',
                letterSpacing: '.01em',
                cursor: 'pointer',
                userSelect: 'none',
                transition: 'all 0.2s ease',
                ':hover': {
                  opacity: 0.8,
                  transform: 'translateX(2px)'
                }
              }}
              onMouseEnter={(e) => {
                e.target.style.opacity = '0.8';
                e.target.style.transform = 'translateX(2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.opacity = '1';
                e.target.style.transform = 'translateX(0px)';
              }}
              title="Click to view full ingredient list"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleIngredientClick();
                }
              }}
            >
              🍴 Ingredient →
            </h4>
            {ingredients.length > 0 ? (
              <ul className="ingredient-list" style={{padding:0,margin:0}}>
                {ingredients.map((ing, i) => (
                  <li
                    key={i}
                    className="ingredient-item"
                    style={{
                      display:'flex',
                      justifyContent:'space-between',
                      padding:'10px 0',
                      borderBottom:'1.2px dashed var(--border)'
                    }}
                  >
                    <span
                      className="ingredient-name"
                      style={{
                        fontWeight: 600,
                        color: 'var(--warning)', // orange
                      }}
                    >
                      {ing.name}
                    </span>
                    <span className="ingredient-qty" style={{color: 'var(--muted)',fontWeight:500}}>
                      {ing.quantity}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted" style={{ marginTop: '10px' }}>
                No ingredients available.
              </p>
            )}
          </div>
          {showRemove && (
            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginTop: '22px'
            }}>
              <button
                className="btn btn-danger"
                onClick={() => onRemove && onRemove(dish)}
                aria-label={`Remove ${dish.name}`}
                style={{
                  padding: '11px 26px',
                  fontWeight: '700',
                  fontSize: '1rem',
                  borderRadius: '9px',
                  marginTop: '7px'
                }}
              >
                Remove
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

IngredientModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  dish: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    image: PropTypes.string,
    description: PropTypes.string,
    category: PropTypes.object,
    ingredients: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        quantity: PropTypes.string,
      })
    ),
  }),
  showRemove: PropTypes.bool,
  onRemove: PropTypes.func,
};
