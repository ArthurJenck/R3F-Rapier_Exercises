# R3F Playground — De Three.js vanilla a React Three Fiber + Rapier

Playground d'apprentissage progressif pour passer de Three.js vanilla a React Three Fiber,
avec a terme le moteur physique Rapier pour construire un flipper.

## Stack

- **React 19** + **TypeScript** + **Vite**
- **@react-three/fiber** (R3F) — React renderer pour Three.js
- **@react-three/drei** — Collection de helpers R3F (OrbitControls, Grid, Environment, etc.)
- **@react-three/rapier** — Wrapper React pour le moteur physique Rapier (Rust/WASM)
- **pnpm** + **Docker**

## Setup

```bash
pnpm install
pnpm dev
```

Ou via Docker :

```bash
docker compose up
```

Accessible sur `http://localhost:5173`

## Comment ca marche

Chaque exercice est un composant dans `src/exercices/`.
Dans `src/App.tsx`, un seul exercice est actif a la fois — decommente celui sur lequel tu travailles
et commente les autres.

```tsx
// App.tsx
import Exercice1 from './exercices/Exercice1'
// import Exercice2 from './exercices/Exercice2'

function App() {
  return (
    <>
      <Exercice1 />
      {/* <Exercice2 /> */}
    </>
  )
}
```

Chaque fichier d'exercice contient un commentaire detaille en haut qui explique :
- Le concept a apprendre
- L'equivalent en Three.js vanilla (pour faire le lien avec ce que tu connais)
- Les etapes a suivre
- Les indices si tu bloques

## Progression

### Partie 1 — Les bases de R3F

| # | Exercice | Concepts |
|---|----------|----------|
| 1 | Premier Canvas R3F | `<Canvas>`, `<mesh>`, geometries, materials en JSX |
| 2 | Meshes, Materiaux et Lumieres | Plusieurs objets, `meshStandardMaterial`, lights |
| 3 | Animations avec useFrame | `useFrame`, `useRef`, delta time, clock |
| 4 | Camera et OrbitControls | `@react-three/drei`, `<OrbitControls>`, `<Grid>`, `<Stats>` |
| 5 | Interactions | `onClick`, `onPointerOver`, raycasting automatique, `useState` |

### Partie 2 — Physique avec Rapier

| # | Exercice | Concepts |
|---|----------|----------|
| 6 | Introduction a Rapier | `<Physics>`, `<RigidBody>`, gravite, fixed vs dynamic |
| 7 | Colliders et Types de Corps | `CuboidCollider`, `BallCollider`, collision events, `sensor` |
| 8 | Forces et Impulsions | `applyImpulse`, `applyForce`, `setTranslation`, controle clavier |
| 9 | Plan Incline et Bille | Rampe, murs, bumpers, zone de reset — proto de flipper |
| 10 | Mecaniques de Flipper | Flippers kinematiques, lanceur, scoring, game loop |

## Liens utiles

- [React Three Fiber docs](https://r3f.docs.pmnd.rs/)
- [Drei (helpers R3F)](https://drei.docs.pmnd.rs/)
- [Rapier R3F docs](https://rapier.rs/docs/)
- [@react-three/rapier README](https://github.com/pmndrs/react-three-rapier)
- [Three.js docs](https://threejs.org/docs/) (tu connais deja)

## Memo rapide : Three.js vanilla vs R3F

| Three.js vanilla | R3F (JSX) |
|-----------------|-----------|
| `new THREE.Scene()` | `<Canvas>` (implicite) |
| `new THREE.Mesh(geo, mat)` | `<mesh>` |
| `new THREE.BoxGeometry(1,1,1)` | `<boxGeometry args={[1,1,1]} />` |
| `new THREE.MeshStandardMaterial({color: 'red'})` | `<meshStandardMaterial color="red" />` |
| `new THREE.DirectionalLight()` | `<directionalLight />` |
| `requestAnimationFrame` + `clock` | `useFrame((state, delta) => {})` |
| `new OrbitControls(camera, canvas)` | `<OrbitControls />` (drei) |
| Raycaster + mouse events | `onClick`, `onPointerOver` sur les meshes |
| `world.addBody(body)` (Cannon/Rapier) | `<RigidBody>` wrapping un `<mesh>` |
