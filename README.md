# CSS Positioning Playground

A professional, interactive web application for learning and experimenting with CSS positioning properties. Built with React, TypeScript, and Tailwind CSS.

![CSS Positioning Playground](https://img.shields.io/badge/React-19.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.18-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Interactive Playground**: Add and manipulate multiple positioned elements in real-time
- **Visual Canvas**: See positioning changes instantly with a grid-based canvas
- **Property Controls**: Adjust position, size, color, and z-index for each element
- **Code Generation**: Generate clean CSS code with one click
- **Comprehensive Documentation**: Learn all CSS position types with examples
- **Professional UI**: Clean, minimal design inspired by modern developer tools

## Position Types Covered

- `static` - Default document flow
- `relative` - Offset from normal position
- `absolute` - Positioned relative to nearest positioned ancestor
- `fixed` - Positioned relative to viewport
- `sticky` - Hybrid of relative and fixed

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/css-position-lab.git

# Navigate to project directory
cd css-position-lab

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

1. **Add Boxes**: Click "+ Add Box" to create new positioned elements
2. **Select & Edit**: Click any box on the canvas to select and customize it
3. **Adjust Properties**: Use the control panel to modify position, size, and color
4. **View Code**: Click "View Code" to see the generated CSS
5. **Learn**: Switch to Documentation tab for detailed guides

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Vite** - Build tool
- **React Router** - Navigation

## Project Structure

```
src/
├── components/
│   ├── Canvas.tsx          # Visual canvas for positioned elements
│   ├── ControlPanel.tsx    # Property controls sidebar
│   ├── CodeModal.tsx       # Code generation modal
│   └── Navigation.tsx      # Tab navigation
├── pages/
│   ├── Playground.tsx      # Interactive playground page
│   └── Documentation.tsx   # Learning documentation
├── hooks/
│   └── usePositionState.ts # State management
└── App.tsx                 # Main app with routing
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning or teaching CSS positioning.

## Acknowledgments

- Inspired by modern developer tools like Figma, Linear, and Vercel
- Built as an educational tool for learning CSS positioning

---

Made with ❤️ for developers learning CSS
