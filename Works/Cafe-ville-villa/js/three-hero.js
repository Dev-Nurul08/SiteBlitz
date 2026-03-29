/* ==========================================
   THREE.JS HERO PARTICLE SYSTEM
   Cafe Ville Villa
   ========================================== */

(function () {
  const canvas = document.getElementById('three-canvas');
  if (!canvas || !window.THREE) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  // Particle system
  const particleCount = window.innerWidth < 768 ? 800 : 2000;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);

  // Color palette: amber, orange, golden
  const palette = [
    { r: 0.96, g: 0.62, b: 0.04 }, // Amber
    { r: 0.92, g: 0.34, b: 0.05 }, // Orange-red
    { r: 0.99, g: 0.80, b: 0.30 }, // Golden Yellow
    { r: 0.98, g: 0.50, b: 0.10 }, // Warm orange
    { r: 0.85, g: 0.25, b: 0.08 }, // Deep burnt
  ];

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    // Spherical distribution
    const radius = Math.random() * 8 + 2;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3]     = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = radius * Math.cos(phi) - 3;

    const color = palette[Math.floor(Math.random() * palette.length)];
    colors[i3]     = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;

    sizes[i] = Math.random() * 3 + 0.5;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    size: 0.04,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // Secondary smaller particle field
  const bgParticleCount = window.innerWidth < 768 ? 300 : 800;
  const bgPositions = new Float32Array(bgParticleCount * 3);
  for (let i = 0; i < bgParticleCount; i++) {
    const i3 = i * 3;
    bgPositions[i3]     = (Math.random() - 0.5) * 30;
    bgPositions[i3 + 1] = (Math.random() - 0.5) * 20;
    bgPositions[i3 + 2] = (Math.random() - 0.5) * 10 - 5;
  }
  const bgGeo = new THREE.BufferGeometry();
  bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPositions, 3));

  const bgMat = new THREE.PointsMaterial({
    size: 0.015,
    color: 0xF59E0B,
    transparent: true,
    opacity: 0.3,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const bgParticles = new THREE.Points(bgGeo, bgMat);
  scene.add(bgParticles);

  // Mouse interaction
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth  - 0.5) * 0.5;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
  });

  // Touch support for mobile
  document.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    mouseX = (t.clientX / window.innerWidth  - 0.5) * 0.3;
    mouseY = (t.clientY / window.innerHeight - 0.5) * 0.3;
  });

  // Animation
  let frame = 0;
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();
    frame++;

    // Smooth mouse follow
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    // Slow continuous rotation
    particles.rotation.y = elapsed * 0.06 + targetX * 0.5;
    particles.rotation.x = elapsed * 0.04 + targetY * 0.3;
    particles.rotation.z = elapsed * 0.02;

    bgParticles.rotation.y = elapsed * 0.03;
    bgParticles.rotation.x = elapsed * 0.02;

    // Gentle camera drift
    camera.position.x = Math.sin(elapsed * 0.2) * 0.3;
    camera.position.y = Math.cos(elapsed * 0.15) * 0.2;

    // Pulsing opacity
    material.opacity = 0.65 + Math.sin(elapsed * 0.8) * 0.1;

    renderer.render(scene, camera);
  }

  animate();

  // Handle resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
})();
