/**
 * EXERCICE 10 — Mecaniques de Flipper
 *
 * Objectif : Assembler tout ce que tu as appris pour creer
 * un mini-flipper jouable. C'est la passerelle vers ton vrai
 * projet Flipper avec ton equipe.
 *
 * ---------------------------------------------------------------
 * A TOI DE JOUER :
 * ---------------------------------------------------------------
 *
 * 1. FLIPPERS (les palettes) :
 *    Les flippers sont des bodies kinematiques que tu fais pivoter
 *    avec le clavier.
 *
 *    Cree un composant <Flipper /> qui :
 *    - Utilise un RigidBody type="kinematicPosition"
 *    - A une forme allongee (boxGeometry args={[1.5, 0.2, 0.4]})
 *    - Pivote autour d'un point fixe quand une touche est enfoncee
 *
 *    Pour le pivotement, dans useFrame :
 *    a) Track si la touche est enfoncee (ex: ShiftLeft pour le flipper gauche,
 *       ShiftRight pour le droit)
 *    b) Interpole l'angle entre la position repos et la position activee
 *    c) Utilise setNextKinematicRotation() avec un Quaternion :
 *
 *       import * as THREE from 'three'
 *       const euler = new THREE.Euler(0, angle, 0)
 *       const quaternion = new THREE.Quaternion().setFromEuler(euler)
 *       rigidBodyRef.current?.setNextKinematicRotation(quaternion)
 *
 *    Le flipper gauche pivote de -0.5 rad a +0.5 rad
 *    Le flipper droit pivote de +0.5 rad a -0.5 rad
 *
 * 2. LANCEUR (spring plunger) :
 *    - Un body kinematic en bas a droite
 *    - Tant que la touche Espace est enfoncee, il recule (charge)
 *    - Quand on relache, il avance d'un coup et pousse la bille
 *    - Utilise setNextKinematicTranslation() pour le deplacer
 *
 * 3. BUMPERS :
 *    Reprends les bumpers de l'exercice 9 mais ajoute :
 *    - Un feedback visuel (changement de couleur au contact)
 *    - Un son ou une animation de scale via onCollisionEnter
 *    - Une restitution elevee (1.2 - 1.5)
 *
 * 4. SCORING :
 *    - Ajoute des sensors a des endroits strategiques
 *    - Chaque passage dans un sensor = points
 *    - Affiche le score en overlay HTML au-dessus du Canvas :
 *
 *      <div style={{ position: 'absolute', top: 20, left: 20, color: 'white' }}>
 *        Score: {score}
 *      </div>
 *      <Canvas>...</Canvas>
 *
 *    Pour partager le state entre le HTML et le Canvas,
 *    utilise un store Zustand (tu connais deja).
 *
 * 5. ZONE DE PERTE :
 *    - Un sensor en bas du plateau
 *    - Quand la bille le traverse -> perte de vie / reset
 *
 * 6. Bonus avance :
 *    - Ajoute des rampes (plans inclines supplementaires)
 *    - Ajoute un systeme de vies (3 vies, game over)
 *    - Ajoute des cibles tombantes (bodies qui passent en sensor
 *      quand touchees, revelant un bonus)
 *
 * Indices :
 * - Les flippers DOIVENT etre kinematicPosition, pas dynamic
 *   (tu controles leur rotation, pas la physique)
 * - Pour le pivot : le point de pivot est la position du RigidBody,
 *   decale le mesh enfant pour que l'extremite soit au centre :
 *   <mesh position={[0.6, 0, 0]}> (decalage de la moitie de la longueur)
 * - THREE.MathUtils.lerp(current, target, 0.2) est parfait pour
 *   lisser le mouvement du flipper
 * - N'oublie pas type="kinematicPosition" pour le lanceur aussi
 */

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Physics } from '@react-three/rapier'

export default function Exercice10() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      {/* Overlay HTML pour le score */}
      <Canvas camera={{ position: [0, 15, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
        <OrbitControls />
        <Physics debug gravity={[0, -9.81, 0]}>
          <>{/* Ton flipper complet ici */}</>
        </Physics>
      </Canvas>
    </div>
  )
}
