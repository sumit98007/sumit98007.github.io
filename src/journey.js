import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { createRegion, spacing } from './region'

const ink = 0x141729,
  hair = 0x231b20,
  coral = 0xff693e,
  white = 0xfffafa,
  skin = 0xf8bf97,
  teal = 0x129698,
  navy = 0x232b40,
  trim = 0x08646c
const { sin, cos, PI } = Math
function place(parent, o, x, y, z) {
  parent.add(o)
  o.position.set(x, y, z)
  return o
}
const group = (p, x = 0, y = 0, z = 0) => place(p, new T.Group(), x, y, z)
function mesh(p, geo, c, x, y, z) {
  const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: c, roughness: 0.73 }))
  return place(p, m, x, y, z)
}
const unitSphere = new T.SphereGeometry(1, 28, 20)
function oval(p, c, x, y, z, a, b, d) {
  const o = mesh(p, unitSphere, c, x, y, z)
  o.scale.set(a, b, d)
  return o
}
function box(p, c, x, y, z, w, h, d, r = 0.04) {
  return mesh(p, new RoundedBoxGeometry(w, h, d, 3, r), c, x, y, z)
}
function tube(p, c, x, y, z, a, b, h) {
  return mesh(p, new T.CylinderGeometry(a, b, h, 24), c, x, y, z)
}
function line(p, c, r, points) {
  const path = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)))
  return mesh(p, new T.TubeGeometry(path, 14, r, 8), c, 0, 0, 0)
}

function trainerFace(head) {
  const eyes = [],
    frames = 0x16131a
  oval(head, hair, 0, 0.1, -0.16, 0.842, 0.798, 0.785)
  oval(head, skin, 0, -0.04, 0.075, 0.818, 0.815, 0.79)
  const surface = (x, y) => 0.075 + 0.79 * Math.sqrt(1 - (x / 0.818) ** 2 - ((y + 0.04) / 0.815) ** 2)

  // Curve the grin and moustache around the cheeks, including in side views.
  function band(color, depth, width, top, bottom) {
    const shape = new T.PlaneGeometry(width * 2, 1, 36, 6)
    const points = shape.attributes.position
    for (let i = 0; i < points.count; i++) {
      const x = points.getX(i),
        u = Math.abs(x / width)
      const y = bottom(u) + (points.getY(i) + 0.5) * (top(u) - bottom(u))
      points.setXYZ(i, x, y, surface(x, y) + depth)
    }
    shape.computeVertexNormals()
    mesh(head, shape, color, 0, 0, 0)
  }
  band(
    0x592c2b,
    0.007,
    0.313,
    (u) => -0.411 + 0.044 * u * u,
    (u) => -0.586 + 0.219 * u * u,
  )
  band(
    0xfff7ea,
    0.014,
    0.273,
    (u) => -0.423 + 0.032 * u * u,
    (u) => -0.515 + 0.124 * u * u,
  )
  band(
    0x3c2624,
    0.012,
    0.33,
    (u) => -0.31 + 0.019 * sin(u * PI) - 0.11 * u ** 3,
    (u) => -0.357 + 0.013 * sin(u * PI) - 0.063 * u ** 3,
  )
  oval(head, skin, 0, -0.204, 0.843, 0.11, 0.091, 0.101)
  line(head, frames, 0.025, [
    [-0.088, -0.025, 0.925],
    [0, 0.004, 0.946],
    [0.088, -0.025, 0.925],
  ])
  for (const s of [-1, 1]) {
    oval(head, skin, s * 0.801, -0.129, 0, 0.126, 0.194, 0.121)
    oval(head, 0xdb9076, s * 0.85, -0.129, 0.077, 0.053, 0.107, 0.041)
    const eye = group(head, s * 0.319, -0.036, 0.799)
    eye.rotation.y = s * 0.396
    oval(eye, white, 0, 0, 0, 0.148, 0.112, 0.042)
    oval(eye, 0x48261c, -s * 0.014, 0, 0.024, 0.093, 0.108, 0.037)
    oval(eye, ink, -s * 0.014, 0.003, 0.054, 0.063, 0.077, 0.017)
    oval(eye, white, -0.034, 0.04, 0.07, 0.024, 0.026, 0.012)
    eyes.push(eye)
    const brow = [
      [0.132, 0.159],
      [0.289, 0.202],
      [0.43, 0.185],
      [0.536, 0.134],
    ]
    line(
      head,
      hair,
      0.032,
      brow.map(([x, y]) => [x * s, y, surface(x, y) + 0.007]),
    )

    // Rounded rectangular frames with a slightly heavier upper rim.
    const lens = group(head, s * 0.343, -0.048, 0.826)
    lens.rotation.y = s * 0.367
    const outline = [
      [-0.281, 0.105],
      [-0.236, 0.191],
      [0, 0.205],
      [0.251, 0.185],
      [0.296, 0.123],
      [0.272, -0.112],
      [0.2, -0.209],
      [0.008, -0.225],
      [-0.176, -0.197],
      [-0.254, -0.105],
    ]
    const rim = new T.CatmullRomCurve3(
      outline.map(([x, y]) => new T.Vector3(s * x, y, 0)),
      true,
    )
    mesh(lens, new T.TubeGeometry(rim, 64, 0.02, 8, true), frames, 0, 0, 0)
    line(lens, frames, 0.023, [
      [-s * 0.244, 0.184, 0],
      [0, 0.206, 0],
      [s * 0.257, 0.181, 0],
    ])
    line(head, frames, 0.024, [
      [s * 0.607, 0.071, 0.723],
      [s * 0.768, 0.068, 0.43],
      [s * 0.838, 0.03, 0.051],
      [s * 0.84, -0.063, -0.064],
    ])

    for (let j = 0; j < 10; j++) {
      const angle = 0.72 + j * 0.243
      const size = 0.128 + 0.024 * sin(j * 4 + s)
      oval(
        head,
        hair,
        s * 0.806 * sin(angle),
        0.268 + 0.053 * cos(j * 2),
        0.781 * cos(angle),
        size,
        0.169,
        size,
      )
      oval(
        head,
        hair,
        s * 0.782 * sin(angle),
        0.124 + 0.046 * sin(j * 3),
        0.757 * cos(angle),
        0.107,
        0.139,
        0.117,
      )
    }
    for (let j = 0; j < 4; j++) {
      const x = 0.075 + j * 0.138
      oval(head, hair, s * x, 0.368 + 0.038 * sin(j * 3 + s), surface(x, 0.376), 0.113, 0.114, 0.099)
    }
  }
  return eyes
}

function trainer(scene) {
  const root = group(scene, 0.76, 0, 0)
  const hips = group(root, 0, 2.09, 0)
  const torso = group(hips)
  const head = group(torso, 0, 2.19, 0)
  oval(hips, navy, 0, 0, 0, 0.55, 0.34, 0.375)
  box(torso, teal, 0, 0.73, 0, 1.19, 1.42, 0.83, 0.22)
  box(torso, trim, 0, 0.113, 0, 1.17, 0.175, 0.813, 0.077)
  box(torso, teal, 0, 0.415, 0.4, 0.793, 0.379, 0.097, 0.048)
  box(torso, coral, 0, 0.81, -0.58, 1.35, 1.43, 0.75, 0.23)
  box(torso, 0xb54032, 0, 0.57, -0.96, 1.05, 0.63, 0.22, 0.13)
  tube(torso, skin, 0, 1.51, 0, 0.25, 0.24, 0.47)
  oval(torso, trim, 0, 1.35, -0.29, 0.765, 0.344, 0.548)
  oval(torso, teal, 0, 1.356, -0.236, 0.732, 0.276, 0.613)
  oval(torso, white, 0.302, 0.967, 0.421, 0.096, 0.096, 0.022)
  oval(torso, coral, 0.302, 0.967, 0.44, 0.054, 0.054, 0.014)
  const eyes = trainerFace(head)
  const limbs = []
  for (const s of [-1, 1]) {
    const x = s * 0.286
    line(torso, white, 0.016, [
      [s * 0.145, 1.391, 0.362],
      [s * 0.125, 1.18, 0.45],
      [s * 0.145, 0.838 + s * 0.044, 0.453],
    ])
    line(torso, ink, 0.077, [
      [s * 0.49, 0.52, 0.34],
      [s * 0.48, 1.34, 0.331],
      [s * 0.55, 1.397, -0.49],
    ])
    box(torso, trim, s * 0.337, 0.411, 0.448, 0.048, 0.286, 0.026).rotation.z = s * 0.43
    const arm = group(torso, s * 0.644, 1.245, 0)
    arm.rotation.z = s * 0.145
    tube(arm, teal, 0, -0.407, 0, 0.222, 0.213, 0.822)
    oval(arm, teal, 0, 0, 0, 0.224, 0.204, 0.224)
    const elbow = group(arm, 0, -0.815, 0)
    oval(elbow, teal, 0, 0, 0, 0.215, 0.207, 0.215)
    tube(elbow, teal, 0, -0.27, 0, 0.215, 0.19, 0.54)
    tube(elbow, trim, 0, -0.55, 0, 0.19, 0.176, 0.16)
    oval(elbow, skin, 0, -0.777, 0, 0.173, 0.219, 0.16)
    oval(elbow, skin, -s * 0.085, -0.715, 0.133, 0.093, 0.149, 0.089)
    const thigh = group(hips, x, 0, 0)
    tube(thigh, navy, 0, -0.46, 0, 0.264, 0.229, 0.94)
    box(thigh, 0x333e54, s * 0.237, -0.416, 0, 0.078, 0.424, 0.35, 0.036)
    const knee = group(thigh, 0, -0.934, 0)
    oval(knee, navy, 0, 0, 0, 0.229, 0.226, 0.229)
    tube(knee, navy, 0, -0.413, 0, 0.229, 0.166, 0.837)
    tube(knee, ink, 0, -0.759, 0, 0.185, 0.175, 0.131)
    const foot = group(knee, 0, -0.934, 0)
    box(foot, white, 0, 0.01, 0.108, 0.446, 0.361, 0.79, 0.155)
    box(foot, coral, 0, 0.08, 0.105, 0.455, 0.235, 0.51, 0.091)
    box(foot, white, 0, -0.137, 0.113, 0.477, 0.132, 0.843, 0.061)
    for (let j = 0; j < 2; j++)
      box(foot, white, 0, 0.19 - j * 0.047, 0.235 + j * 0.1, 0.257, 0.04, 0.058)
    limbs.push({ s, arm, elbow, thigh, knee, foot })
  }
  // Stagger curls over the crown so the silhouette reads from either side.
  for (let row = 0; row < 5; row++) {
    const angle = 0.43 + row * 0.27,
      count = 22 - 4 * row
    for (let i = 0; i < count; i++) {
      const a = (2 * PI * (i + 0.45 * row)) / count
      const r = 0.133 + 0.027 * sin(i * 13 + row)
      oval(
        head,
        hair,
        0.82 * cos(angle) * sin(a),
        0.09 + 0.799 * sin(angle) + 0.032 * cos(7 * a),
        -0.072 + 0.804 * cos(angle) * cos(a),
        r,
        0.125,
        r,
      )
    }
  }
  return (t, walk, time, turn) => {
    root.rotation.y = 0.42 * (1 - walk) + turn
    head.rotation.y = -0.34 * (1 - walk) + sin(t) * 0.077 * walk
    head.rotation.z = 0.034 * sin(time * 1.7)
    torso.rotation.y = -sin(t) * 0.133 * walk
    hips.position.y = 2.029 + 0.042 * cos(2 * t) * walk + 0.011 * sin(time * 2) * (1 - walk)
    for (const { s, arm, elbow, thigh, knee, foot } of limbs) {
      const phase = t + (s < 0 ? PI : 0)
      const lift = Math.max(0, cos(phase))
      const z = s * 0.105 * (1 - walk) + sin(phase) * 0.407 * walk
      const y = hips.position.y - 0.207 - 0.25 * lift ** 2 * walk
      const bend = Math.acos(Math.min(1, Math.hypot(y, z) / 1.868))
      thigh.rotation.x = -Math.atan2(z, y) - bend
      knee.rotation.x = 2 * bend
      foot.rotation.x = -thigh.rotation.x - 2 * bend + 0.25 * lift * walk
      arm.rotation.x = 0.21 + s * 0.081 + sin(phase) * 0.58 * walk
      elbow.rotation.x = -0.41 - 0.28 * walk
    }
    return eyes
  }
}

// Fit each part of the smile to the head so it stays flush in profile.
function smile(head) {
  function patch(color, depth, left, right, top, bottom) {
    const surface = new T.PlaneGeometry(1, 1, 48, 10)
    const points = surface.attributes.position
    for (let i = 0; i < points.count; i++) {
      const u = points.getX(i) + 0.5,
        v = points.getY(i) + 0.5
      const x = left + (right - left) * u
      const y = bottom(x) * (1 - v) + top(x) * v
      const z = 0.723 * Math.sqrt(1 - (x / 0.816) ** 2 - (y / 0.712) ** 2)
      points.setXYZ(i, x, y, z + depth)
    }
    surface.computeVertexNormals()
    mesh(head, surface, color, 0, 0, 0)
  }
  const lip = (x) => -0.192 + 0.035 * (x / 0.3) ** 2
  const bowl = (x) => lip(x) - 0.365 * Math.sqrt(Math.max(0, 1 - (x / 0.3) ** 2))
  patch(0x381e32, 0.005, -0.3, 0.3, lip, bowl)
  patch(
    0x922f43,
    0.01,
    -0.286,
    0.286,
    (x) => lip(x) - 0.014,
    (x) => bowl(x) + 0.022,
  )
  patch(
    0xff8790,
    0.015,
    -0.248,
    0.248,
    (x) => -0.307 - 0.101 * (x / 0.248) ** 2,
    (x) => bowl(x) + 0.022,
  )
  for (const side of [-1, 1]) {
    const center = side * 0.216
    patch(
      0xfffdfa,
      0.021,
      center - 0.049,
      center + 0.049,
      (x) => lip(x) - 0.012,
      (x) => lip(x) - 0.012 - 0.085 * (1 - Math.abs(x - center) / 0.049),
    )
  }
}

function oshawott(scene) {
  const aqua = 0x76d8c9,
    ocean = 0x344f7b,
    snow = 0xfffefd,
    shell = 0xffe680,
    black = 0x101019
  const root = group(scene, -1.14, 0, 0.73)
  const body = group(root, 0, 0.803, 0)
  // Narrow the shoulders and keep a rounded belly above the flippers.
  const torso = new T.SphereGeometry(1, 36, 28)
  const vertices = torso.attributes.position
  for (let i = 0; i < vertices.count; i++) {
    const y = vertices.getY(i),
      w = 1 - 0.19 * y
    vertices.setXYZ(i, 0.571 * w * vertices.getX(i), 0.664 * y, 0.511 * w * vertices.getZ(i))
  }
  torso.computeVertexNormals()
  mesh(body, torso, aqua, 0, 0, 0)
  for (let i = 0; i < 8; i++) {
    const angle = ((i + 0.5) * PI) / 4
    oval(body, 0x3ba99f, 0.447 * sin(angle), 0.449, 0.4 * cos(angle), 0.248, 0.145, 0.18).rotation.y =
      angle
  }

  // A curved fan with a raised hinge and two recessed-looking ribs.
  const fan = new T.Shape()
  fan.moveTo(-0.092, -0.186)
  fan.bezierCurveTo(-0.16, -0.139, -0.31, -0.07, -0.296, 0.011)
  fan.bezierCurveTo(-0.215, 0.29, 0.215, 0.29, 0.296, 0.011)
  fan.bezierCurveTo(0.31, -0.07, 0.16, -0.139, 0.092, -0.186)
  fan.closePath()
  const badge = group(body, 0, -0.044, 0.509)
  mesh(
    badge,
    new T.ExtrudeGeometry(fan, {
      depth: 0.043,
      bevelThickness: 0.023,
      bevelSize: 0.013,
      bevelSegments: 4,
    }),
    shell,
    0,
    0,
    0,
  )
  oval(badge, shell, 0, -0.213, 0.032, 0.144, 0.063, 0.055)

  const head = group(body, 0, 1.102, 0)
  head.rotation.x = -0.15
  oval(head, snow, 0, 0, 0, 0.816, 0.712, 0.723)
  oval(head, 0x965a27, 0, 0.082, 0.712, 0.218, 0.16, 0.113)
  smile(head)
  const eyes = [],
    legs = []
  for (const s of [-1, 1]) {
    line(badge, 0xcfa250, 0.009, [
      [s * 0.132, 0.19, 0.065],
      [s * 0.116, 0.035, 0.067],
      [s * 0.107, -0.171, 0.066],
    ])
    const ear = group(head, s * 0.658, 0.368, -0.087)
    ear.rotation.z = -s * 0.83
    tube(ear, ocean, 0, 0, 0, 0.11, 0.24, 0.324)
    oval(ear, ocean, 0, 0.152, 0, 0.116, 0.088, 0.119)
    const eye = group(head, s * 0.484, 0.073, 0.578)
    eye.rotation.y = s * 0.57
    oval(eye, black, 0, 0, 0, 0.109, 0.17, 0.048)
    oval(eye, snow, -0.02, 0.078, 0.038, 0.039, 0.055, 0.015)
    eyes.push(eye)
    for (const [x, y] of [
      [0.443, -0.17],
      [0.56, -0.158],
      [0.479, -0.261],
    ]) {
      const z = 0.723 * Math.sqrt(1 - (x / 0.816) ** 2 - (y / 0.712) ** 2)
      oval(head, black, s * x, y, z, 0.017, 0.015, 0.017)
    }
    const arm = group(body, s * 0.448, 0.239, 0.077)
    arm.rotation.order = 'ZXY'
    oval(arm, snow, 0, -0.237, 0, 0.134, 0.323, 0.162)
    const leg = group(root, s * 0.273, 0.245, 0)
    oval(leg, ocean, 0, -0.071, 0, 0.134, 0.163, 0.15)
    for (let toe = -1; toe <= 1; toe++) {
      oval(leg, ocean, toe * 0.089, -0.158, 0.134, 0.096, 0.089, 0.248).rotation.y = toe * 0.108
    }
    legs.push({ s, leg, arm })
  }
  const tail = group(body, 0, -0.349, -0.268)
  oval(tail, ocean, 0, 0, -0.531, 0.282, 0.125, 0.69)
  tail.rotation.x = 0.17
  return (t, walk, time, turn) => {
    root.rotation.y = 0.19 * (1 - walk) + turn
    const a = t * 2
    body.position.y = 0.803 + 0.066 * Math.abs(sin(a)) * walk + 0.009 * sin(3 * time)
    tail.rotation.y = (1 - walk) * 0.92 + 0.17 * sin(a) * walk + 0.095 * sin(time * 2)
    head.rotation.z = (0.13 + 0.05 * sin(time * 1.8)) * (1 - walk) + 0.04 * walk * sin(a)
    for (const { s, leg, arm } of legs) {
      leg.position.z = s * 0.21 * sin(a) * walk
      leg.position.y = 0.245 + Math.max(0, s * cos(a)) * 0.15 * walk
      const pose = s > 0 ? 2.21 + 0.13 * sin(time * 3) : 1.82
      arm.rotation.z = s * (pose * (1 - walk) + 0.36 * walk)
      arm.rotation.x = -0.52 + s * 0.76 * sin(a) * walk
    }
    return eyes
  }
}

export function startJourney(canvas) {
  const region = createRegion(canvas.parentElement)
  const wildlife = routeVisitors(region.wildlife)
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.autoClear = false
  renderer.setPixelRatio(Math.min(2, devicePixelRatio))
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 80)
  camera.position.set(0, 5.45, 17)
  camera.lookAt(0, 2.38, 0)
  scene.add(new T.HemisphereLight(0xfffaff, 0xc5c6ff, 1.63))
  place(scene, new T.DirectionalLight(0xfff4dc, 2.11), 4, 8, 6)
  place(scene, new T.DirectionalLight(0x8cbcff, 3.2), -4, 5, -5)
  const pair = group(scene)
  const player = trainer(pair),
    companion = oshawott(pair)
  // Contact shadows travel with the feet. The stars stay fixed in world space.
  for (const [x, z, r] of [
    [0.76, 0, 0.99],
    [-1.14, 0.73, 0.73],
  ]) {
    const shadow = oval(pair, 0x010212, x, -0.02, z, r, 0.014, r * 0.58)
    shadow.material.transparent = true
    shadow.material.opacity = 0.72
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const mobile = matchMedia('(max-width:767px)')
  const sections = Array.from(document.querySelectorAll('main section[data-stop]'))
  let stops = [],
    width,
    height,
    frame,
    prev = 0,
    distance = scrollY,
    walk = 0,
    phase = 0,
    turn = 0,
    facing = 1,
    dirty = true
  function measure() {
    width = canvas.clientWidth
    height = canvas.clientHeight
    renderer.setSize(width, height, false)
    camera.right = (4 * width) / height
    camera.left = -camera.right
    camera.updateProjectionMatrix()
    region.resize(width, height)
    stops = sections.map((node) => node.offsetTop)
    distance = scrollY
    walk = turn = 0
    facing = 1
    requestDraw()
  }
  const resize = new ResizeObserver(measure)
  resize.observe(canvas)
  document.querySelectorAll('main section').forEach((node) => {
    resize.observe(node)
  })
  measure()

  // Interpolate real section offsets so taller content never changes direction.
  function route(y) {
    const index = Math.max(
      0,
      stops.findLastIndex((top) => top <= y),
    )
    const next = stops[index + 1]
    return index + (next ? Math.max(0, y - stops[index]) / (next - stops[index]) : 0)
  }

  function requestDraw() {
    dirty = true
    frame ??= requestAnimationFrame(draw)
  }
  function draw(now) {
    frame = reduced.matches ? null : requestAnimationFrame(draw)
    if (
      !dirty &&
      Math.abs(distance - scrollY) < 0.05 &&
      walk < 0.002 &&
      Math.abs(turn) < 0.002 &&
      (reduced.matches || now - prev < 40)
    )
      return
    dirty = false
    const dt = Math.min(0.06, (now - prev) / 1000)
    prev = now
    const still = reduced.matches
    const time = still ? 0 : now / 1000
    const from = route(distance)
    distance = still ? scrollY : distance + (scrollY - distance) * (1 - Math.exp(-dt * 16))
    const progress = route(distance)
    const fraction = progress / (stops.length - 1)
    const scale = mobile.matches
      ? Math.min(height * 0.88, width * 0.6)
      : Math.min(width * 0.49, height * 0.81, 800)
    const x = mobile.matches
      ? width * (-0.09 + 0.18 * fraction)
      : Math.min(width * 0.23, 380) + width * 0.055 * fraction
    const travel = still ? 0 : (progress - from) * spacing
    if (Math.abs(travel) > 1e-4) facing = travel < 0 ? -1 : 1
    const speed = Math.min(1, Math.abs(travel) / Math.max(0.001, dt * 0.66))
    const ease = 1 - Math.exp(-dt * 16)
    walk = still ? 0 : walk + (speed - walk) * ease
    turn = still ? 0 : turn + (facing * walk * 1.38 - turn) * ease
    // Keep stepping forward in whichever direction the characters face. Limit cadence on fast trackpad flicks.
    const strides = (Math.abs(travel) * height) / scale / 1.65
    phase += Math.min(dt * 2.5, strides) * 2 * PI
    pair.scale.setScalar(scale / height)
    pair.position.x = ((still ? width * 0.22 : x) * 8) / height
    if (still && mobile.matches) pair.position.x = 0
    pair.position.y = 0.14
    const position = still ? Math.round(progress) : progress
    wildlife(position * spacing, time, mobile.matches, width / height)
    region.paint(renderer, position, mobile.matches)
    const eyes = [...player(phase, walk, time, turn), ...companion(phase, walk, time, turn)]
    eyes.forEach((eye, i) => {
      eye.scale.y = Math.min(1, 0.06 + Math.abs(((time + Math.floor(i / 2)) % 4) - 2) * 13)
    })
    renderer.render(scene, camera)
  }
  function onScroll() {
    if (reduced.matches) requestDraw()
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  reduced.addEventListener('change', requestDraw)
  return () => {
    window.removeEventListener('scroll', onScroll)
    reduced.removeEventListener('change', requestDraw)
    cancelAnimationFrame(frame)
    resize.disconnect()
    scene.traverse((o) => {
      if (o.isMesh) {
        if (o.geometry !== unitSphere) o.geometry.dispose()
        o.material.dispose()
      }
    })
    unitSphere.dispose()
    region.dispose()
    renderer.dispose()
  }
}

// Encounters stay attached to their stretch of the road, not the camera.
function routeVisitors(parent) {
  const visitors = []
  function pikachu(x, z, size, heading) {
    const base = group(parent, x, 0, z)
    base.scale.setScalar(size)
    base.rotation.y = heading
    const yellow = 0xffce17
    const body = group(base, 0, 0.56, 0)
    oval(body, yellow, 0, 0, 0, 0.492, 0.555, 0.406)
    const head = group(body, 0, 0.644, 0)
    oval(head, yellow, 0, 0, 0, 0.618, 0.515, 0.52)
    oval(head, ink, 0, -0.035, 0.521, 0.037, 0.021, 0.019)
    const ears = []
    for (const s of [-1, 1]) {
      const ear = group(head, s * 0.33, 0.33, 0)
      ears.push(ear)
      oval(ear, yellow, 0, 0.265, 0, 0.116, 0.387, 0.096)
      tube(ear, ink, 0, 0.648, 0, 0.01, 0.113, 0.327)
      oval(head, ink, s * 0.255, 0.04, 0.471, 0.083, 0.093, 0.049)
      oval(head, white, s * 0.255 - 0.024, 0.073, 0.516, 0.023, 0.028, 0.013)
      oval(head, 0xff3932, s * 0.425, -0.118, 0.352, 0.112, 0.109, 0.048).rotation.y = s * 0.708
      line(head, ink, 0.012, [
        [0, -0.094, 0.515],
        [s * 0.065, -0.13, 0.502],
        [s * 0.137, -0.099, 0.5],
      ])
      oval(body, yellow, s * 0.32, -0.006, 0.303, 0.117, 0.247, 0.14).rotation.z = -s * 0.34
      oval(base, yellow, s * 0.24, 0.091, 0.092, 0.141, 0.096, 0.252)
    }
    const tail = group(body, -0.24, -0.17, -0.28)
    const bolt = new T.Shape()
    ;[
      [0, 0],
      [-0.42, 0.14],
      [-0.27, 0.39],
      [-0.74, 0.554],
      [-0.57, 0.844],
      [-1.07, 1.024],
      [-0.98, 1.45],
      [-0.27, 1.016],
      [-0.454, 0.66],
      [0, 0.49],
      [-0.14, 0.219],
      [0, 0.14],
    ].forEach(([u, v], i) => {
      bolt[i ? 'lineTo' : 'moveTo'](u, v)
    })
    mesh(tail, new T.ExtrudeGeometry(bolt, { depth: 0.076, bevelEnabled: false }), yellow, 0, 0, 0)
    visitors.push({
      base,
      x,
      animate(t) {
        head.rotation.z = 0.12 * sin(t * 1.8)
        tail.rotation.z = 0.1 * sin(t * 2)
        ears[0].rotation.z = 0.48 + 0.12 * sin(t * 3)
        ears[1].rotation.z = -0.54 + 0.09 * cos(t * 3)
      },
    })
  }

  function mewtwo(x, z, size) {
    const base = group(parent, x, 0, z)
    base.scale.setScalar(size)
    const body = group(base)
    const pearl = 0xe3daef,
      violet = 0x9956be
    // biome-ignore lint/suspicious/noApproximativeNumericConstant: The radius is a model dimension.
    oval(body, pearl, 0, 1.62, 0, 0.434, 0.741, 0.331)
    oval(body, pearl, 0, 2.022, 0, 0.584, 0.354, 0.386)
    oval(body, violet, 0, 1.091, 0, 0.479, 0.43, 0.385)
    tube(body, pearl, 0, 2.407, 0, 0.163, 0.167, 0.425)
    const head = group(body, 0, 2.88, 0)
    oval(head, pearl, 0, 0, 0, 0.555, 0.53, 0.524)
    oval(head, pearl, 0, -0.269, 0.322, 0.323, 0.207, 0.274)
    line(head, ink, 0.014, [
      [-0.11, -0.308, 0.58],
      [0, -0.304, 0.6],
      [0.11, -0.308, 0.58],
    ])
    for (const s of [-1, 1]) {
      tube(head, pearl, s * 0.377, 0.449, -0.095, 0.085, 0.153, 0.524).rotation.z = -s * 0.304
      oval(head, white, s * 0.223, -0.076, 0.48, 0.161, 0.074, 0.047).rotation.z = s * 0.39
      oval(head, 0x661a98, s * 0.197, -0.08, 0.521, 0.046, 0.066, 0.026)
      oval(head, pearl, s * 0.25, 0.031, 0.461, 0.221, 0.078, 0.068).rotation.z = s * 0.43
      oval(body, pearl, s * 0.471, 0.924, 0, 0.302, 0.571, 0.362).rotation.z = -s * 0.35
      oval(body, pearl, s * 0.57, 0.379, 0.033, 0.152, 0.388, 0.153)
      oval(body, pearl, s * 0.57, 0.084, 0.119, 0.199, 0.103, 0.289)
      const arm = group(body, s * 0.507, 2.113, 0)
      arm.rotation.z = s * 0.391
      oval(arm, pearl, 0, -0.524, 0, 0.128, 0.64, 0.131)
      oval(arm, pearl, 0, -1.14, 0, 0.177, 0.21, 0.149)
      for (let j = -1; j <= 1; j++) oval(arm, pearl, j * 0.145, -1.292, 0.078, 0.093, 0.103, 0.096)
    }
    line(body, violet, 0.146, [
      [0, 1.09, -0.15],
      [-0.6, 0.66, -0.44],
      [-1.34, 0.84, -0.56],
      [-1.61, 1.84, -0.38],
      [-1.42, 2.28, -0.25],
    ])
    oval(body, violet, -1.419, 2.287, -0.25, 0.172, 0.265, 0.166).rotation.z = -0.55
    visitors.push({
      base,
      x,
      animate(t) {
        body.position.y = 0.55 + 0.149 * sin(t * 1.8)
        body.rotation.y = 0.33 + 0.21 * sin(t)
      },
    })
  }
  pikachu(1.27, -1.61, 0.72, 0.44)
  pikachu(14, -1.85, 0.58, -0.58)
  pikachu(28.87, -1.92, 0.78, 0.55)
  pikachu(30.08, -2.09, 0.53, -0.49)
  pikachu(45, -1.87, 0.62, -0.21)
  pikachu(57.43, -1.64, 0.69, 0.43)
  pikachu(71, -1.28, 0.58, 0.44)
  mewtwo(85.96, -1.29, 0.84)
  pikachu(103, -2.32, 0.61, -0.47)
  pikachu(113.7, -2.08, 0.83, 0.65)
  return (distance, time, mobile, aspect) => {
    for (const { base, x, animate } of visitors) {
      base.position.x = x + (mobile ? (x === 85.96 ? -4.84 : 2.18) : 0)
      base.visible = Math.abs(base.position.x - distance) < 8 * aspect + 5
      if (base.visible) animate(time + x)
    }
  }
}
