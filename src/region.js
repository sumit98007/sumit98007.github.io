import * as T from 'three'

const stops = ['Nuvema Town', 'Route 1', 'Pinwheel Forest', 'Skyarrow Bridge', 'Castelia City']
export const spacing = 28

// Batch repeated scenery by geometry and material, with per-instance colours.
function landscape(scene) {
  const cube = new T.BoxGeometry(),
    rock = new T.DodecahedronGeometry(1),
    cone = new T.ConeGeometry(1, 1, 8),
    pole = new T.CylinderGeometry(1, 1, 1, 10)
  const matte = new T.MeshLambertMaterial({ flatShading: true })
  const glow = new T.MeshBasicMaterial()
  const batches = new Map(),
    dummy = new T.Object3D()
  let seed = 42
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  function add(geometry, color, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0, material = matte) {
    const key = geometry.uuid + material.uuid + Math.floor(x / 20)
    if (!batches.has(key)) batches.set(key, { geometry, material, items: [] })
    dummy.position.set(x, y, z)
    dummy.rotation.set(rx, ry, rz)
    dummy.scale.set(w, h, d)
    dummy.updateMatrix()
    batches.get(key).items.push([dummy.matrix.clone(), new T.Color(color)])
  }
  const box = (...args) => add(cube, ...args)
  const light = (...args) => add(cube, ...args, 0, 0, 0, glow)
  function bush(x, y, z, r) {
    add(rock, 0x125453, x, y, z, r, r * 0.72, r, 0, random() * 3)
    add(rock, 0x38996e, x - 0.13 * r, y + 0.36 * r, z, r * 0.86, r * 0.6, r * 0.85, 0, random() * 3)
  }
  function tree(x, z, h) {
    add(pole, 0x543e44, x, h * 0.29, z, 0.19, h * 0.6, 0.19)
    for (let i = 0; i < 3; i++) {
      add(
        cone,
        [0x13454c, 0x197064, 0x32916d][i],
        x,
        h * (0.49 + i * 0.19),
        z,
        h * (0.29 - i * 0.047),
        h * 0.49,
        h * (0.29 - i * 0.047),
        0,
        random() * 3,
      )
    }
    bush(x, 0.15, z, 0.75)
  }
  function house(x, z, roof) {
    box(0xf3d7ac, x, 1.46, z, 4.6, 3, 3.7)
    box(0x596579, x, 0.21, z, 4.8, 0.43, 3.95)
    for (const s of [-1, 1]) {
      box(roof, x, 3.36, z + s * 1.09, 5.32, 0.29, 2.69, -s * 0.55)
      box(0x662f40, x, 2.61, z + s * 2.24, 5.38, 0.21, 0.18)
      box(0x613f48, x + s * 2.2, 1.46, z + 1.86, 0.17, 2.92, 0.14)
      box(0x543c43, x + s * 1.37, 1.54, z + 1.88, 1.12, 1.32, 0.14)
      for (const a of [-1, 1])
        for (const b of [-1, 1])
          light(0xffdb8b, x + s * 1.37 + a * 0.234, 1.54 + b * 0.278, z + 1.96, 0.39, 0.47, 0.035)
      box(0x83534b, x + s * 1.37, 0.88, z + 1.98, 1.29, 0.14, 0.3)
    }
    for (let i = 0; i < 12; i++) box(0xffdaa4, x, 2.98 + i * 0.094, z, 4.57, 0.1, 3.69 - i * 0.306)
    box(0x923f45, x + 1.43, 3.81, z - 0.28, 0.65, 1.88, 0.72)
    box(0x552f42, x + 1.43, 4.79, z - 0.28, 0.78, 0.18, 0.84)
    box(0x704041, x, 1.11, z + 1.89, 1.17, 2.26, 0.14)
    light(0xffcc7d, x, 1.7, z + 1.98, 0.72, 0.56, 0.04)
    box(0xc3ac94, x, 0.12, z + 2.22, 1.67, 0.25, 0.85)
    box(0x9a856a, x, 0.001, z / 2 + 0.72, 1.55, 0.018, -z - 2)
  }
  function lamp(x, z) {
    add(pole, 0x26334a, x, 1.39, z, 0.06, 2.8, 0.06)
    add(pole, 0x26334a, x, 0.25, z, 0.14, 0.54, 0.14)
    light(0xffdd8a, x, 2.96, z, 0.32, 0.52, 0.32)
    add(cone, 0x303652, x, 3.37, z, 0.39, 0.32, 0.39)
    box(0x243450, x, 2.68, z, 0.44, 0.1, 0.44)
  }

  // The route runs along the coast, with a break in the land under the bridge.
  box(0x2476a0, -52, -1.65, -24, 205, 0.15, 96)
  for (let i = 0; i < 370; i++)
    box(0x64adc0, 18 - random() * 166, -1.56, -random() * 34, random() * 2, 0.012, 0.09)
  box(0x3b8860, -24, -0.62, -2.55, 86, 1.22, 12.1)
  box(0x46526b, -119, -0.66, -7, 40, 1.3, 22)
  for (let i = 0; i < 45; i++) {
    const x = 30 - i * 3.4
    add(rock, 0x32608b, x, -1.8, -34 - random() * 8, 6, 3 + random() * 5, 7, 0, random() * 3)
  }
  for (let x = 18; x > -138; x -= 2) {
    const paved = x < -66
    box(paved ? 0x6c758d : 0xbd936b, x, -0.12, 0, 2, 0.24, 3.85)
    if (paved) {
      box(0x424e68, x, -0.004, 0, 0.032, 0.01, 3.84)
      for (const z of [-1.76, 1.76]) box(0xa8b9c6, x, 0.021, z, 2, 0.06, 0.19)
    } else {
      for (let i = 0; i < 10; i++)
        box(
          0xd8ad7f,
          x + random() * 2 - 1,
          0.007,
          random() * 3.7 - 1.85,
          0.08 + random() * 0.26,
          0.014,
          0.085,
        )
      for (const s of [-1, 1])
        for (let i = 0; i < 6; i++) {
          const a = x - random() * 2,
            z = s * (2 + random() * 0.84)
          add(cone, 0x69ae65, a, 0.103, z, 0.097, 0.31, 0.096, 0, 0, random() - 0.5)
          if (random() > 0.65)
            add(rock, random() > 0.48 ? 0xffbf45 : 0xffebde, a, 0.255, z, 0.074, 0.078, 0.073)
        }
    }
  }

  for (const x of [-10, 1, 11]) house(x, -6.65, 0xd14a45)
  for (const x of [-16, -14, -5, 6, 15]) tree(x, -5, 4 + random() * 2)
  for (const x of [-8, 4, 9, -19, -35]) lamp(x, -2.2)
  for (let x = 16; x > -44; x -= 1.64) {
    if (Math.abs(x - 1) < 1.4 || Math.abs(x - 11) < 1.4 || Math.abs(x + 10) < 1.4) continue
    box(0x905e41, x, 0.49, -3, 0.138, 1, 0.14)
    for (const y of [0.32, 0.73]) box(0xc69568, x + 0.78, y, -3, 1.64, 0.129, 0.12)
    if (random() > 0.4) bush(x, 0.16, -3.74, 0.58 + random() * 0.49)
  }
  for (let i = 0; i < 72; i++) tree(-41 - random() * 26, -3.4 - random() * 12, 3 + random() * 6)
  for (let i = 0; i < 22; i++) bush(-41 - random() * 25, 0.21, -2.69, 0.75)
  for (let i = 0; i < 46; i++) bush(12 - random() * 77, 0.14, 2.88, 0.29 + random() * 0.46)

  // Suspension bridge towers, curved cables and deck.
  box(0x34445b, -83, -0.38, 0, 32, 0.58, 4.65)
  for (const x of [-72, -84, -96]) {
    for (const z of [-2.54, -5.3]) box(0xc4544d, x, 4.45, z, 0.73, 12, 0.76)
    for (const y of [1.8, 8.3, 9.95]) box(0xf19b69, x, y, -3.9, 0.84, 0.51, 3.63)
    light(0xff705b, x, 10.52, -2.54, 0.17, 0.18, 0.17)
    for (let i = 0; i < 24; i++) {
      const a = i * 0.5 - 6,
        b = a + 0.5
      const y = (u) => 2.85 + 6.94 * (1 - Math.abs(u) / 6) ** 2
      const dy = y(b) - y(a)
      box(
        0xffbd85,
        x + a + 0.25,
        (y(a) + y(b)) / 2,
        -2.55,
        Math.hypot(0.5, dy) + 0.03,
        0.104,
        0.1,
        0,
        0,
        Math.atan2(dy, 0.5),
      )
      if (i % 2 === 0) add(pole, 0xe78960, x + a, y(a) / 2, -2.55, 0.037, y(a), 0.037)
    }
  }
  for (let x = -67; x >= -101; x--) {
    box(0x35435a, x, 0.54, -1.95, 0.099, 1.15, 0.1)
    box(0x93bacc, x, 1.1, -1.95, 1, 0.105, 0.12)
  }
  for (let i = 0; i < 29; i++) {
    const x = -62 - i * 2.7,
      z = -22 - random() * 6,
      h = 3 + random() * 13
    box(0x293b66, x, h * 0.5 - 1, z, 2.65, h + 2, 3)
    box(0x41608a, x, h, z, 2.09, 0.64, 2.43)
    if (i % 3 === 0) add(pole, 0x597ca0, x, h + 1.4, z, 0.05, 2.8, 0.05)
    for (let y = 1; y < h - 0.2; y += 0.72)
      for (let j = -1; j <= 1; j++) {
        light(random() > 0.79 ? 0xffd88b : 0x5c8cc0, x + j * 0.71, y, z + 1.515, 0.39, 0.32, 0.04)
      }
  }
  for (let x = -102; x > -133; x -= 5) {
    const h = 5 + random() * 7
    box(0x34476b, x, h * 0.5, -8, 4.8, h, 5)
    for (let y = 3.42; y < h - 0.35; y += 1.21) {
      for (let j = -2; j <= 2; j++)
        light(random() > 0.48 ? 0x73c5dd : 0xffd997, x + j * 0.836, y, -5.47, 0.61, 0.78, 0.06)
      box(0x526592, x, y - 0.54, -5.43, 4.76, 0.11, 0.28)
    }
    light(0xffcf8a, x, 1.26, -5.45, 4.18, 2.24, 0.12)
    for (let j = -2; j <= 2; j++) box(0x283651, x + j * 0.96, 1.26, -5.34, 0.097, 2.48, 0.14)
    box(random() > 0.45 ? 0xe65652 : 0x269fa7, x, 2.63, -5, 4.7, 0.24, 1.43, 0.22)
    lamp(x + 1.74, -2.4)
  }
  for (const { geometry, material, items } of batches.values()) {
    const batch = new T.InstancedMesh(geometry, material, items.length)
    items.forEach(([matrix, color], i) => {
      batch.setMatrixAt(i, matrix)
      batch.setColorAt(i, color)
    })
    scene.add(batch)
  }
}

export function createRegion(container) {
  const world = new T.Scene()
  const camera = new T.PerspectiveCamera(50, 1, 0.1, 105)
  const label = container.querySelector('.location b')
  world.fog = new T.FogExp2(0x53769a, 0.036)
  world.add(new T.HemisphereLight(0xfff5ef, 0x8495cc, 1.42))
  const sun = new T.DirectionalLight(0xffdfbb, 2.24)
  sun.position.set(-6, 9, 4)
  world.add(sun)
  // Orient the existing route so increasing distance always leads east.
  const terrain = new T.Group()
  terrain.scale.x = -1
  world.add(terrain)
  landscape(terrain)
  const wildlife = new T.Group()
  world.add(wildlife)
  const uniforms = { aspect: { value: 1 }, mobile: { value: 0 }, travel: { value: 0 } }
  function screen(fragmentShader, overlay) {
    const material = new T.ShaderMaterial({
      uniforms,
      transparent: overlay,
      depthWrite: false,
      depthTest: false,
      vertexShader: 'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `varying vec2 v; uniform float aspect,mobile,travel;${fragmentShader}`,
    })
    const plane = new T.Mesh(new T.PlaneGeometry(2, 2), material)
    plane.frustumCulled = false
    plane.renderOrder = overlay ? 1 : -1
    world.add(plane)
  }
  screen(
    `
    void main(){
      vec2 p=v*vec2(aspect,1.);
      float dusk=smoothstep(2.,4.,travel);
      vec3 sky=mix(mix(vec3(.99,.71,.52),vec3(.9,.45,.53),dusk),vec3(.025,.095,.23),smoothstep(.41,1.,v.y));
      float r=distance(p,vec2(aspect*(.8-.052*travel),.79));
      sky+=vec3(.9,.68,.36)*(.35*exp(-r*13.)+1.-smoothstep(.05,.053,r));
      vec2 cells=(p+vec2(travel*.042,0.))*86.;
      float star=fract(sin(dot(floor(cells),vec2(12.9898,78.233)))*43758.5453);
      sky+=step(.972,star)*(1.-smoothstep(.025,.12,length(fract(cells)-.5)))*smoothstep(.5,.96,v.y);
      gl_FragColor=vec4(sky,1.);
    }`,
    false,
  )
  screen(
    `
    void main(){
      float t=smoothstep(.43,.59,v.x);
      float shade=mix(.89,.065,t);
      shade=mix(shade,.10+.88*smoothstep(.66,1.,v.y),mobile);
      shade=max(shade,.96*(1.-smoothstep(0.,.21,v.y)));
      gl_FragColor=vec4(.012,.065,.13,shade);
    }`,
    true,
  )
  return {
    wildlife,
    resize(w, h) {
      uniforms.aspect.value = camera.aspect = w / h
      camera.updateProjectionMatrix()
    },
    paint(renderer, value, mobile) {
      const name = stops[Math.round(value)]
      if (label.textContent !== name) label.textContent = name
      uniforms.mobile.value = mobile ? 1 : 0
      uniforms.travel.value = value
      const x = value * spacing
      const angle = -0.12
      camera.position.set(x + Math.sin(angle) * 9, 3.6, 9 * Math.cos(angle))
      camera.lookAt(x, 2.41, 0)
      renderer.clear()
      renderer.render(world, camera)
      renderer.clearDepth()
    },
    dispose() {
      world.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose()
          o.material.dispose()
          o.dispose?.()
        }
      })
    },
  }
}
