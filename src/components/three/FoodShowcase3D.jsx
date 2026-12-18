/* FoodShowcase3D - Scroll-triggered 3D food gallery with veg/non-veg filtering
 *
 * Features:
 * - 5 core 3D food models rotating simultaneously on page load
 * - Scroll progress (0.25-1.0) reveals additional food items from sides
 * - Veg/Non-Veg filter controls with real-time filtering
 * - Integration with food.js catalog (50-60 items)
 */

import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows, Html } from '@react-three/drei'
import * as THREE from 'three'
import { useDayNight } from '../../context/DayNightContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { initialFoodItems } from '../../data/food'
import {
  BurgerModel,
  PizzaModel,
  PastaModel,
  BiryaniModel,
  DessertModel,
} from './FoodModels'

const CORE_FOOD_CONFIGS = [
  { id: 19, name: 'Briosh Burger', imageType: 'burger' },
  { id: 20, name: 'Wood-Fired Pizza', imageType: 'pizza' },
  { id: 21, name: 'Artisanal Pasta', imageType: 'pasta' },
  { id: 10, name: 'Dum Biryani', imageType: 'biryani' },
  { id: 14, name: 'Gulab Jamun', imageType: 'dessert' },
]

const MODEL_MAP = {
  burger: BurgerModel,
  pizza: PizzaModel,
  pasta: PastaModel,
  biryani: BiryaniModel,
  dessert: DessertModel,
}

const progressRef = { current: 0 }

function FoodItemModel({ food, scrollProgress, isActive, reducedMotion, position, index, total }) {
  const groupRef = useRef(null)
  const modelKey = food.image?.includes('burger') ? 'burger' :
                   food.image?.includes('pizza') ? 'pizza' :
                   food.image?.includes('pasta') ? 'pasta' :
                   food.image?.includes('biryani') ? 'biryani' :
                   food.image?.includes('dessert') || food.image?.includes('gulab') ? 'dessert' :
                   'burger'

  const ModelComp = MODEL_MAP[modelKey] || BurgerModel

  useFrame(({ clock }) => {
    if (!groupRef.current) return

    const elapsed = clock.getElapsedTime()
    const rotationSpeed = reducedMotion ? 0 : 0.5 + scrollProgress * 0.3
    const floatSpeed = reducedMotion ? 0 : 0.3

    groupRef.current.rotation.y = elapsed * rotationSpeed
    groupRef.current.position.y = position[1] + Math.sin(elapsed * floatSpeed + index) * 0.05
  })

  if (!ModelComp) return null

  return (
    <group ref={groupRef} position={position}>
      <ModelComp
        progressRef={progressRef}
        sceneIndex={0}
        reducedMotion={reducedMotion}
      />
      <Html
        position={[0, -0.9, 0]}
        transform
        style={{
          pointerEvents: 'none',
          textAlign: 'center',
          fontSize: 'clamp(8px, 1vw, 12px)',
          fontFamily: '"Space Grotesk", sans-serif',
          fontWeight: 500,
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: food.isVeg ? '#22c55e' : '#f97316',
          opacity: 0.85,
        }}
      >
        {food.name}
      </Html>
      <Html
        position={[0, -1.15, 0]}
        transform
        style={{
          pointerEvents: 'none',
          textAlign: 'center',
          fontSize: 'clamp(7px, 0.8vw, 10px)',
          fontFamily: '"Space Grotesk", sans-serif',
          fontWeight: 400,
          letterSpacing: '0.1em',
          color: food.isVeg ? '#22c55e' : '#f97316',
          opacity: 0.7,
        }}
      >
        {food.isVeg ? '🟢 VEG' : '🟠 NON-VEG'}
      </Html>
      <Html
        position={[0, -1.3, 0]}
        transform
        style={{
          pointerEvents: 'none',
          textAlign: 'center',
          fontSize: 'clamp(7px, 0.8vw, 10px)',
          fontFamily: '"Space Grotesk", sans-serif',
          fontWeight: 400,
          letterSpacing: '0.1em',
          color: 'var(--accent-light)',
          opacity: 0.6,
        }}
      >
        ₹{food.price}
      </Html>
    </group>
  )
}

function SceneDirector({
  progressValue,
  activeIndex,
  reducedMotion,
  showReflection,
  filteredFood,
}) {
  const { lighting } = useDayNight()
  const coreModelRefs = useRef([])
  const revealedModelRefs = useRef([])
  const keyLightRef = useRef(null)
  const rimLightRef = useRef(null)
  const camTargetVec = useMemo(() => new THREE.Vector3(0, 0, 0), [])
  const camPosVec = useMemo(() => new THREE.Vector3(0.3, 0.9, 4.4), [])
  const reflectionPlaneRef = useRef(null)
  const reflectionCameraRef = useRef(null)
  const reflectionRenderTarget = useMemo(() => {
    const rt = new THREE.WebGLRenderTarget(512, 512, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      colorSpace: THREE.SRGBColorSpace,
    })
    rt.texture.name = 'FoodReflection'
    return rt
  }, [])

  useFrame((state, delta) => {
    progressRef.current = THREE.MathUtils.clamp(progressValue, 0, 1)
    const p = progressRef.current
    const elapsed = state.clock.elapsedTime

    // Keep camera static - slight parallax on scroll
    const camX = Math.sin(p * Math.PI * 0.5) * 0.4
    const camY = 0.9 + p * 0.3
    const camZ = 4.4 - p * 0.5
    camPosVec.set(camX, camY, camZ)
    state.camera.position.lerp(camPosVec, Math.min(1, delta * 3))
    camTargetVec.set(0, 0, 0)
    state.camera.lookAt(camTargetVec)

    // Position all 5 core models in a fixed arc formation - all visible from start
    const corePositions = [
      [-2.2, 0, -1.5],   // Burger - left back
      [2.2, 0, -1.5],    // Pizza - right back
      [0, 0, 2],         // Pasta - center front
      [-1.2, 0, 0.5],    // Biryani - left front
      [1.2, 0, 0.5],     // Dessert - right front
    ]

    for (let i = 0; i < 5; i++) {
      const group = coreModelRefs.current[i]
      if (!group) continue

      const basePos = corePositions[i]
      const rotationSpeed = reducedMotion ? 0 : 0.15 + i * 0.05
      const floatAmount = reducedMotion ? 0 : Math.sin(elapsed * 0.8 + i) * 0.08

      group.visible = true
      group.position.set(
        basePos[0],
        basePos[1] + floatAmount,
        basePos[2]
      )
      group.scale.setScalar(0.85)
      group.rotation.y = elapsed * rotationSpeed + i * Math.PI * 0.4
    }

    // Reveal additional food items from sides as scroll progresses (threshold 0.25)
    const revealThreshold = 0.25
    const revealProgress = THREE.MathUtils.clamp((p - revealThreshold) / (1 - revealThreshold), 0, 1)

    const maxRevealed = Math.min(filteredFood.length, 12)
    for (let i = 0; i < maxRevealed; i++) {
      const group = revealedModelRefs.current[i]
      if (!group) continue

      const entryDelay = revealProgress - i * 0.06
      const entryVisibility = THREE.MathUtils.clamp(entryDelay, 0, 1)
      const entryEase = entryVisibility * entryVisibility * (3 - 2 * entryVisibility)

      // Items enter from left and right sides
      const side = i % 2 === 0 ? -1 : 1
      const row = Math.floor(i / 2)
      const startX = side * 6
      const targetX = side * (2.5 + row * 1.2)
      const targetZ = -1.5 - row * 1.8

      group.position.set(
        THREE.MathUtils.lerp(startX, targetX, entryEase),
        -0.1 + entryEase * 0.3,
        targetZ
      )
      group.scale.setScalar(0.3 + entryEase * 0.5)
      group.visible = entryEase > 0.05
      group.rotation.y = elapsed * 0.3 + entryEase * Math.PI
    }

    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(new THREE.Color(lighting.keyColor), Math.min(1, delta * 4))
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(new THREE.Color(lighting.rimColor), Math.min(1, delta * 4))
    }

    if (showReflection && reflectionPlaneRef.current && reflectionCameraRef.current) {
      const gl = state.gl
      const camera = reflectionCameraRef.current

      const mirrorMatrix = new THREE.Matrix4()
      mirrorMatrix.makeReflection(new THREE.Plane().setFromNormalAndCoplanarPoint(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(0, -0.78, 0)
      ))

      camera.position.copy(state.camera.position).applyMatrix4(mirrorMatrix)
      const target = new THREE.Vector3().copy(state.camera.getWorldDirection(new THREE.Vector3()))
        .add(state.camera.position)
        .applyMatrix4(mirrorMatrix)
      camera.lookAt(target)

      const currentRenderTarget = gl.getRenderTarget()
      const currentAutoClear = gl.autoClear
      gl.setRenderTarget(reflectionRenderTarget)
      gl.autoClear = true
      gl.render(state.scene, camera)
      gl.setRenderTarget(currentRenderTarget)
      gl.autoClear = currentAutoClear
    }
  })

  return (
    <>
      <ambientLight color={lighting.ambientColor} intensity={lighting.ambientIntensity} />
      <directionalLight
        ref={keyLightRef}
        position={lighting.keyPosition}
        color={lighting.keyColor}
        intensity={lighting.keyIntensity}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.1}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <spotLight
        ref={rimLightRef}
        position={[-4, 3.5, -3.5]}
        color={lighting.rimColor}
        intensity={lighting.rimIntensity * 2.4}
        angle={0.55}
        penumbra={0.8}
      />
      <pointLight
        position={[3.2, 1.2, -2.5]}
        color={lighting.fillColor}
        intensity={lighting.fillIntensity * 2}
      />
      <pointLight
        position={[-3.2, 2.5, 3.5]}
        color={lighting.fillColor}
        intensity={lighting.fillIntensity}
      />

      <Environment resolution={128} background={false}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color={lighting.keyColor}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.0}
          color={lighting.rimColor}
          position={[-5, 2, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[4, 1.5, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#ffffff"
          position={[4, 3, 2]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={2.5}
        />
      </Environment>

      {/* 5 Core food models - all visible and rotating from page load */}
      {CORE_FOOD_CONFIGS.map((foodConfig, idx) => {
        const ModelComp = MODEL_MAP[foodConfig.imageType] || BurgerModel
        return (
          <group
            key={`core-${foodConfig.id}`}
            ref={(el) => { coreModelRefs.current[idx] = el }}
          >
            <ModelComp
              progressRef={progressRef}
              sceneIndex={0}
              reducedMotion={reducedMotion}
            />
          </group>
        )
      })}

      {/* Revealed food items from the full catalog */}
      {filteredFood.map((food, idx) => (
        <group
          key={`revealed-${food.id}`}
          ref={(el) => { revealedModelRefs.current[idx] = el }}
        >
          <FoodItemModel
            food={food}
            scrollProgress={progressValue}
            isActive={true}
            reducedMotion={reducedMotion}
            position={[0, 0, 0]}
            index={idx}
            total={filteredFood.length}
          />
        </group>
      ))}

      <group>
        <mesh
          ref={reflectionPlaneRef}
          position={[0, -0.78, 0]}
          receiveShadow
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[8, 8]} />
          <meshPhysicalMaterial
            color={lighting.pedestalColor}
            roughness={lighting.pedestalRoughness}
            metalness={0.35}
            clearcoat={0.85}
            clearcoatRoughness={0.14}
            opacity={showReflection ? 0.3 : 1}
            transparent={showReflection}
            transmission={showReflection ? 0.6 : 0}
            thickness={0.5}
            ior={1.33}
            envMapIntensity={showReflection ? 1.5 : 1}
          />
        </mesh>

        {showReflection && (
          <mesh
            position={[0, -0.779, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            visible={false}
          >
            <planeGeometry args={[8, 8]} />
            <meshBasicMaterial
              map={reflectionRenderTarget.texture}
              transparent
              opacity={0.6}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}

        <ContactShadows
          position={[0, -0.75, 0]}
          opacity={0.48}
          scale={10}
          blur={2.2}
          far={3}
        />
      </group>
    </>
  )
}

export default function FoodShowcase3D({
  progressValue,
  activeIndex,
  inView,
  showReflection = true,
  vegOnly = false,
  nonVegOnly = false,
}) {
  const reducedMotion = useReducedMotion()
  const progressNum = useMemo(() => progressValue ?? 0, [progressValue])
  const [filterMode, setFilterMode] = useState('all') // 'all', 'veg', 'nonveg'

  const filteredFood = useMemo(() => {
    let items = initialFoodItems
    if (filterMode === 'veg') {
      items = items.filter(i => i.isVeg)
    } else if (filterMode === 'nonveg') {
      items = items.filter(i => !i.isVeg)
    }
    return items.slice(0, 12)
  }, [filterMode])

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 flex gap-2 bg-black/40 backdrop-blur-sm rounded-full px-4 py-2">
        <button
          className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
            filterMode === 'all'
              ? 'bg-white/20 text-white'
              : 'bg-white/10 text-white/50'
          }`}
          onClick={() => setFilterMode('all')}
        >
          ALL
        </button>
        <button
          className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
            filterMode === 'veg'
              ? 'bg-green-500/30 text-green-400'
              : 'bg-white/10 text-white/50'
          }`}
          onClick={() => setFilterMode('veg')}
        >
          VEG
        </button>
        <button
          className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
            filterMode === 'nonveg'
              ? 'bg-orange-500/30 text-orange-400'
              : 'bg-white/10 text-white/50'
          }`}
          onClick={() => setFilterMode('nonveg')}
        >
          NON-VEG
        </button>
      </div>

      <Canvas
        shadows
        dpr={[1, 1.5]}
        frameloop={inView ? (reducedMotion ? 'demand' : 'always') : 'never'}
        camera={{ position: [0.3, 0.9, 4.4], fov: 36, near: 0.1, far: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: false }}
        className="w-full h-full"
      >
        <SceneDirector
          progressValue={progressNum}
          activeIndex={activeIndex}
          reducedMotion={reducedMotion}
          showReflection={showReflection}
          filteredFood={filteredFood}
        />
      </Canvas>
    </div>
  )
}