/**
 * EXERCICE 3 — Animations avec useFrame
 *
 * Objectif : Comprendre le hook useFrame, le remplacement R3F
 * de ta boucle requestAnimationFrame / tick().
 *
 * En Three.js vanilla :
 *   const clock = new THREE.Clock()
 *   const tick = () => {
 *     const elapsedTime = clock.getElapsedTime()
 *     mesh.rotation.y = elapsedTime
 *     renderer.render(scene, camera)
 *     requestAnimationFrame(tick)
 *   }
 *
 * En R3F, useFrame te donne acces au state (clock, camera, etc.)
 * et est appele a chaque frame automatiquement.
 *
 * ---------------------------------------------------------------
 * A TOI DE JOUER :
 * ---------------------------------------------------------------
 *
 * 1. Cree un composant <SpinningBox /> separe (dans ce meme fichier).
 *    C'est une bonne pratique R3F : chaque objet animee = un composant.
 *
 * 2. Dans SpinningBox, utilise useRef pour obtenir une reference
 *    vers le mesh :
 *    import { useRef } from 'react'
 *    import { useFrame } from '@react-three/fiber'
 *    import type { Mesh } from 'three'
 *
 *    const meshRef = useRef<Mesh>(null)
 *    <mesh ref={meshRef}>
 *
 * 3. Utilise useFrame pour animer la rotation :
 *    useFrame((state, delta) => {
 *      if (!meshRef.current) return
 *      meshRef.current.rotation.y += delta
 *    })
 *
 *    IMPORTANT : utilise "delta" (temps entre 2 frames) pour que
 *    l'animation soit fluide quelle que soit le framerate.
 *    Tu fais deja ca dans tes projets Three.js !
 *
 * 4. Ajoute un deuxieme objet <FloatingBall /> qui flotte
 *    de haut en bas avec un mouvement sinusoidal :
 *    meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 2
 *
 *    "state.clock" est l'equivalent de ton new THREE.Clock().
 *
 * 5. Bonus : fais en sorte que le cube change de couleur
 *    progressivement. Tu peux acceder au material via :
 *    const materialRef = useRef<MeshStandardMaterial>(null)
 *    <meshStandardMaterial ref={materialRef} />
 *    Puis modifier materialRef.current.color dans useFrame.
 *
 * Indices :
 * - useFrame ne peut etre utilise QUE dans un composant enfant
 *   du Canvas, pas dans le composant qui rend le Canvas lui-meme
 * - state.clock.elapsedTime = temps total ecoule
 * - delta = temps depuis la derniere frame (~0.016 a 60fps)
 */

import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Mesh, MeshStandardMaterial } from 'three'

const SpinningBox = () => {
    const meshRef = useRef<Mesh>(null)
    const materialRef = useRef<MeshStandardMaterial>(null)

    useFrame((state, delta) => {
        if (!meshRef.current) return
        meshRef.current.rotation.y += delta

        if (!materialRef.current) return
        const hue = (state.clock.elapsedTime * 0.05) % 1
        materialRef.current.color.setHSL(hue, 1, 0.5)
    })

    return (
        <mesh ref={meshRef} position={[-1.5, 0, 0]}>
            <boxGeometry />
            <meshStandardMaterial ref={materialRef} />
        </mesh>
    )
}

const FloatingBall = () => {
    const meshRef = useRef<Mesh>(null)

    useFrame((state) => {
        if (!meshRef.current) return

        meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 5
    })

    return (
        <mesh ref={meshRef} position={[1.5, 0, 0]}>
            <sphereGeometry args={[0.7, 32, 32]} />
            <meshStandardMaterial metalness={1} roughness={0.3} />
        </mesh>
    )
}

export default function Exercice3() {
    return (
        <div style={{ width: '100%', height: '100vh' }}>
            <Canvas camera={{ position: [5, 5, 5], fov: 75 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={1} />

                <SpinningBox />
                <FloatingBall />
            </Canvas>
        </div>
    )
}
