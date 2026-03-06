/**
 * EXERCICE 7 — Colliders et Types de Corps
 *
 * Objectif : Maitriser les differents types de colliders Rapier
 * et comprendre les events de collision.
 *
 * Rapier genere des colliders automatiquement ("auto colliders"),
 * mais tu peux aussi les definir manuellement pour plus de controle.
 *
 * ---------------------------------------------------------------
 * A TOI DE JOUER :
 * ---------------------------------------------------------------
 *
 * 1. Desactive les colliders automatiques sur un RigidBody
 *    et ajoute-les manuellement :
 *
 *    import { RigidBody, CuboidCollider, BallCollider } from '@react-three/rapier'
 *
 *    <RigidBody colliders={false}>
 *      <CuboidCollider args={[0.5, 0.5, 0.5]} />
 *      <mesh>
 *        <boxGeometry />
 *        <meshStandardMaterial color="orange" />
 *      </mesh>
 *    </RigidBody>
 *
 *    Les args de CuboidCollider sont des DEMI-TAILLES (half extents) :
 *    args={[0.5, 0.5, 0.5]} = un cube de 1x1x1
 *
 * 2. Cree une sphere avec un BallCollider :
 *    <BallCollider args={[1]} />  // args = [rayon]
 *
 * 3. Active le mode debug (<Physics debug>) et compare
 *    les colliders auto vs manuels. Essaie de donner un collider
 *    plus gros que le mesh visuel pour voir la difference.
 *
 * 4. Ajoute des evenements de collision :
 *    <RigidBody
 *      onCollisionEnter={(e) => {
 *        console.log('Collision avec:', e.other.rigidBodyObject?.name)
 *      }}
 *      onCollisionExit={(e) => {
 *        console.log('Fin de collision')
 *      }}
 *    >
 *
 *    Donne des noms a tes meshes pour les identifier :
 *    <mesh name="cube-orange">
 *
 * 5. Decouvre les proprietes physiques des rigid bodies :
 *    <RigidBody
 *      restitution={1}       // rebond (0 = aucun, 1 = parfait)
 *      friction={0.5}        // friction (0 = glace, 1 = caoutchouc)
 *      linearDamping={0.5}   // resistance au mouvement lineaire
 *      angularDamping={0.5}  // resistance a la rotation
 *    >
 *
 *    Cree 3 spheres avec differents niveaux de restitution
 *    et fais-les tomber sur le sol pour comparer les rebonds.
 *
 * 6. Bonus : cree un "capteur" (sensor) — un collider qui detecte
 *    les objets qui passent a travers sans les bloquer :
 *    <CuboidCollider args={[2, 2, 2]} sensor
 *      onIntersectionEnter={(e) => console.log('Objet entre dans la zone')}
 *    />
 *    C'est utile pour un flipper (detecter quand la bille passe
 *    par un point de scoring).
 *
 * Indices :
 * - Colliders dispo : CuboidCollider, BallCollider, CapsuleCollider,
 *   ConeCollider, CylinderCollider, ConvexHullCollider, TrimeshCollider
 * - colliders="hull" sur RigidBody = auto-collider convex hull
 *   (utile pour les formes complexes)
 * - Les events de collision te donnent acces a e.other (l'autre body)
 */

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import {
    BallCollider,
    CuboidCollider,
    Physics,
    RigidBody,
} from '@react-three/rapier'

export default function Exercice7() {
    return (
        <div style={{ width: '100%', height: '100vh' }}>
            <Canvas camera={{ position: [8, 8, 8], fov: 75 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={1} />
                <OrbitControls />

                <Physics debug>
                    <RigidBody
                        colliders={false}
                        onCollisionEnter={(e) =>
                            console.log(
                                'Collision avec ',
                                e.other.colliderObject
                            )
                        }
                        onCollisionExit={() => console.log('Fin de collision')}
                    >
                        <CuboidCollider args={[0.5, 0.5, 0.5]} />
                        <mesh name="orange-cube">
                            <boxGeometry />
                            <meshStandardMaterial color="orange" />
                        </mesh>
                    </RigidBody>

                    <RigidBody
                        colliders={false}
                        restitution={1}
                        friction={0.5}
                        linearDamping={0.5}
                        angularDamping={0.5}
                    >
                        <BallCollider args={[1]} />
                        <mesh name="blue-sphere">
                            <sphereGeometry />
                            <meshStandardMaterial color="blue" />
                        </mesh>
                    </RigidBody>

                    <RigidBody
                        colliders={false}
                        restitution={0.5}
                        friction={0.5}
                        linearDamping={0.5}
                        angularDamping={0.5}
                    >
                        <BallCollider args={[1]} />
                        <mesh name="blue-sphere">
                            <sphereGeometry />
                            <meshStandardMaterial color="blue" />
                        </mesh>
                    </RigidBody>

                    <RigidBody
                        colliders={false}
                        restitution={0}
                        friction={0.5}
                        linearDamping={0.5}
                        angularDamping={0.5}
                    >
                        <BallCollider args={[1]} />
                        <mesh name="blue-sphere">
                            <sphereGeometry />
                            <meshStandardMaterial color="blue" />
                        </mesh>
                    </RigidBody>

                    <RigidBody type="fixed">
                        <CuboidCollider
                            args={[1, 1, 1]}
                            position={[3, -4, 0]}
                            sensor
                            onIntersectionEnter={() =>
                                console.log('Objet entré dans la zone')
                            }
                        />
                    </RigidBody>

                    <RigidBody
                        rotation={[-Math.PI / 2, 0, 0]}
                        position={[0, -5, 0]}
                        type="fixed"
                    >
                        <mesh>
                            <planeGeometry args={[20, 20]} />
                            <meshStandardMaterial />
                        </mesh>
                    </RigidBody>
                </Physics>
            </Canvas>
        </div>
    )
}
