/**
 * EXERCICE 1 — Premier Canvas R3F
 *
 * Objectif : Comprendre comment React Three Fiber remplace le setup
 * manuel que tu fais d'habitude (scene, camera, renderer, animate loop).
 *
 * En Three.js vanilla, tu fais :
 *   const scene = new THREE.Scene()
 *   const camera = new THREE.PerspectiveCamera(75, width/height, 0.1, 100)
 *   const renderer = new THREE.WebGLRenderer({ canvas })
 *   // ... puis une boucle requestAnimationFrame
 *
 * En R3F, tout ca est encapsule dans le composant <Canvas>.
 * Chaque mesh, light, etc. est un composant React JSX.
 *
 * ---------------------------------------------------------------
 * A TOI DE JOUER :
 * ---------------------------------------------------------------
 *
 * 1. Importe le composant Canvas depuis @react-three/fiber
 *
 * 2. Dans le return, rends un <Canvas> qui prend toute la page
 *    (le CSS est deja configure pour ca)
 *
 * 3. A l'interieur du Canvas, cree un <mesh> qui contient :
 *    - une <boxGeometry /> (equivalent de new THREE.BoxGeometry())
 *    - un <meshBasicMaterial /> avec une couleur de ton choix
 *      (la prop s'appelle "color", comme en Three.js)
 *
 * 4. Tu devrais voir un carre de couleur au centre de l'ecran.
 *    C'est normal que ce soit un carre — sans OrbitControls,
 *    la camera regarde pile de face.
 *
 * 5. Bonus : essaie de passer des args a boxGeometry pour changer
 *    la taille. En R3F, les arguments du constructeur se passent
 *    via la prop "args" sous forme de tableau :
 *    <boxGeometry args={[2, 1, 1]} />
 *    (equivalent de new THREE.BoxGeometry(2, 1, 1))
 *
 * Indices :
 * - import { Canvas } from '@react-three/fiber'
 * - En R3F, les noms Three.js deviennent en camelCase minuscule :
 *   THREE.Mesh           -> <mesh>
 *   THREE.BoxGeometry    -> <boxGeometry>
 *   THREE.MeshBasicMaterial -> <meshBasicMaterial>
 */

import { Canvas } from '@react-three/fiber'

export default function Exercice1() {
    return (
        <div style={{ width: '100%', height: '100vh' }}>
            <Canvas>
                <mesh>
                    <boxGeometry args={[2, 1, 1]} />
                    <meshBasicMaterial color={'red'} />
                </mesh>
            </Canvas>
        </div>
    )
}
