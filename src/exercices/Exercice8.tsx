/**
 * EXERCICE 8 — Forces et Impulsions
 *
 * Objectif : Apprendre a appliquer des forces et des impulsions
 * aux rigid bodies via les refs. C'est la base pour le flipper :
 * les flippers appliquent une impulsion a la bille.
 *
 * Force vs Impulsion :
 * - Force = poussee continue (comme la gravite, le vent)
 * - Impulsion = coup instantane (comme un flip, un tir)
 *
 * ---------------------------------------------------------------
 * A TOI DE JOUER :
 * ---------------------------------------------------------------
 *
 * 1. Cree une sphere dynamique et obtiens une ref vers son RigidBody :
 *
 *    import { RigidBody } from '@react-three/rapier'
 *    import type { RapierRigidBody } from '@react-three/rapier'
 *
 *    const ballRef = useRef<RapierRigidBody>(null)
 *
 *    <RigidBody ref={ballRef} position={[0, 2, 0]}>
 *      <mesh>
 *        <sphereGeometry args={[0.5, 32, 32]} />
 *        <meshStandardMaterial color="crimson" />
 *      </mesh>
 *    </RigidBody>
 *
 * 2. Ajoute un event listener clavier pour appliquer une impulsion
 *    quand on appuie sur Espace :
 *
 *    import { useEffect } from 'react'
 *
 *    useEffect(() => {
 *      const handler = (e: KeyboardEvent) => {
 *        if (e.code === 'Space') {
 *          ballRef.current?.applyImpulse({ x: 0, y: 5, z: 0 }, true)
 *        }
 *      }
 *      window.addEventListener('keydown', handler)
 *      return () => window.removeEventListener('keydown', handler)
 *    }, [])
 *
 *    Le 2e argument "true" reveille le body s'il est endormi.
 *
 * 3. Ajoute d'autres touches pour pousser la bille dans differentes
 *    directions :
 *    - ArrowUp    -> { x: 0, y: 0, z: -3 }
 *    - ArrowDown  -> { x: 0, y: 0, z: 3 }
 *    - ArrowLeft  -> { x: -3, y: 0, z: 0 }
 *    - ArrowRight -> { x: 3, y: 0, z: 0 }
 *
 * 4. Essaie aussi applyTorqueImpulse pour faire tourner la bille :
 *    ballRef.current?.applyTorqueImpulse({ x: 0, y: 1, z: 0 }, true)
 *
 * 5. Ajoute un bouton "Reset" dans l'interface qui remet la bille
 *    a sa position initiale :
 *    ballRef.current?.setTranslation({ x: 0, y: 2, z: 0 }, true)
 *    ballRef.current?.setLinvel({ x: 0, y: 0, z: 0 }, true)
 *    ballRef.current?.setAngvel({ x: 0, y: 0, z: 0 }, true)
 *
 *    setLinvel = set linear velocity (vitesse lineaire)
 *    setAngvel = set angular velocity (vitesse angulaire)
 *
 * 6. Bonus : utilise useFrame pour appliquer une force CONTINUE
 *    tant qu'une touche est enfoncee (pas juste au keydown).
 *    Tu peux tracker les touches enfoncees avec un Set<string>.
 *
 * Indices :
 * - applyImpulse = instantane, applyForce = continue (a appeler chaque frame)
 * - Les vecteurs sont des objets { x, y, z }, pas des tableaux
 * - Le "reset" HTML peut etre en dehors du Canvas, dans la div parente
 * - Pour le bouton reset, la ref peut etre partagee via un state lifted up
 *   ou via useImperativeHandle (mais le plus simple = composant frere + callback)
 */

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Physics } from '@react-three/rapier'

export default function Exercice8() {
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <Canvas camera={{ position: [8, 8, 8], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <OrbitControls />
        <Physics debug>
          <>{/* Ta bille controlable ici */}</>
        </Physics>
      </Canvas>
    </div>
  )
}
