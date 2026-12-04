const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
camera.position.set(0, 1.5, 6);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
container.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffeedd, 2.5);
mainLight.position.set(5, 8, 5);
scene.add(mainLight);

const rimLight = new THREE.DirectionalLight(0xd4af37, 2);
rimLight.position.set(-5, 3, -5);
scene.add(rimLight);

const perfumeGroup = new THREE.Group();

const glassGeo = new THREE.BoxGeometry(1.8, 2.3, 0.9);
const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.05,
    roughness: 0.05,
    transmission: 0.92,
    transparent: true,
    opacity: 1,
    ior: 1.5,
    thickness: 0.5
});
const bottleMesh = new THREE.Mesh(glassGeo, glassMat);
perfumeGroup.add(bottleMesh);

const liquidGeo = new THREE.BoxGeometry(1.55, 1.95, 0.7);
const liquidColors = [0xd4af37, 0x8b0000, 0x1e6b52, 0x4a2c82];
let currentColorIndex = 0;

const liquidMat = new THREE.MeshPhysicalMaterial({
    color: liquidColors[currentColorIndex],
    roughness: 0.1,
    transmission: 0.6,
    transparent: true,
    opacity: 0.85
});
const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
liquidMesh.position.y = -0.05;
perfumeGroup.add(liquidMesh);

const labelGeo = new THREE.PlaneGeometry(1.1, 1.2);
const labelMat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    metalness: 0.6,
    roughness: 0.3
});
const labelMesh = new THREE.Mesh(labelGeo, labelMat);
labelMesh.position.set(0, 0, 0.46);
perfumeGroup.add(labelMesh);

const borderGeo = new THREE.PlaneGeometry(1.18, 1.28);
const borderMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.9,
    roughness: 0.2
});
const borderMesh = new THREE.Mesh(borderGeo, borderMat);
borderMesh.position.set(0, 0, 0.455);
perfumeGroup.add(borderMesh);

const neckGeo = new THREE.CylinderGeometry(0.25, 0.28, 0.35, 32);
const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.95,
    roughness: 0.15
});
const neckMesh = new THREE.Mesh(neckGeo, goldMat);
neckMesh.position.y = 1.32;
perfumeGroup.add(neckMesh);

const capGeo = new THREE.BoxGeometry(0.75, 0.65, 0.75);
const capMat = new THREE.MeshStandardMaterial({
    color: 0x181818,
    metalness: 0.7,
    roughness: 0.2
});
const capMesh = new THREE.Mesh(capGeo, capMat);
capMesh.position.y = 1.82;
perfumeGroup.add(capMesh);

scene.add(perfumeGroup);

// تدوير الزجاجة بالسحب بالماوس أو التاتش باد
let isDragging = false;
let previousX = 0;
let previousY = 0;

renderer.domElement.addEventListener('pointerdown', (e) => {
    isDragging = true;
    previousX = e.clientX;
    previousY = e.clientY;
});

window.addEventListener('pointerup', () => {
    isDragging = false;
});

window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - previousX;
    const deltaY = e.clientY - previousY;
    perfumeGroup.rotation.y += deltaX * 0.01;
    perfumeGroup.rotation.x += deltaY * 0.008;
    previousX = e.clientX;
    previousY = e.clientY;
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    perfumeGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.1;
    if (!isDragging) {
        perfumeGroup.rotation.y += 0.004;
    }

    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
});

let cartCount = 0;
document.getElementById('add-to-cart').addEventListener('click', () => {
    cartCount++;
    document.getElementById('cart-count').textContent = cartCount;
});

document.getElementById('change-color').addEventListener('click', () => {
    currentColorIndex = (currentColorIndex + 1) % liquidColors.length;
    liquidMat.color.setHex(liquidColors[currentColorIndex]);
});