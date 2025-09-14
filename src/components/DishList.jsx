import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import DishCard from './DishCard.jsx';

/**
 * DishList component
 * - Groups dishes by their category.name to match the expected UX
 * - Displays grouped dishes with category headers
 * - Calls provided handlers for selection and ingredient modal actions
 */
export default function DishList({ dishes, selectedIds, onToggleSelection, onOpenIngredients }) {
  // Group dishes by category name using a Map
  const grouped = useMemo(() => {
    const map = new Map();
    for (const dish of dishes) {
      const key = dish.category?.name || 'General';
      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key).push(dish);
    }
    return map;
  }, [dishes]);

  return (
    <section className="dish-section">
      {/* Render each category group */}
      {[...grouped.entries()].map(([categoryName, items]) => (
        <div className="category-group" key={categoryName}>
          <div className="category-header">
            <h2 className="category-title">{categoryName}</h2>
          </div>
          <div className="dish-grid">
            {items.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                isSelected={selectedIds.has(dish.id)}
                onToggle={() => onToggleSelection(dish)}
                onOpenIngredients={() => onOpenIngredients(dish.id)}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Message displayed when no dishes match filters */}
      {dishes.length === 0 && (
        <p className="muted" role="status" aria-live="polite">
          No dishes match your filters.
        </p>
      )}
    </section>
  );
}

DishList.propTypes = {
  dishes: PropTypes.arrayOf(PropTypes.object).isRequired,
  selectedIds: PropTypes.instanceOf(Set).isRequired,
  onToggleSelection: PropTypes.func.isRequired,
  onOpenIngredients: PropTypes.func.isRequired,
};
