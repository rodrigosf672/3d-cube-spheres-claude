# 3D Cube with Moving Spheres using React Three Fiber

This project is a React-based 3D visualization application, designed to facilitate intuitive 3D exploration. Users can add, move, and interact with spheres within a 3x3x3 grid cube, enhancing spatial understanding in a structured 3D space. The app leverages `@react-three/fiber` and `@react-three/drei` for 3D rendering, making 3D interactions accessible and user-friendly.

## Features

- **Add Spheres**: Add spheres within the 3x3x3 cube by entering `0`, `1`, `2` values corresponding to `x`, `y`, `z` coordinates, which represent the positions within the cube.
- **Move Spheres**: Select a sphere and move it using `W`, `A`, `S`, `D`, `E`, `Q` keys.
- **Sphere Colors**:
  - **Red**: Currently selected sphere (moving-enabled state).
  - **Blue**: Stationary spheres.
  - **Purple**: Multiple spheres in the same position.
- **Labeling**: Each sphere has a unique identifier (e.g., `C01`, `C02`, etc.) which appears alongside the sphere. Toggle labels on and off using the "Toggle Labels" button.

## Controls

1. **Adding Spheres**: Use the form to add spheres to a position within the grid (`x`, `y`, `z`). Valid values are `0`, `1`, and `2`.
2. **Selecting Spheres**: Click a sphere to select it (turns red). When multiple spheres are in the same cube position, the one with the lowest index (e.g., `C01`) is selected by default.
3. **Moving Spheres**:
   - `W`: Moves the selected sphere up.
   - `A`: Moves the selected sphere left.
   - `S`: Moves the selected sphere down.
   - `D`: Moves the selected sphere right.
   - `E`: Moves the sphere inward along the z-axis.
   - `Q`: Moves the sphere outward along the z-axis.
4. **Remove Spheres**: Clears all spheres from the 3x3x3 cube, resetting it to an empty state.
5. **Toggle Labels**: Click the "Toggle Labels" button to show/hide labels.
6. **Reset Camera**: Return the camera to its initial position without clearing any placed spheres.
7. **Zoom out/in**: To adjust the zoom on the cube, scroll up to zoom out and scroll down to zoom in.

## Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd 3d-cube-spheres
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the app locally:
   ```bash
   npm start
   ```

4. Run test cases (validates rendering of the app):
   ```bash
   npm test
   ```

## Technologies Used

- **React**: Frontend library for building UI components.
- **@react-three/fiber** and **@react-three/drei**: Libraries for rendering 3D objects and adding interactive elements in React.
- **Three.js**: 3D graphics library.
- **Jest** and **React Testing Library**: For testing rendering of React app.

## Project Structure

```
3d-cube-spheres/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main application component
│   ├── App.css         # Styles for the application
│   ├── App.test.js     # Basic tests
│   ├── index.js        # Entry point
│   ├── index.css       # Global styles
│   └── setupTests.js   # Test configuration
├── package.json
└── README.md
```

## Known Issues and Limitations

1. If you have too many spheres in the same position, it might become difficult to see the labels, as they might extend too far away.
2. Once you click any of the buttons, the selected sphere will be deselected.
3. There is currently no limit to the number of spheres you can add. There may be performance degradation with an extremely large number of spheres.
4. Testing is currently limited to validation that the app renders correctly. It does NOT cover interactivity and 3D canvas interactions.
5. Current UI is functional but could be enhanced with better mobile responsiveness and accessibility features.

## Acknowledgements

This project was inspired by reading about the Cube Model in *Huber, F., Jager, B., Erev, I., Cohen, D., Bianchi, S., & Bonfanti, M. (2019). Understanding the crime-terrorism nexus through a dynamic modeling approach. In Organized Crime and Terrorist Networks (pp. 117-140). Routledge.*

The goal is to create a simple and intuitive 3D cube with moving spheres, while also providing a way to explore and understand spatial relationships in a 3x3x3 grid.

---

## Available Scripts

### `npm start`

Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.
