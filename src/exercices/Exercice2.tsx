/**
 * EXERCICE 2 — Meshes, Materiaux et Lumieres
 *
 * Objectif : Decouvrir comment ajouter plusieurs objets 3D,
 * differents materiaux et des lumieres en R3F.
 *
 * En Three.js vanilla tu fais :
 *   const light = new THREE.DirectionalLight(0xffffff, 1)
 *   scene.add(light)
 *   const mesh = new THREE.Mesh(geometry, material)
 *   scene.add(mesh)
 *
 * En R3F, tu les ajoutes directement comme enfants du Canvas.
 *
 * ---------------------------------------------------------------
 * A TOI DE JOUER :
 * ---------------------------------------------------------------
 *
 * 1. Cree un <Canvas> avec une camera positionnee pour voir la scene.
 *    Utilise la prop "camera" du Canvas :
 *    <Canvas camera={{ position: [5, 5, 5], fov: 75 }}>
 *
 * 2. Ajoute une lumiere ambiante et une lumiere directionnelle :
 *    - <ambientLight intensity={0.5} />
 *    - <directionalLight position={[5, 5, 5]} intensity={1} />
 *
 * 3. Cree 3 meshes differents :
 *    a) Un cube avec <meshStandardMaterial color="orange" />
 *    b) Une sphere (<sphereGeometry args={[1, 32, 32]} />)
 *       avec un material metalique (metalness={1} roughness={0})
 *    c) Un plan horizontal pour servir de "sol"
 *       (<planeGeometry args={[10, 10]} />)
 *       N'oublie pas de le tourner pour qu'il soit horizontal :
 *       <mesh rotation={[-Math.PI / 2, 0, 0]}>
 *
 * 4. Positionne tes objets pour qu'ils ne se chevauchent pas.
 *    Utilise la prop "position" sur le <mesh> :
 *    <mesh position={[x, y, z]}>
 *
 * 5. Bonus : ajoute un <torusKnotGeometry> quelque part,
 *    tu connais deja celui-la depuis ton ThreeJS Journey !
 *
 * Indices :
 * - meshStandardMaterial reagit a la lumiere (contrairement a meshBasicMaterial)
 * - Les props R3F correspondent exactement aux proprietes Three.js
 * - position={[0, 0.5, 0]} = le mesh est a 0.5 unite au-dessus de l'origine
 */

import { Canvas } from '@react-three/fiber'

export default function Exercice2() {
    return (
        <div style={{ width: '100%', height: '100vh' }}>
            <Canvas camera={{ position: [5, 5, 5], fov: 75 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={1} />

                <mesh position={[2, 1, 0]}>
                    <boxGeometry />
                    <meshStandardMaterial color="orange" />
                </mesh>

                <mesh position={[-2, 1, 0]}>
                    <sphereGeometry args={[1, 32, 32]} />
                    <meshStandardMaterial metalness={1} roughness={0.5} />
                </mesh>

                <mesh position={[0, 1, -1]}>
                    <torusKnotGeometry args={[0.6, 0.2, 100, 16]} />
                    <meshStandardMaterial color="red" />
                </mesh>

                <mesh rotation={[-Math.PI / 2, 0, 0]}>
                    <planeGeometry args={[10, 10]} />
                    <meshStandardMaterial color="white" />
                </mesh>
            </Canvas>
        </div>
    )
}
