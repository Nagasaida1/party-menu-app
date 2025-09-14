import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

/**
 * DishCard
 * - Displays dish image, name, description
 * - Shows veg/non-veg pill
 * - Includes button to open ingredient modal
 * - Add/Remove toggle button for selection
 * - Link to full ingredient page for deep linking/accessibility
 */
export default function DishCard({ dish, isSelected, onToggle, onOpenIngredients }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article className={`dish-card ${isSelected ? 'selected' : ''}`} aria-label={dish.name}>
      <div className="dish-info">
        <div className="dish-title">
          <span>{dish.name}</span>
          <span
            className={`dish-type-pill ${dish.type === 'Veg' ? 'veg' : ''}`}
            aria-label={`Dish type: ${dish.type}`}
          >
            {dish.type === 'Non-Veg' ? '🔴' : '🟢'}
          </span>
        </div>

        {/* Description with Read More / Read Less */}
        <p className="dish-desc">
          {dish.description.length > 20 ? (
            <>
              {isExpanded ? dish.description : dish.description.slice(0, 20) + '...'}
             <span
  onClick={() => setIsExpanded(!isExpanded)}
  className="font-extrabold text-lg sm:text-xl md:text-2xl lg:text-3xl ml-5 hover:underline cursor-pointer select-none"
>
  {isExpanded ? 'Read less' : 'Read more'}
</span>
            </>
          ) : (
            dish.description
          )}
        </p>

        <button
          className="link-ingredient"
          type="button"
          onClick={onOpenIngredients}
          aria-label={`Open ingredients for ${dish.name}`}
        >
          🍽️ Ingredients
        </button>
      </div>

      <div className="dish-actions">
        <img
          className="dish-thumb"
          src={dish.image}
          alt={`${dish.name} thumbnail`}
          loading="lazy"
        />
        {isSelected ? (
          <button
            className="btn btn-danger add-remove"
            onClick={onToggle}
            aria-label={`Remove ${dish.name}`}
          >
            Remove
          </button>
        ) : (
          <button
            className="btn btn-success add-remove"
            onClick={onToggle}
            aria-label={`Add ${dish.name}`}
          >
            Add +
          </button>
        )}
      </div>
    </article>
  );
}

DishCard.propTypes = {
  dish: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    mealType: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    ingredients: PropTypes.arrayOf(
      PropTypes.shape({ name: PropTypes.string, quantity: PropTypes.string })
    ).isRequired,
    category: PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      image: PropTypes.string,
    }).isRequired,
  }).isRequired,
  isSelected: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onOpenIngredients: PropTypes.func.isRequired,
};
