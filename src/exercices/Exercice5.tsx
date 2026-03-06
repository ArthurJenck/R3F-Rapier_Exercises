/**
 * EXERCICE 5 — Interactions (click, hover, pointer)
 *
 * Objectif : Apprendre a interagir avec les objets 3D.
 * En Three.js vanilla, tu dois faire du raycasting manuellement.
 * En R3F, c'est integre via des event handlers sur les meshes.
 *
 * En Three.js vanilla :
 *   const raycaster = new THREE.Raycaster()
 *   const mouse = new THREE.Vector2()
 *   window.addEventListener('click', (event) => {
 *     mouse.x = (event.clientX / window.innerWidth) * 2 - 1
 *     mouse.y = -(event.clientY / window.innerHeight) * 2 + 1
 *     raycaster.setFromCamera(mouse, camera)
 *     const intersects = raycaster.intersectObjects(scene.children)
 *     // ...
 *   })
 *
 * En R3F :
 *   <mesh onClick={(e) => console.log('click!', e)}>
 *
 * ---------------------------------------------------------------
 * A TOI DE JOUER :
 * ---------------------------------------------------------------
 *
 * 1. Cree un composant <ClickableCube /> qui change de couleur
 *    quand on clique dessus.
 *    - Utilise useState pour stocker la couleur courante
 *    - onClick sur le mesh pour switcher
 *    - Exemple :
 *      const [color, setColor] = useState<string>('orange')
 *      <mesh onClick={() => setColor(color === 'orange' ? 'hotpink' : 'orange')}>
 *
 * 2. Ajoute un effet de hover : le cube grossit quand la souris
 *    passe dessus et revient a la taille normale quand elle sort.
 *    - onPointerOver={() => setHovered(true)}
 *    - onPointerOut={() => setHovered(false)}
 *    - <mesh scale={hovered ? 1.3 : 1}>
 *
 * 3. Cree plusieurs cubes cliquables a des positions differentes.
 *    Astuce : utilise un .map() pour generer N cubes :
 *    {positions.map((pos, i) => (
 *      <ClickableCube key={i} position={pos} />
 *    ))}
 *
 * 4. Ajoute un "onPointerMove" sur un des cubes pour afficher
 *    les coordonnees du point d'intersection dans la console :
 *    onPointerMove={(e) => console.log(e.point)}
 *    e.point est un Vector3 — les coordonnees 3D exactes du clic.
 *
 * 5. Bonus : change le curseur CSS au hover :
 *    document.body.style.cursor = hovered ? 'pointer' : 'auto'
 *    (dans un useEffect qui depend de hovered)
 *
 * Indices :
 * - e.stopPropagation() empeche le click de "traverser" les objets
 * - Les events R3F incluent : onClick, onDoubleClick, onPointerOver,
 *   onPointerOut, onPointerMove, onPointerDown, onPointerUp
 * - L'event object contient : point, distance, face, faceIndex, object
 */

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

export default function Exercice5() {
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <Canvas camera={{ position: [5, 5, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <OrbitControls />
        {/* Tes cubes interactifs ici */}
      </Canvas>
    </div>
  )
}
