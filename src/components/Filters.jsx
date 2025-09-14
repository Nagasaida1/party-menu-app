import React from 'react';
import PropTypes from 'prop-types';
import { MEAL_TABS, MEAL_LABELS, TYPE_FILTERS } from '../data/mockDishes';

export default function Filters({
  activeMeal,
  setActiveMeal,
  searchQuery,
  setSearchQuery,
  typeFilters,
  setTypeFilters,
  counts,
}) {
  // Modern color scheme
  const primaryColor = '#f59e0b'; // Orange
  const primaryLight = '#fef3c7'; // Light orange
  const primaryDark = '#d97706'; // Dark orange
  const accentBlue = '#3b82f6'; // Blue
  const accentBlueLight = '#dbeafe'; // Light blue
  const textDark = '#1f2937'; // Dark gray
  const textLight = '#6b7280'; // Light gray
  const borderColor = '#e5e7eb'; // Light border

  // Get the count of selected dishes for the current meal type
  const selectedDishCount = counts[activeMeal] || 0;
  
  // Calculate selected filter types for display
  const selectedTypes = Object.entries(typeFilters)
    .filter(([_, isSelected]) => isSelected)
    .map(([type]) => type);
  
  const selectedTypeNames = selectedTypes.map(type => type).join(' & ');

  return (
    <section className="filters" aria-label="Filters and search">
      {/* Search Section */}
      <div className="search-section">
        <div className="search-container">
          <div className="search-icon">
            <svg viewBox="0 0 20 20" width="20" height="20" fill={textLight}>
              <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="2" fill="none"/>
              <line x1="14" y1="14" x2="19" y2="19" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <input
            type="search"
            aria-label="Search by dish name"
            placeholder="Search dishes for your party..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Meal Category Tabs */}
      <div className="meal-tabs" role="tablist" aria-label="Meal categories">
        {MEAL_TABS.map((tabKey) => {
          const isActive = activeMeal === tabKey;
          const count = counts[tabKey] || 0;
          return (
            <button
              key={tabKey}
              role="tab"
              aria-selected={isActive}
              className={`meal-tab ${isActive ? 'active' : ''}`}
              onClick={() => setActiveMeal(tabKey)}
              tabIndex={isActive ? 0 : -1}
            >
              <span className="tab-label">{MEAL_LABELS[tabKey]}</span>
              {count > 0 && (
                <span className="tab-badge">{count}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Type Filter Toggle Switches */}
      <div className="type-filters" aria-label="Veg or Non-Veg filters">
        <div className="filter-controls">
          <div className="filter-label">
            {selectedDishCount > 0 
              ? `${MEAL_LABELS[activeMeal]} Selected: ${selectedTypeNames} (${selectedDishCount})` 
              : `${MEAL_LABELS[activeMeal]} Selected (0)`}
          </div>
          <div className="toggle-switches">
            {TYPE_FILTERS.map((type) => {
              const isActive = typeFilters[type];
              return (
                <div key={type} className="toggle-container">
                  <span className="toggle-label">{type}</span>
                  <button
                    type="button"
                    className={`toggle-switch ${isActive ? 'active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setTypeFilters(prev => ({ ...prev, [type]: !prev[type] }))}
                  >
                    <div className="toggle-track">
                      <div className="toggle-thumb">
                        {type === 'VEG' ? (
                          <div className="veg-symbol">
                            <div className="veg-circle"></div>
                          </div>
                        ) : (
                          <div className="non-veg-symbol">
                            <div className="non-veg-circle"></div>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Responsive styles */
        .filter-controls {
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 8px;
        }

        .filter-label {
          font-size: 16px;
          font-weight: 600;
          color: #1f2937;
          margin-right: 16px;
        }

        .toggle-switches {
          display: flex;
          flex-direction: row;
          gap: 20px;
          align-items: center;
        }

        .toggle-container {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .toggle-label {
          font-size: 14px;
          font-weight: 600;
          color: #1f2937;
        }

        /* Responsive adjustments */
        @media (min-width: 1200px) {
          .filter-controls {
            padding: 0 16px;
          }
        }

        @media (max-width: 992px) {
          .filter-controls {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        @media (max-width: 768px) {
          .filter-controls {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            padding: 0 8px;
          }
          
          .filter-label {
            font-size: 15px;
          }
          
          .toggle-label {
            font-size: 13px;
          }
        }

        @media (max-width: 576px) {
          .filter-controls {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          
          .filter-label {
            margin-bottom: 8px;
            margin-right: 0;
          }
          
          .toggle-switches {
            flex-direction: row;
            align-items: center;
            width: 100%;
            justify-content: space-between;
          }
        }

        @media (max-width: 480px) {
          .toggle-container {
            width: auto;
            justify-content: flex-start;
          }
        }
        
        @media (max-width: 360px) {
          .toggle-switches {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          
          .toggle-container {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>
    </section>
  );
}

Filters.propTypes = {
  activeMeal: PropTypes.string.isRequired,
  setActiveMeal: PropTypes.func.isRequired,
  searchQuery: PropTypes.string.isRequired,
  setSearchQuery: PropTypes.func.isRequired,
  typeFilters: PropTypes.object.isRequired,
  setTypeFilters: PropTypes.func.isRequired,
  counts: PropTypes.object.isRequired, // { STARTER: number, 'MAIN COURSE': number, DESSERT: number, SIDES: number }
};
