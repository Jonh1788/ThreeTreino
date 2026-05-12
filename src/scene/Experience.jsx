import { useFrame } from "@react-three/fiber"
import { useRef } from "react"
import { getKeys, useKeyboard } from "../system/useKeyboard"
import { Vector3 } from "three"

function len2D(x, z) {
    return Math.sqrt(Math.pow(x, 2) + Math.pow(z, 2))
}

function normalize2D(x, z) {
    const len = len2D(x, z)

    if (len === 0) return { x: 0, z: 0 }

    return {
        x: x / len,
        z: z / len
    }
}


export default function Experience() {

    useKeyboard()
    const ref = useRef()
    const sunRef = useRef()
    const boxRef = useRef()
    const orbitRef = useRef()

    const velocityY = useRef(0)
    const velocity = useRef(new Vector3())
    const gravity = -9.81
    const radius = 8
    const speed = 0.5

    const floorY = 0
    const boxHalfHeight = 0.2


    useFrame(({ clock }, delta) => {
        const keys = getKeys()

        let inputX = 0
        let inputZ = 0

        if (keys.w) inputZ -= 1
        if (keys.s) inputZ += 1
        if (keys.a) inputX -= 1
        if (keys.d) inputX += 1

        const direction = normalize2D(inputX, inputZ)

        const acceleration = 10
        const drag = 4

        // acelera
        velocity.current.x += direction.x * acceleration * delta
        velocity.current.z += direction.z * acceleration * delta

        // arrasto/desaceleração
        velocity.current.x -= velocity.current.x * drag * delta
        velocity.current.z -= velocity.current.z * drag * delta

        // aplica movimento
        boxRef.current.position.x += velocity.current.x * delta
        boxRef.current.position.z += velocity.current.z * delta

        orbitRef.current.rotation.y += delta * 2

        const t = clock.getElapsedTime() * speed

        const sunY = Math.sin(t) * radius
        const sunZ = Math.cos(t) * radius

        ref.current.position.set(0, sunY, sunZ)
        sunRef.current.position.set(0, sunY, sunZ)

        // 1. gravidade acelera a velocidade
        velocityY.current += gravity * delta

        // 2. velocidade move a box
        boxRef.current.position.y += velocityY.current * delta

        // 3. colisão simples com o chão
        const minBoxY = floorY + boxHalfHeight

        if (boxRef.current.position.y <= minBoxY) {
            boxRef.current.position.y = minBoxY
            velocityY.current *= -0.5
        }
    })

    return (
        <>
            <mesh ref={ref}>
                <sphereGeometry args={[0.2]} />
                <meshStandardMaterial
                    color="#c51212"
                    emissive="#c51212"
                    emissiveIntensity={2}
                />
            </mesh>

            <mesh rotation-x={-Math.PI / 2} receiveShadow castShadow>
                <planeGeometry args={[10, 10]} />
                <meshStandardMaterial color="#8debad" />
            </mesh>

            <ambientLight intensity={0.25} />

            <directionalLight
                ref={sunRef}
                intensity={1}
                castShadow
            />

            <group ref={boxRef} position={[0, 4, 0]}>
                <mesh receiveShadow castShadow>
                    <capsuleGeometry args={[0.1, 0.2]} />
                    <meshStandardMaterial color="#0ecab1" />
                </mesh>


                <mesh position={[0, 0.08, -0.09]} receiveShadow castShadow>
                    <boxGeometry args={[0.16, 0.06, 0.06]} />
                    <meshStandardMaterial color="#111111" />
                </mesh>


                   <group ref={orbitRef}>
                    <mesh position={[0.35, 0.1, 0]} receiveShadow castShadow>
                        <boxGeometry args={[0.08, 0.08, 0.08]} />
                        <meshStandardMaterial color="orange" />
                    </mesh>

                    <mesh position={[-0.35, 0.1, 0]} receiveShadow castShadow>
                        <boxGeometry args={[0.08, 0.08, 0.08]} />
                        <meshStandardMaterial color="hotpink" />
                    </mesh>

                </group>
            </group>
        </>
    )
}