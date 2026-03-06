/**
 * EXERCICE 4 — Camera et OrbitControls
 *
 * Objectif : Ajouter les OrbitControls via la librairie @react-three/drei.
 * drei = "trois" en allemand, c'est une collection de helpers utiles
 * pour R3F (comme OrbitControls, mais aussi plein d'autres choses).
 *
 * En Three.js vanilla :
 *   import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
 *   const controls = new OrbitControls(camera, canvas)
 *   controls.enableDamping = true
 *   // puis controls.update() dans le tick
 *
 * En R3F avec drei, c'est un composant :
 *   <OrbitControls enableDamping />
 *   (le update() est automatique)
 *
 * ---------------------------------------------------------------
 * A TOI DE JOUER :
 * ---------------------------------------------------------------
 *
 * 1. Importe OrbitControls depuis @react-three/drei :
 *    import { OrbitControls } from '@react-three/drei'
 *
 * 2. Ajoute <OrbitControls /> dans le Canvas. Le damping est
 *    active par defaut dans la version drei.
 *
 * 3. Ajoute une grille pour mieux visualiser l'espace 3D.
 *    drei fournit un composant <Grid /> :
 *    import { Grid } from '@react-three/drei'
 *    <Grid
 *      args={[20, 20]}
 *      cellSize={1}
 *      cellColor="#6f6f6f"
 *      sectionSize={5}
 *      sectionColor="#9f9f9f"
 *      fadeDistance={30}
 *      position={[0, -0.01, 0]}
 *    />
 *
 * 4. Reprends tes meshes et animations des exercices precedents
 *    pour avoir une scene interessante a explorer avec les controls.
 *
 * 5. Bonus : explore d'autres helpers drei :
 *    - <Stats /> pour afficher les FPS (comme tu ferais avec stats.js)
 *    - <GizmoHelper> + <GizmoViewport> pour un indicateur d'axes
 *    - <Environment preset="sunset" /> pour un environnement HDRI
 *      (equivalent de tes environment maps mais en une ligne !)
 *
 * Indices :
 * - import { OrbitControls, Grid, Stats, Environment } from '@react-three/drei'
 * - Les props d'OrbitControls sont les memes que les proprietes
 *   de la classe Three.js : makeDefault, enableDamping, maxPolarAngle, etc.
 */

import { Canvas } from '@react-three/fiber'

export default function Exercice4() {
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <Canvas camera={{ position: [5, 5, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        {/* OrbitControls, Grid, et tes meshes ici */}
      </Canvas>
    </div>
  )
}
