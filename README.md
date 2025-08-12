# 🎯 Pokedex - Modern Pokemon Explorer

A beautiful, feature-rich Pokemon application built with Next.js, TypeScript, and Tailwind CSS. Explore the Pokemon universe with modern UI/UX patterns and smooth interactions.

## ✨ Features

### 🎮 **Core Functionality**

- **Pokemon Collection**: Browse through hundreds of Pokemon with beautiful cards
- **Infinite Scrolling**: Load 15 Pokemon at a time for optimal performance
- **Search & Filter**: Find Pokemon by name, type, or favorites
- **Favorites System**: Save your favorite Pokemon with localStorage persistence
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### 🔍 **Advanced Features**

- **Type Filtering**: Filter Pokemon by their types (Fire, Water, Grass, etc.)
- **Smart Sorting**: Sort by Pokemon ID or name alphabetically
- **Real-time Search**: Debounced search with instant results
- **Loading States**: Beautiful skeleton loading and error handling
- **Request Cancellation**: Efficient API calls with AbortController

### 🎨 **UI/UX Features**

- **Dark/Light Theme**: Automatic theme detection and switching
- **Smooth Animations**: Hover effects, transitions, and loading states
- **Modern Components**: Built with shadcn/ui components
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 🚀 **Getting Started**

### **Prerequisites**

- Node.js 18+
- npm or yarn

### **Installation**

```bash
# Clone the repository
git clone https://github.com/Jett1423/Pokedex.git
cd Pokedex

# Install dependencies
npm install

# Run the development server
npm run dev
```

### **Open in Browser**

Navigate to [http://localhost:3000](http://localhost:3000) to see your Pokedex!

## 🛠️ **Tech Stack**

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **State Management**: React Hooks
- **API**: PokeAPI (https://pokeapi.co/)
- **Icons**: Lucide React

## 📱 **Usage**

### **Browsing Pokemon**

1. **Scroll through** the Pokemon collection
2. **Click "Load More"** to see additional Pokemon
3. **Use search bar** to find specific Pokemon
4. **Filter by type** using the dropdown
5. **Sort by ID or name** as preferred

### **Managing Favorites**

1. **Click the heart icon** on any Pokemon card
2. **Toggle "Favorites Only"** to see only your favorites
3. **Favorites persist** across browser sessions

### **Advanced Filtering**

- **Combine search + type filter + favorites** for precise results
- **Real-time updates** as you type or change filters
- **Responsive grid** that adapts to your screen size

## 🏗️ **Project Structure**

```
Pokedex/
├── app/                    # Next.js app directory
│   ├── [pokemonName]/     # Dynamic Pokemon detail pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # React components
│   ├── ui/                # Reusable UI components
│   ├── pokemon-card.tsx   # Individual Pokemon cards
│   ├── pokemon-grid.tsx   # Pokemon grid with filters
│   └── pokemon-skeleton.tsx # Loading skeletons
├── lib/                   # Utility functions
│   ├── pokemonAPI.ts      # PokeAPI integration
│   ├── useFavorites.ts    # Favorites hook
│   └── utils.ts           # Helper functions
└── public/                # Static assets
```

## 🔧 **API Integration**

The app integrates with the [PokeAPI](https://pokeapi.co/) to fetch:

- Pokemon list with pagination
- Individual Pokemon details
- Pokemon sprites and images
- Type information

## 🎨 **Customization**

### **Changing Items Per Page**

Edit `ITEMS_PER_PAGE` in `app/page.tsx`:

```typescript
const ITEMS_PER_PAGE = 15; // Change this number
```

### **Adding New Filters**

Extend the filter logic in `components/pokemon-grid.tsx`

### **Modifying Themes**

Update theme colors in `app/globals.css`

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 **License**

This project is open source and available under the [MIT License](LICENSE).

## 🙏 **Acknowledgments**

- **PokeAPI** for providing the Pokemon data
- **shadcn/ui** for beautiful component library
- **Next.js team** for the amazing framework
- **Pokemon Company** for the Pokemon universe

---

**Made with ❤️ by [Jett1423](https://github.com/Jett1423)**

_Gotta catch 'em all!_ 🎯✨
