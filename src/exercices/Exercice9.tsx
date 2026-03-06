/**
 * EXERCICE 9 — Plan Incline et Bille (pre-flipper)
 *
 * Objectif : Construire une rampe inclinee ou une bille roule,
 * rebondit contre des murs, et peut etre relancee.
 * C'est la base de la table de flipper.
 *
 * ---------------------------------------------------------------
 * A TOI DE JOUER :
 * ---------------------------------------------------------------
 *
 * 1. Cree un "plateau" incline :
 *    Un plan ou un box fin, legerement penche sur un axe.
 *
 *    <RigidBody type="fixed" rotation={[-0.15, 0, 0]}>
 *      <mesh>
 *        <boxGeometry args={[8, 0.2, 14]} />
 *        <meshStandardMaterial color="#2a5c3f" />
 *      </mesh>
 *    </RigidBody>
 *
 *    L'inclinaison fait que la bille va naturellement rouler
 *    vers le bas — comme une vraie table de flipper.
 *
 * 2. Ajoute des murs lateraux pour empecher la bille de sortir :
 *    - Mur gauche : position={[-4, 0.5, 0]}
 *    - Mur droit : position={[4, 0.5, 0]}
 *    - Mur du fond : position={[0, 0.5, -7]}
 *    Utilise des RigidBody type="fixed" avec des box tres fins.
 *
 * 3. Ajoute une bille dynamique en haut du plateau :
 *    <RigidBody position={[0, 2, -5]} restitution={0.5}>
 *      <mesh>
 *        <sphereGeometry args={[0.3, 32, 32]} />
 *        <meshStandardMaterial color="silver" metalness={0.9} roughness={0.1} />
 *      </mesh>
 *    </RigidBody>
 *
 * 4. Ajoute un "trou de sortie" en bas avec un sensor :
 *    Quand la bille tombe en bas, le sensor detecte et reset la bille.
 *
 *    <CuboidCollider
 *      position={[0, -1, 7]}
 *      args={[4, 1, 1]}
 *      sensor
 *      onIntersectionEnter={() => resetBall()}
 *    />
 *
 * 5. Ajoute quelques obstacles ronds (bumpers) sur le plateau :
 *    Des cylindres fixes qui font rebondir la bille.
 *    <RigidBody type="fixed" restitution={1.5}>
 *      <mesh>
 *        <cylinderGeometry args={[0.4, 0.4, 0.5, 32]} />
 *        <meshStandardMaterial color="red" />
 *      </mesh>
 *    </RigidBody>
 *
 *    restitution > 1 = la bille repart plus vite qu'elle n'est arrivee
 *    (pas realiste mais fun, classique dans les flippers)
 *
 * 6. Bonus : ajoute un "lanceur" en bas a droite :
 *    Un body kinematic que tu controles avec la touche Espace.
 *    Quand tu appuies, il monte et pousse la bille vers le haut.
 *
 * Indices :
 * - La rotation s'applique sur le RigidBody parent, tous les enfants suivent
 * - Pour le lanceur, type="kinematicPosition" + setNextKinematicTranslation()
 *   dans un useFrame
 * - Pense a grouper les murs dans un seul RigidBody fixed avec
 *   plusieurs CuboidCollider enfants (plus performant)
 */

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Physics } from '@react-three/rapier'

export default function Exercice9() {
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <Canvas camera={{ position: [0, 12, 10], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
        <OrbitControls />
        <Physics debug gravity={[0, -9.81, 0]}>
          <>{/* Ton plateau, murs, bille et obstacles ici */}</>
        </Physics>
      </Canvas>
    </div>
  )
}
