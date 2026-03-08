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

import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import {
    CuboidCollider,
    Physics,
    RapierRigidBody,
    RigidBody,
} from '@react-three/rapier'
import { useControls } from 'leva'
import { useCallback, useEffect, useRef, type RefObject } from 'react'

const bumperPositions: [number, number, number][] = [
    [1.5, 0.5, -2],
    [-2, 0.5, -1],
    [0.5, 0.5, 1],
    [-1.5, 0.5, 3],
]

const Plunger = () => {
    const plungerRef = useRef<RapierRigidBody>(null)
    const isCharging = useRef(false)
    const chargeAmount = useRef(0)

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.code === 'Space' && !e.repeat) {
                isCharging.current = true
            }
        }
        const onKeyUp = (e: KeyboardEvent) => {
            if (e.code === 'Space') {
                isCharging.current = false
            }
        }
        window.addEventListener('keydown', onKeyDown)
        window.addEventListener('keyup', onKeyUp)
        return () => {
            window.removeEventListener('keydown', onKeyDown)
            window.removeEventListener('keyup', onKeyUp)
        }
    }, [])

    useFrame((_, delta) => {
        if (!plungerRef.current) return

        const baseZ = 6.5
        if (isCharging.current) {
            chargeAmount.current = Math.min(chargeAmount.current + delta * 3, 2)
        } else {
            chargeAmount.current = Math.max(
                chargeAmount.current - delta * 20,
                0
            )
        }

        plungerRef.current.setNextKinematicTranslation({
            x: 3.5,
            y: 0.5,
            z: baseZ + chargeAmount.current,
        })
    })

    return (
        <RigidBody
            ref={plungerRef}
            type="kinematicPosition"
            position={[3.5, 0.5, 6.5]}
        >
            <mesh>
                <boxGeometry args={[0.5, 0.5, 1]} />
                <meshStandardMaterial color="orange" />
            </mesh>
        </RigidBody>
    )
}

const Ball = ({ ballRef }: { ballRef: RefObject<RapierRigidBody | null> }) => {
    useFrame(() => {
        if (!ballRef?.current) return

        const vel = ballRef.current.linvel()
        const speed = Math.sqrt(vel.x ** 2 + vel.y ** 2 + vel.z ** 2)
        const maxSpeed = 15

        if (speed > maxSpeed) {
            const scale = maxSpeed / speed
            ballRef.current.setLinvel(
                {
                    x: vel.x * scale,
                    y: vel.y * scale,
                    z: vel.z * scale,
                },
                true
            )
        }
    })

    return (
        <RigidBody
            position={[0, 1, -5]}
            colliders="ball"
            ref={ballRef}
            restitution={1}
        >
            <mesh>
                <sphereGeometry args={[0.3, 32, 32]} />
                <meshStandardMaterial
                    color="silver"
                    metalness={0.7}
                    roughness={0.3}
                />
            </mesh>
        </RigidBody>
    )
}

export default function Exercice9() {
    const ballRef = useRef<RapierRigidBody>(null)

    const resetBall = useCallback(() => {
        ballRef.current?.setTranslation({ x: 0, y: 1, z: -5 }, true)
        ballRef.current?.setLinvel({ x: 0, y: 0, z: 0 }, true)
        ballRef.current?.setAngvel({ x: 0, y: 0, z: 0 }, true)
    }, [])

    const { gravityY, gravityZ } = useControls({
        gravityY: { value: -2, min: -10, max: 0, step: 0.1 },
        gravityZ: { value: 8, min: 0, max: 20, step: 0.1 },
    })

    return (
        <div style={{ width: '100%', height: '100vh' }}>
            <Canvas camera={{ position: [0, 15, 12], fov: 60 }}>
                <ambientLight intensity={0.5} />
                <directionalLight
                    position={[5, 10, 5]}
                    intensity={1}
                    castShadow
                />
                <OrbitControls makeDefault />

                <Physics debug gravity={[0, gravityY, gravityZ]}>
                    {/* Ball */}
                    <Ball ballRef={ballRef} />

                    {/* Bumpers */}
                    {bumperPositions.map((pos, i) => (
                        <RigidBody
                            type="fixed"
                            key={i}
                            position={pos}
                            restitution={3}
                            colliders="hull"
                        >
                            <mesh>
                                <cylinderGeometry args={[0.5, 0.5, 0.8, 32]} />
                                <meshStandardMaterial color="red" />
                            </mesh>
                        </RigidBody>
                    ))}

                    {/* Plunger */}
                    <Plunger />

                    {/* Murs */}
                    <RigidBody type="fixed" colliders={false}>
                        <CuboidCollider
                            args={[0.1, 1, 7]}
                            position={[-4, 0.5, 0]}
                        />
                        <mesh position={[-4, 0.5, 0]}>
                            <boxGeometry args={[0.2, 2, 14]} />
                            <meshStandardMaterial />
                        </mesh>

                        <CuboidCollider
                            args={[0.1, 1, 7]}
                            position={[4, 0.5, 0]}
                        />
                        <mesh position={[4, 0.5, 0]}>
                            <boxGeometry args={[0.2, 2, 14]} />
                            <meshStandardMaterial />
                        </mesh>

                        <CuboidCollider
                            args={[4.1, 1, 0.1]}
                            position={[0, 0.5, -7]}
                        />
                        <mesh position={[0, 0.5, -7]}>
                            <boxGeometry args={[8.2, 2, 0.2]} />
                            <meshStandardMaterial />
                        </mesh>
                    </RigidBody>

                    {/* Trou de reset */}
                    <RigidBody type="fixed" colliders={false}>
                        <CuboidCollider
                            args={[4, 1, 0.5]}
                            position={[0, 0.5, 7.5]}
                            sensor
                            onIntersectionEnter={resetBall}
                        />
                    </RigidBody>

                    {/* Sol */}
                    <RigidBody type="fixed">
                        <mesh>
                            <boxGeometry args={[8, 0.2, 14]} />
                            <meshStandardMaterial />
                        </mesh>
                    </RigidBody>
                </Physics>
            </Canvas>
        </div>
    )
}
