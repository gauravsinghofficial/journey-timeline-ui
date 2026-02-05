# Journey UI - Interactive Timeline Component

A modern, responsive timeline component built with React and Vite that displays journey milestones with alternating left and right cards, connected by a central path.

## 🎯 Features

- **Dynamic Timeline**: Render timeline blocks dynamically from a single data array
- **Alternating Layout**: Cards automatically alternate between left and right sides based on their position
- **Center Path**: Expandable center road that grows with new timeline entries
- **Connected Connectors**: Dotted lines connecting cards to the center path with decorative dots
- **Responsive Design**: Modern, clean UI with smooth styling
- **Easy to Customize**: Simple data structure makes it easy to add/modify timeline entries

## 📦 Project Structure

```
src/
├── components/
│   ├── JourneyBlock.jsx      # Individual timeline card component
│   └── JourneyTimeline.jsx   # Main timeline container component
├── data/
│   └── journeyData.js        # Timeline data array
├── assets/
│   ├── orangeFlag.svg
│   ├── purpleFlag.svg
│   ├── redFlag.svg
│   └── ai-journey-bg.svg
├── App.jsx                    # Main app component
├── App.css                    # Optimized timeline styles
├── main.jsx                   # Entry point
└── index.css                  # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**

   ```bash
   cd c:\JavaScript\React\Journey_UI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Running the Project

1. **Start the development server**

   ```bash
   npm run dev
   ```

2. **Open in browser**
   - Local: `http://localhost:5174/`
   - Network: Check terminal output for network URL

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

## 📝 Adding Timeline Entries

Edit `src/data/journeyData.js` to add or modify timeline entries:

```javascript
export const journeyData = [
  {
    title: "Your Title",
    description: "Your description",
    icon: orangeFlag, // or purpleFlag, redFlag
    skills: ["Skill 1", "Skill 2", "Skill 3"],
  },
  // Add more entries...
];
```

Each entry automatically:

- Gets a step number badge
- Alternates position (left/right)
- Connects to the center path
- Displays skill tags

## 🎨 Customization

### Colors & Styles

Edit `src/App.css` to customize:

- Update CSS variables in `:root` for quick color changes:
  ```css
  :root {
    --accent-color: #a09f9e;
    --text-light: #555;
    --bg-light: #f1f1f1;
  }
  ```

### Card Width & Spacing

- Adjust card width in `.timeline-card`
- Modify padding in `.timeline-container`
- Change dot size in CSS variables

## 🔧 Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## 📱 Responsive Design

The timeline is designed to be responsive and works well on:

- Desktop (1200px+)
- Tablet
- Mobile (with adjustments)

## 🎓 Component Details

### JourneyTimeline.jsx

- Main container component
- Renders the center road
- Maps through data array and renders cards
- Handles left/right alternation logic

### JourneyBlock.jsx

- Individual card component
- Displays title, description, icon, and skills
- Shows step badge number
- Receives data and index as props

## 📄 License

This project is open source and available for modification.

## 💡 Tips

- The timeline expands automatically as you add more items to `journeyData`
- The center road adjusts its height dynamically
- Dotted connectors always link to the center path
- Cards maintain consistent spacing and alignment
