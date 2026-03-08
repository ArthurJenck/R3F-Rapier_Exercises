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

import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import {
    CuboidCollider,
    Physics,
    RapierRigidBody,
    RigidBody,
} from '@react-three/rapier'
import { useControls } from 'leva'
import { useCallback, useEffect, useRef } from 'react'
import * as THREE from 'three'
import { create } from 'zustand'

interface GameStore {
    score: number
    lives: number
    gameOver: boolean
    addScore: (points: number) => void
    loseLife: () => void
    reset: () => void
}

const useGameStore = create<GameStore>((set) => ({
    score: 0,
    lives: 3,
    gameOver: false,
    addScore: (points) => set((s) => ({ score: s.score + points })),
    loseLife: () =>
        set((s) => {
            const newLives = s.lives - 1
            return { lives: newLives, gameOver: newLives <= 0 }
        }),
    reset: () => set({ score: 0, lives: 3, gameOver: false }),
}))

const BUMPER_POSITIONS: [number, number, number][] = [
    [1.5, 0.5, -2],
    [-1.5, 0.5, -1],
    [0.5, 0.5, 1],
    [-1, 0.5, 3],
]

const BUMPER_POINTS = [100, 100, 150, 150]

const Flipper = ({
    position,
    side,
    keyCode,
}: {
    position: [number, number, number]
    side: 'left' | 'right'
    keyCode: string
}) => {
    const ref = useRef<RapierRigidBody>(null)
    const isPressed = useRef(false)
    const currentAngle = useRef(side === 'left' ? 0.5 : -0.5)

    const restAngle = side === 'left' ? -0.5 : 0.5
    const activeAngle = side === 'left' ? 0.5 : -0.5
    const meshOffsetX = side === 'left' ? 0.6 : -0.6

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.code === keyCode) isPressed.current = true
        }
        const onKeyUp = (e: KeyboardEvent) => {
            if (e.code === keyCode) isPressed.current = false
        }
        window.addEventListener('keydown', onKeyDown)
        window.addEventListener('keyup', onKeyUp)
        return () => {
            window.removeEventListener('keydown', onKeyDown)
            window.removeEventListener('keyup', onKeyUp)
        }
    }, [keyCode])

    useFrame(() => {
        if (!ref.current) return

        const target = isPressed.current ? activeAngle : restAngle
        currentAngle.current = THREE.MathUtils.lerp(
            currentAngle.current,
            target,
            0.3
        )

        const quaternion = new THREE.Quaternion().setFromEuler(
            new THREE.Euler(0, currentAngle.current, 0)
        )
        ref.current.setNextKinematicRotation(quaternion)
    })

    return (
        <RigidBody
            ref={ref}
            type="kinematicPosition"
            position={position}
            restitution={0.8}
        >
            <mesh position={[meshOffsetX, 0, 0]}>
                <boxGeometry args={[1.5, 0.3, 0.4]} />
                <meshStandardMaterial color="#4488ff" />
            </mesh>
        </RigidBody>
    )
}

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

const Bumper = ({
    position,
    points,
}: {
    position: [number, number, number]
    points: number
}) => {
    const meshRef = useRef<THREE.Mesh>(null)
    const matRef = useRef<THREE.MeshStandardMaterial>(null)
    const flashTimer = useRef(0)
    const addScore = useGameStore((s) => s.addScore)

    useFrame((_, delta) => {
        if (!meshRef.current || !matRef.current) return

        if (flashTimer.current > 0) {
            flashTimer.current -= delta
            const scale = 1 + flashTimer.current * 2
            meshRef.current.scale.setScalar(scale)
            matRef.current.color.set('#ff4444')
            matRef.current.emissive.set('#ff0000')
            matRef.current.emissiveIntensity = 0.5
        } else {
            meshRef.current.scale.setScalar(1)
            matRef.current.color.set('#cc0000')
            matRef.current.emissive.set('#000000')
            matRef.current.emissiveIntensity = 0
        }
    })

    const handleCollision = useCallback(() => {
        addScore(points)
        flashTimer.current = 0.15
    }, [addScore, points])

    return (
        <RigidBody
            type="fixed"
            position={position}
            restitution={1.5}
            colliders="hull"
            onCollisionEnter={handleCollision}
        >
            <mesh ref={meshRef}>
                <cylinderGeometry args={[0.5, 0.5, 0.8, 32]} />
                <meshStandardMaterial ref={matRef} color="#cc0000" />
            </mesh>
        </RigidBody>
    )
}

const Ball = ({
    ballRef,
}: {
    ballRef: React.RefObject<RapierRigidBody | null>
}) => {
    useFrame(() => {
        if (!ballRef.current) return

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
            restitution={0.6}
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

const ScoreSensors = () => {
    const addScore = useGameStore((s) => s.addScore)

    return (
        <>
            <RigidBody type="fixed" colliders={false}>
                <CuboidCollider
                    args={[0.5, 0.5, 0.1]}
                    position={[-2.5, 0.5, -4]}
                    sensor
                    onIntersectionEnter={() => addScore(50)}
                />
            </RigidBody>
            <RigidBody type="fixed" colliders={false}>
                <CuboidCollider
                    args={[0.5, 0.5, 0.1]}
                    position={[2.5, 0.5, -4]}
                    sensor
                    onIntersectionEnter={() => addScore(50)}
                />
            </RigidBody>
        </>
    )
}

export default function Exercice10() {
    const ballRef = useRef<RapierRigidBody>(null)
    const { score, lives, gameOver } = useGameStore()
    const loseLife = useGameStore((s) => s.loseLife)
    const resetGame = useGameStore((s) => s.reset)

    const resetBall = useCallback(() => {
        ballRef.current?.setTranslation({ x: 0, y: 1, z: -5 }, true)
        ballRef.current?.setLinvel({ x: 0, y: 0, z: 0 }, true)
        ballRef.current?.setAngvel({ x: 0, y: 0, z: 0 }, true)
    }, [])

    const handleLoss = useCallback(() => {
        loseLife()
        resetBall()
    }, [loseLife, resetBall])

    const handleRestart = useCallback(() => {
        resetGame()
        resetBall()
    }, [resetGame, resetBall])

    const { gravityY, gravityZ } = useControls({
        gravityY: { value: -2, min: -10, max: 0, step: 0.1 },
        gravityZ: { value: 8, min: 0, max: 20, step: 0.1 },
    })

    return (
        <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
            <div
                style={{
                    position: 'absolute',
                    top: 20,
                    left: 20,
                    color: 'white',
                    fontFamily: 'monospace',
                    fontSize: 20,
                    zIndex: 1,
                    userSelect: 'none',
                }}
            >
                <div>Score: {score}</div>
                <div>
                    Lives: {'●'.repeat(lives)}
                    {'○'.repeat(3 - lives)}
                </div>
                {gameOver && (
                    <div style={{ marginTop: 10 }}>
                        <div style={{ color: '#ff4444', fontSize: 28 }}>
                            GAME OVER
                        </div>
                        <button
                            onClick={handleRestart}
                            style={{
                                marginTop: 8,
                                padding: '6px 16px',
                                fontSize: 16,
                                cursor: 'pointer',
                            }}
                        >
                            Restart
                        </button>
                    </div>
                )}
            </div>

            <div
                style={{
                    position: 'absolute',
                    bottom: 20,
                    left: 20,
                    color: 'white',
                    fontFamily: 'monospace',
                    fontSize: 14,
                    zIndex: 1,
                    opacity: 0.6,
                    userSelect: 'none',
                }}
            >
                <div>Shift gauche / droit : flippers</div>
                <div>Espace : lanceur</div>
            </div>

            <Canvas camera={{ position: [0, 15, 12], fov: 60 }}>
                <ambientLight intensity={0.5} />
                <directionalLight
                    position={[5, 10, 5]}
                    intensity={1}
                    castShadow
                />
                <OrbitControls makeDefault />

                <Physics debug gravity={[0, gravityY, gravityZ]}>
                    <Ball ballRef={ballRef} />

                    <Flipper
                        position={[-1.5, 0.3, 5.5]}
                        side="left"
                        keyCode="ShiftLeft"
                    />
                    <Flipper
                        position={[1.5, 0.3, 5.5]}
                        side="right"
                        keyCode="ShiftRight"
                    />

                    <Plunger />

                    {BUMPER_POSITIONS.map((pos, i) => (
                        <Bumper
                            key={i}
                            position={pos}
                            points={BUMPER_POINTS[i]}
                        />
                    ))}

                    <ScoreSensors />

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

                    {/* Zone de perte */}
                    <RigidBody type="fixed" colliders={false}>
                        <CuboidCollider
                            args={[4, 1, 0.5]}
                            position={[0, 0.5, 7.5]}
                            sensor
                            onIntersectionEnter={handleLoss}
                        />
                    </RigidBody>

                    {/* Sol */}
                    <RigidBody type="fixed">
                        <mesh>
                            <boxGeometry args={[8, 0.2, 14]} />
                            <meshStandardMaterial color="#1a3a25" />
                        </mesh>
                    </RigidBody>
                </Physics>
            </Canvas>
        </div>
    )
}
