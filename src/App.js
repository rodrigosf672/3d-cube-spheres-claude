import React, { useState, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';
import './App.css';

// Sphere component
function Sphere({ position, id, isSelected, onClick, showLabels, isMultiple }) {
  const meshRef = useRef();

  // Determine color based on state
  let color = 'blue';
  if (isSelected) {
    color = 'red';
  } else if (isMultiple) {
    color = 'purple';
  }

  return (
    <group position={position}>
      <mesh ref={meshRef} onClick={onClick}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {showLabels && (
        <Text
          position={[0, 0.5, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {id}
        </Text>
      )}
    </group>
  );
}

// Grid Cube component
function GridCube() {
  const lines = [];
  const size = 3;

  // Create grid lines for the 3x3x3 cube
  for (let i = 0; i <= size; i++) {
    for (let j = 0; j <= size; j++) {
      // Lines parallel to X axis
      lines.push([
        [i - size / 2, j - size / 2, -size / 2],
        [i - size / 2, j - size / 2, size / 2]
      ]);
      // Lines parallel to Y axis
      lines.push([
        [i - size / 2, -size / 2, j - size / 2],
        [i - size / 2, size / 2, j - size / 2]
      ]);
      // Lines parallel to Z axis
      lines.push([
        [-size / 2, i - size / 2, j - size / 2],
        [size / 2, i - size / 2, j - size / 2]
      ]);
    }
  }

  return (
    <group>
      {lines.map((line, index) => {
        const points = line.map(p => new THREE.Vector3(...p));
        const geometry = new THREE.BufferGeometry().setFromPoints(points);

        return (
          <line key={index} geometry={geometry}>
            <lineBasicMaterial color="#666666" opacity={0.5} transparent />
          </line>
        );
      })}
    </group>
  );
}

// Main Scene component
function Scene({ spheres, selectedSphere, onSphereClick, showLabels }) {
  // Convert grid coordinates to 3D positions
  const gridToPosition = (x, y, z) => {
    return [x - 1, y - 1, z - 1];
  };

  // Count spheres at each position for coloring
  const positionCounts = {};
  spheres.forEach(sphere => {
    const key = `${sphere.x},${sphere.y},${sphere.z}`;
    positionCounts[key] = (positionCounts[key] || 0) + 1;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <GridCube />
      {spheres.map((sphere) => {
        const posKey = `${sphere.x},${sphere.y},${sphere.z}`;
        const isMultiple = positionCounts[posKey] > 1;

        return (
          <Sphere
            key={sphere.id}
            position={gridToPosition(sphere.x, sphere.y, sphere.z)}
            id={sphere.id}
            isSelected={selectedSphere === sphere.id}
            onClick={() => onSphereClick(sphere.id)}
            showLabels={showLabels}
            isMultiple={isMultiple}
          />
        );
      })}
      <OrbitControls />
    </>
  );
}

function App() {
  const [spheres, setSpheres] = useState([]);
  const [selectedSphere, setSelectedSphere] = useState(null);
  const [showLabels, setShowLabels] = useState(true);
  const [nextId, setNextId] = useState(1);
  const [formValues, setFormValues] = useState({ x: '', y: '', z: '' });

  // Handle keyboard input for moving spheres
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (selectedSphere === null) return;

      const sphere = spheres.find(s => s.id === selectedSphere);
      if (!sphere) return;

      let newX = sphere.x;
      let newY = sphere.y;
      let newZ = sphere.z;

      switch (e.key.toLowerCase()) {
        case 'w': // Move up
          newY = Math.min(2, sphere.y + 1);
          break;
        case 's': // Move down
          newY = Math.max(0, sphere.y - 1);
          break;
        case 'a': // Move left
          newX = Math.max(0, sphere.x - 1);
          break;
        case 'd': // Move right
          newX = Math.min(2, sphere.x + 1);
          break;
        case 'q': // Move outward (z+)
          newZ = Math.min(2, sphere.z + 1);
          break;
        case 'e': // Move inward (z-)
          newZ = Math.max(0, sphere.z - 1);
          break;
        default:
          return;
      }

      // Update sphere position
      setSpheres(prevSpheres =>
        prevSpheres.map(s =>
          s.id === selectedSphere
            ? { ...s, x: newX, y: newY, z: newZ }
            : s
        )
      );
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedSphere, spheres]);

  const handleAddSphere = () => {
    const x = parseInt(formValues.x);
    const y = parseInt(formValues.y);
    const z = parseInt(formValues.z);

    if (isNaN(x) || isNaN(y) || isNaN(z)) {
      alert('Please enter valid numbers for x, y, and z');
      return;
    }

    if (x < 0 || x > 2 || y < 0 || y > 2 || z < 0 || z > 2) {
      alert('Coordinates must be between 0 and 2');
      return;
    }

    const newSphere = {
      id: `C${String(nextId).padStart(2, '0')}`,
      x,
      y,
      z
    };

    setSpheres([...spheres, newSphere]);
    setNextId(nextId + 1);
    setFormValues({ x: '', y: '', z: '' });
  };

  const handleSphereClick = (id) => {
    // If multiple spheres at same position, select the one with lowest index
    const clickedSphere = spheres.find(s => s.id === id);
    const spheresAtPosition = spheres
      .filter(s => s.x === clickedSphere.x && s.y === clickedSphere.y && s.z === clickedSphere.z)
      .sort((a, b) => a.id.localeCompare(b.id));

    setSelectedSphere(spheresAtPosition[0].id);
  };

  const handleRemoveAll = () => {
    setSpheres([]);
    setSelectedSphere(null);
    setNextId(1);
  };

  const handleToggleLabels = () => {
    setShowLabels(!showLabels);
    setSelectedSphere(null); // Deselect when clicking button
  };

  const handleResetCube = () => {
    setSelectedSphere(null); // Deselect when clicking button
    // The OrbitControls will handle the reset
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="App">
      <div className="canvas-container">
        <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
          <Scene
            spheres={spheres}
            selectedSphere={selectedSphere}
            onSphereClick={handleSphereClick}
            showLabels={showLabels}
          />
        </Canvas>
      </div>

      <div className="controls-panel">
        <h2>3D Cube Controls</h2>

        <div className="form-group">
          <h3>Add Sphere</h3>
          <div className="coordinate-inputs">
            <input
              type="number"
              name="x"
              placeholder="X (0-2)"
              min="0"
              max="2"
              value={formValues.x}
              onChange={handleInputChange}
            />
            <input
              type="number"
              name="y"
              placeholder="Y (0-2)"
              min="0"
              max="2"
              value={formValues.y}
              onChange={handleInputChange}
            />
            <input
              type="number"
              name="z"
              placeholder="Z (0-2)"
              min="0"
              max="2"
              value={formValues.z}
              onChange={handleInputChange}
            />
          </div>
          <button onClick={handleAddSphere}>Add Sphere</button>
        </div>

        <div className="form-group">
          <h3>Actions</h3>
          <button onClick={handleToggleLabels}>
            {showLabels ? 'Hide Labels' : 'Show Labels'}
          </button>
          <button onClick={handleResetCube}>Reset Camera</button>
          <button onClick={handleRemoveAll}>Remove All Spheres</button>
        </div>

        <div className="info-section">
          <h3>Movement Controls</h3>
          <p><strong>W:</strong> Move Up | <strong>S:</strong> Move Down</p>
          <p><strong>A:</strong> Move Left | <strong>D:</strong> Move Right</p>
          <p><strong>E:</strong> Move Inward (Z-) | <strong>Q:</strong> Move Outward (Z+)</p>

          <h3>Color Legend</h3>
          <div className="color-legend">
            <div className="color-item">
              <div className="color-box" style={{ backgroundColor: 'red' }}></div>
              <span>Selected sphere</span>
            </div>
            <div className="color-item">
              <div className="color-box" style={{ backgroundColor: 'blue' }}></div>
              <span>Stationary sphere</span>
            </div>
            <div className="color-item">
              <div className="color-box" style={{ backgroundColor: 'purple' }}></div>
              <span>Multiple at position</span>
            </div>
          </div>

          <h3>Current Spheres ({spheres.length})</h3>
          <div className="sphere-list">
            {spheres.length === 0 ? (
              <p>No spheres added yet</p>
            ) : (
              spheres.map(sphere => (
                <div key={sphere.id} className="sphere-item">
                  {sphere.id}: ({sphere.x}, {sphere.y}, {sphere.z})
                  {selectedSphere === sphere.id && ' ← Selected'}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
