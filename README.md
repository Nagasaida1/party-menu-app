# 🎉 Party Menu App

A modern, responsive React application for party menu planning and dish selection. Built with React 18+ and featuring an intuitive interface for browsing, filtering, and selecting dishes for events.

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7+-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## 🚀 Features

### 🍽️ **Meal Categories**
- **Starter** - Appetizers and light bites
- **Main Course** - Primary dishes and entrees
- **Dessert** - Sweet endings and treats
- **Sides** - Complementary dishes and accompaniments

### 🔍 **Smart Filtering**
- **Real-time Search** - Find dishes instantly by name
- **Dietary Filters** - Toggle between VEG and NON-VEG options
- **Category Tabs** - Browse by meal type with selection counts

### 📱 **Interactive Features**
- **One-Click Selection** - Easy add/remove dish functionality
- **Visual Feedback** - Selected dishes are clearly highlighted
- **Selection Counter** - Track total dishes selected
- **Ingredient Modal** - Quick preview of dish ingredients
- **Detailed Ingredient View** - Full ingredient list with navigation

### 🎨 **Modern UI/UX**
- **Responsive Design** - Works seamlessly on all devices
- **Professional Styling** - Clean, modern interface
- **Smooth Animations** - Enhanced user experience
- **Accessibility** - Screen reader friendly with proper ARIA labels

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.1.1+ | Frontend framework |
| **React Router DOM** | 7.9.1+ | Client-side routing |
| **Vite** | 7.1.5+ | Build tool and dev server |
| **PropTypes** | 15.8.1+ | Runtime type checking |
| **CSS3** | - | Styling and animations |

## 📦 Project Structure

```
party-menu-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── DishCard.jsx          # Individual dish display
│   │   ├── DishList.jsx          # Dish grid layout
│   │   ├── Filters.jsx           # Search & filter controls
│   │   └── IngredientModal.jsx   # Ingredient popup
│   ├── data/
│   │   └── mockDishes.js         # Sample dish data
│   ├── App.jsx                   # Main application component
│   ├── App.css                   # Global styles
│   └── main.jsx                  # Application entry point
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd party-menu-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build locally |

## 📖 How to Use

### 🍽️ **Browsing Dishes**
1. **Select Category** - Click on meal type tabs (Starter, Main Course, etc.)
2. **Search Dishes** - Use search bar to find specific dishes
3. **Filter by Type** - Toggle VEG/NON-VEG buttons to filter dietary preferences
4. **View Details** - Click on dish cards to see more information

### ➕ **Managing Selections**
1. **Add Dishes** - Click "Add +" button on dish cards
2. **Remove Dishes** - Click "Remove" button on selected dishes
3. **Track Progress** - View selection count at bottom of screen
4. **Continue** - Click black "Continue" button when ready to proceed

### 🔍 **Viewing Ingredients**
1. **Quick Preview** - Click "🍴 Ingredient" in the modal for preview
2. **Detailed View** - Navigate to full ingredient page with complete list
3. **Navigation** - Use back button to return to main menu

## 🎨 UI Components

### **DishCard**
- Dish image and name
- Category and type indicators
- Description preview
- Add/Remove functionality
- Ingredient access button

### **Filters**
- Category tabs with selection counts
- Real-time search input
- VEG/NON-VEG toggle buttons
- Responsive design for mobile

### **IngredientModal**
- Dish image and details
- Ingredient list preview
- Navigation to full ingredient page
- Accessible close functionality

### **SelectionSummary**
- Total dish count display
- Large, prominent Continue button
- Responsive typography
- Professional styling

## 📱 Responsive Design

| Device Type | Screen Size | Layout |
|-------------|-------------|--------|
| **Mobile** | < 768px | Single column, stacked layout |
| **Tablet** | 768px - 1024px | Two column grid |
| **Desktop** | > 1024px | Multi-column grid with sidebar |

## 🎯 Key Features Explained

### **Smart Filtering System**
```javascript
// Filters dishes by meal type, dietary preference, and search query
const filteredDishes = useMemo(() => {
  const byMeal = dishes.filter(d => d.mealType === activeMeal);
  const byType = byMeal.filter(d => typeFilters[d.type]);
  const bySearch = byType.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return bySearch;
}, [activeMeal, typeFilters, searchQuery]);
```

### **Selection Management**
```javascript
// Efficient Set-based selection tracking
const [selectedIdsByMeal, setSelectedIdsByMeal] = useState({
  STARTER: new Set(),
  'MAIN COURSE': new Set(),
  DESSERT: new Set(),
  SIDES: new Set(),
});
```

### **Responsive Typography**
```css
/* Modern responsive text sizing */
font-size: clamp(1rem, 2.5vw, 1.3rem);
padding: clamp(12px, 3vw, 18px);
```

## 🔧 Customization

### **Adding New Dishes**
1. Edit `src/data/mockDishes.js`
2. Follow the existing data structure:
```javascript
{
  id: number,
  name: string,
  image: string,
  description: string,
  category: { name: string },
  mealType: 'STARTER' | 'MAIN COURSE' | 'DESSERT' | 'SIDES',
  type: 'Veg' | 'Non-Veg',
  ingredients: [{ name: string, quantity: string }]
}
```

### **Styling Modifications**
- Global styles: `src/App.css`
- Component-specific styles: Inline styles in components
- Color scheme: CSS custom properties in `App.css`

### **Adding New Features**
1. Create new components in `src/components/`
2. Add routing in `src/App.jsx`
3. Update data structure in `src/data/mockDishes.js`

## 🐛 Troubleshooting

### **Common Issues**

| Issue | Solution |
|-------|----------|
| Port 5173 already in use | Change port: `npm run dev -- --port 3000` |
| Build errors | Clear cache: `rm -rf node_modules package-lock.json && npm install` |
| Routing not working | Ensure React Router DOM is installed |
| Images not loading | Check image URLs in mockDishes.js |

### **Performance Tips**
- Use React DevTools to monitor component renders
- Optimize images for web (WebP format recommended)
- Consider lazy loading for large datasets
- Use React.memo() for expensive components

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit changes** (`git commit -m 'Add amazing feature'`)
4. **Push to branch** (`git push origin feature/amazing-feature`)
5. **Open Pull Request**

## 📧 Support

For support and questions:
- Create an issue in the repository
- Check existing issues for solutions
- Review documentation and code comments

## 🎉 Acknowledgments

- React team for the amazing framework
- Vite for lightning-fast development experience
- Open source community for inspiration and tools

---

**Made with ❤️ for party planning enthusiasts**

*Last updated: January 2025*