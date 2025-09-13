# CONNECT Store

A responsive React + TypeScript store UI built with advanced filtering, search, sorting, infinite scroll, and skeleton loading states.

## 🚀 Features

### 1. **Contents Filter**
- **Pricing Options**: Paid, Free, View Only  
  - Multiple selections supported  
  - Default = all unchecked → shows all items  
- **Keyword Search**: Filters items by title or creator (persists via URL)  
- **Price Range Slider**:  
  - Active only when `Paid` is selected  
  - Range: 0–999  
  - Updates min/max dynamically  
- **Reset Button**: Restores filters to default

### 2. **Contents List**
- Shows item **photo, title, creator, and pricing label**  
- Layout is fully **responsive**:  
  - 4 columns (default)  
  - 3 columns (<1200px)  
  - 2 columns (<768px)  
  - 1 column (<480px)

### 3. **Sorting**
- Item Name (Default)  
- Higher Price  
- Lower Price  

### 4. **Infinite Scroll + Skeleton UI**
- Items load lazily as you scroll  
- Smooth skeleton placeholders while loading  

### 5. **Empty State Handling**
- If filters or search return no results →  
  _"No items match your search or filters."_  

### 6. **Error Handling**
- Displays an error message if API/data fetch fails  

### 7. **Tests**
- Built with **Vitest** for unit + integration tests  
- Coverage includes:  
  - URL state encoding/decoding  
  - Filtering logic  
  - Sorting  
  - Price range filtering  

---

## 🛠️ Tech Stack

- **React 18** with **TypeScript** → modern frontend framework with type safety  
- **Redux Toolkit** → state management (filters, items)  
- **React-Redux Hooks** (`useSelector`, `useDispatch`)  
- **Vitest** → testing  
- **IntersectionObserver** → infinite scroll implementation  
- **CSS Grid & Flexbox** → responsive layout  
- **Shimmer Skeletons** → better loading experience  

---

## ⚡ Getting Started

### 1. Clone repo
```bash
git clone <repo-url>
cd connect-store
npm install
npm run dev
npm run test
```

## 🎯 Why This Stack?

- React + TS → maintainable, type-safe, modern development

- Redux Toolkit → avoids boilerplate, clean state management

- IntersectionObserver → more efficient than scroll events for infinite loading

- Vitest → faster testing with native ESM

- CSS Grid + Flexbox → simple, clean responsiveness