/**
 * EXERCICE 6 — Introduction a Rapier (physique)
 *
 * Objectif : Decouvrir @react-three/rapier, le moteur physique
 * que tu utiliseras pour le flipper.
 *
 * Tu as deja vu Cannon.js dans ton ThreeJS Journey. Rapier est
 * plus performant (ecrit en Rust, compile en WASM), plus precis,
 * et mieux integre avec R3F.
 *
 * L'idee centrale : tu entoures tes meshes avec des composants
 * physiques (<RigidBody>) qui gerent la simulation.
 * Le mesh suit automatiquement le body physique.
 *
 * ---------------------------------------------------------------
 * A TOI DE JOUER :
 * ---------------------------------------------------------------
 *
 * 1. Importe Physics et RigidBody :
 *    import { Physics, RigidBody } from '@react-three/rapier'
 *
 * 2. Entoure tout le contenu de ton Canvas avec <Physics> :
 *    <Canvas>
 *      <Physics>
 *        {/* tes objets ici * /}
 *      </Physics>
 *    </Canvas>
 *
 *    C'est comme creer le "world" en Cannon.js,
 *    la gravite est configuree par defaut a [0, -9.81, 0].
 *
 * 3. Cree un cube dynamique qui tombe :
 *    <RigidBody>
 *      <mesh>
 *        <boxGeometry />
 *        <meshStandardMaterial color="orange" />
 *      </mesh>
 *    </RigidBody>
 *
 *    Le RigidBody est "dynamic" par defaut — il est affecte
 *    par la gravite et les collisions.
 *
 * 4. Cree un sol fixe pour que le cube ne tombe pas a l'infini :
 *    <RigidBody type="fixed">
 *      <mesh rotation={[-Math.PI / 2, 0, 0]}>
 *        <planeGeometry args={[20, 20]} />
 *        <meshStandardMaterial color="#444" />
 *      </mesh>
 *    </RigidBody>
 *
 *    type="fixed" = le body ne bouge jamais (equivalent de mass=0
 *    en Cannon.js).
 *
 * 5. Ajoute la prop "debug" au composant <Physics> pour voir
 *    les colliders (les formes invisibles utilisees pour la physique) :
 *    <Physics debug>
 *
 * 6. Positionne le cube en hauteur pour qu'il tombe sur le sol :
 *    <RigidBody position={[0, 5, 0]}>
 *
 * 7. Bonus : ajoute plusieurs objets dynamiques a des positions
 *    et hauteurs differentes pour les voir tomber et se percuter.
 *
 * Indices :
 * - La position se met sur le RigidBody, PAS sur le mesh
 *   (le mesh est enfant du body, sa position est relative au body)
 * - Rapier genere automatiquement un collider qui correspond
 *   a la forme du mesh enfant (cuboid pour box, ball pour sphere, etc.)
 * - type="fixed" = immobile, type="dynamic" = affecte par la physique,
 *   type="kinematicPosition" = tu controles la position manuellement
 */

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Physics, RigidBody } from '@react-three/rapier'

const positions: [number, number, number][] = [
    [1, 7, 1],
    [0.2, 7, 0],
    [0.2, 7, 0.3],
    [0.1, 9, 0.4],
    [0.0, 8, 0.2],
    [0.0, 8, 0.2],
    [0.2, 9, 0.7],
]

export default function Exercice6() {
    return (
        <div style={{ width: '100%', height: '100vh' }}>
            <Canvas camera={{ position: [5, 5, 5], fov: 75 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={1} />
                <OrbitControls />

                <Physics debug>
                    <RigidBody position={[0, 5, 0]}>
                        <mesh>
                            <boxGeometry />
                            <meshStandardMaterial color="orange" />
                        </mesh>
                    </RigidBody>

                    {positions.map((position, i) => (
                        <RigidBody position={position} colliders="ball" key={i}>
                            <mesh>
                                <sphereGeometry args={[0.2]} />
                                <meshStandardMaterial color="blue" />
                            </mesh>
                        </RigidBody>
                    ))}

                    <RigidBody type="fixed" rotation={[-Math.PI / 2, 0, 0]}>
                        <mesh>
                            <planeGeometry args={[10, 10]} />
                            <meshStandardMaterial color="#444" />
                        </mesh>
                    </RigidBody>
                </Physics>
            </Canvas>
        </div>
    )
}
