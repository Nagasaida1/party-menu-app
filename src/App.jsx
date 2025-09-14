import React, { useMemo, useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';
import './App.css';
import Filters from './components/Filters.jsx';
import DishList from './components/DishList.jsx';
import IngredientModal from './components/IngredientModal.jsx';
import { dishes as allDishes, MEAL_TABS, MEAL_LABELS } from './data/mockDishes';

/**
 * SelectionSummary - Displays total selected dishes count and Continue button
 */
function SelectionSummary({ selectedIdsByMeal }) {
  const total = Object.values(selectedIdsByMeal).reduce((acc, set) => acc + set.size, 0);

  return (
    <footer className="selection-summary" aria-label="Selection summary">
      <div className="summary-actions">
        <div className="total-selected" aria-live="polite"
             style={{
               fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
               fontWeight: '600',
               color: '#333',
               marginBottom: 'clamp(8px, 2vw, 16px)',
               textAlign: 'center',
               padding: '0 10px',
               lineHeight: '1.4'
             }}>
          Total Dish Selected <strong style={{ 
            color: '#000', 
            fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
            fontWeight: '700'
          }}>{total}</strong>
        </div>
        </div>
        <button 
          className="btn btn-continue" 
          type="button" 
          aria-label="Continue"
          style={{
            width: '100%',
            padding: 'clamp(12px, 3vw, 18px) clamp(20px, 4vw, 28px)',
            fontSize: 'clamp(1rem, 3vw, 1.3rem)',
            fontWeight: '700',
            borderRadius: '12px',
            minHeight: 'clamp(48px, 12vw, 60px)',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: '#000',
            color: '#fff'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
          }}
        >
          Continue
        </button>
      
    </footer>
  );
}

/**
 * IngredientPage - Route for /ingredient/:id showing full-page ingredient details
 */
function IngredientPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dishId = Number(id);
  const dish = allDishes.find((d) => d.id === dishId);

  if (!dish) {
    return (
      <main className="ingredient-page container">
        <header className="ingredient-header">
          <button className="btn btn-text" onClick={() => navigate(-1)} aria-label="Go back">
            ← Back
          </button>
          <h1>Ingredient list</h1>
        </header>
        <p>Dish not found.</p>
      </main>
    );
  }

  // Safe destructuring or default
const { ingredients = [] } = dish;

  return (
    <main className="ingredient-page container">
      <header className="ingredient-header">
        <button className="btn btn-text" onClick={() => navigate(-1)} aria-label="Go back">
          ← Back
        </button>
        <h1>Ingredient list</h1>
      </header>

      <section className="ingredient-hero">
        <div className="ingredient-hero-text">
          <h2 title={dish.name}>{dish.name}</h2>
          <p>
            <strong>{dish.category?.name}</strong> {dish.description}
          </p>
        </div>
        <img
          className="ingredient-hero-image"
          src={dish.image}
          alt={`${dish.name} image`}
          loading="lazy"
        />
      </section>

     
<section className="ingredient-section">
  <h3>Ingredients</h3>
  <p className="muted">For 2 people</p>
  <ul className="ingredient-list">
    {dish.ingredients && dish.ingredients.length > 0 ? (
      dish.ingredients.map((ing, i) => (
        <li key={i} className="ingredient-item">
          <span className="ingredient-name">{ing.name}</span>
          <span className="ingredient-qty">{ing.quantity}</span>
        </li>
      ))
    ) : (
      <li className="ingredient-item muted">No ingredients available.</li>
    )}
  </ul>
</section>

    </main>
  );
}

/**
 * HomePage - Main listing with filters, dish list, selection, and modal
 */
function HomePage() {
  // Track selected dish IDs by meal category as sets for efficient add/remove
  const [selectedIdsByMeal, setSelectedIdsByMeal] = useState({
    STARTER: new Set(),
    'MAIN COURSE': new Set(),
    DESSERT: new Set(),
    SIDES: new Set(),
  });

  // Filter states
  const [activeMeal, setActiveMeal] = useState('STARTER');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilters, setTypeFilters] = useState({ VEG: true, 'NON-VEG': true });

  // Modal state for ingredient details
  const [modalDishId, setModalDishId] = useState(null);

  // Filter dishes for current meal tab, type filters and search query (case-insensitive)
  const dishesForActiveMeal = useMemo(() => {
    const byMeal = allDishes.filter((d) => d.mealType === activeMeal);
    const byType = byMeal.filter((d) => typeFilters[d.type]);
    const q = searchQuery.trim().toLowerCase();
    return q ? byType.filter((d) => d.name.toLowerCase().includes(q)) : byType;
  }, [activeMeal, searchQuery, typeFilters]);

  const selectedIdsSet = selectedIdsByMeal[activeMeal];

  // Add or remove dish ID from selected set of the meal type
  const toggleSelection = useCallback(
    (dish) => {
      setSelectedIdsByMeal((prev) => {
        const copy = {
          STARTER: new Set(prev['STARTER']),
          'MAIN COURSE': new Set(prev['MAIN COURSE']),
          DESSERT: new Set(prev['DESSERT']),
          SIDES: new Set(prev['SIDES']),
        };
        const setForMeal = copy[dish.mealType];
        if (setForMeal.has(dish.id)) {
          setForMeal.delete(dish.id);
        } else {
          setForMeal.add(dish.id);
        }
        return copy;
      });
    },
    [setSelectedIdsByMeal]
  );

  // Open ingredient modal for dish ID
  const onOpenIngredients = useCallback((dishId) => setModalDishId(dishId), []);

  // Close ingredient modal
  const onCloseIngredients = useCallback(() => setModalDishId(null), []);

  // Calculate selected counts per meal type for filter tab badges
  const perMealCounts = useMemo(() => {
    return {
      STARTER: selectedIdsByMeal['STARTER'].size,
      'MAIN COURSE': selectedIdsByMeal['MAIN COURSE'].size,
      DESSERT: selectedIdsByMeal['DESSERT'].size,
      SIDES: selectedIdsByMeal['SIDES'].size,
    };
  }, [selectedIdsByMeal]);

  return (
    <div className="app-page container">
      <Filters
        activeMeal={activeMeal}
        setActiveMeal={setActiveMeal}
        counts={perMealCounts}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        typeFilters={typeFilters}
        setTypeFilters={setTypeFilters}
      />

      <DishList
        dishes={dishesForActiveMeal}
        selectedIds={selectedIdsSet}
        onToggleSelection={toggleSelection}
        onOpenIngredients={onOpenIngredients}
      />

      <SelectionSummary selectedIdsByMeal={selectedIdsByMeal} />

      <IngredientModal
        isOpen={modalDishId != null}
        onClose={onCloseIngredients}
        dish={modalDishId != null ? allDishes.find((d) => d.id === modalDishId) : null}
      />
    </div>
  );
}

/**
 * Main App component with routing setup
 */
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Accessible ingredient route mirrors modal content */}
        <Route path="/ingredient/:id" element={<IngredientPage />} />
        {/* Fallback 404 route */}
        <Route
          path="*"
          element={
            <main className="container">
              <h1>Not Found</h1>
              <p>
                Go to <Link to="/">Home</Link>
              </p>
            </main>
          }
        />
      </Routes>
    </Router>
  );
}
