# React Component Library with Storybook

A React component library featuring three reusable UI components with Storybook documentation.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start Storybook 
npm run storybook

# Start demo app
npm run dev
```

## 🧩 Components

### Input Component
- Password visibility toggle
- Clearable inputs
- Multiple types (text, password, email, number)

### Toast Component  
- Auto-dismissing notifications
- 4 types: success, error, warning, info
- Smooth animations

### Sidebar Menu Component
- Slides in from right
- Nested submenus
- Background click to close

## 📚 Storybook

Run `npm run storybook` and visit http://localhost:6006

**Available Stories:**
- **Input**: Default, Password, Clearable, Email, Number, Disabled
- **Toast**: Interactive demo with all types
- **SidebarMenu**: Default, Simple, Closed states

## 🛠️ Scripts

```bash
npm run storybook    # Start Storybook
npm run dev         # Start demo app
npm run lint        # Run ESLint
npm run format      # Format with Prettier
```

## 📁 Structure

```
src/
├── components/
│   ├── Input/       # Input component + stories
│   ├── Toast/       # Toast component + stories  
│   └── SidebarMenu/ # Sidebar component + stories
├── App.tsx          # Demo application
└── main.tsx
```

## 🎯 Assessment Requirements

✅ **React + Storybook** - Vite + TypeScript + Storybook 9.0+  
✅ **Smart Input** - Password toggle, clearable, multiple types  
✅ **Toast Notifications** - Auto-dismiss, animations, 4 variants  
✅ **Sidebar Menu** - Sliding animation, nested menus  
✅ **Storybook Stories** - All components documented  
✅ **Code Quality** - ESLint + Prettier + TypeScript  

## 📸 Screenshots

### Demo Application
![Main Demo Page](1.png)
*Main demo page with all components*

![Sidebar Menu Open](2.png)
*Sidebar menu component in open state*

### Storybook Components
![Input Component Stories](3.png)
*Input component stories showing different states*

![Toast Component Stories](4.png)
*Toast component interactive demo*

![Sidebar Menu Stories](5.png)
*Sidebar menu component stories*

