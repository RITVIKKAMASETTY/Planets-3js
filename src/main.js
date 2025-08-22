// import "./style.css";
// import * as THREE from 'three';
// import gsap from 'gsap';
// import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader';

// // Scene, Camera, Renderer
// const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera(
//   40,
//   window.innerWidth / window.innerHeight,
//   0.1,
//   500
// );
// const renderer = new THREE.WebGLRenderer({
//   canvas: document.getElementById('canvas'),
//   antialias: true
// });
// renderer.setPixelRatio(window.devicePixelRatio);
// renderer.setSize(window.innerWidth, window.innerHeight);

// // HDR environment (only reflections, not background)
// const loader = new RGBELoader();
// loader.load(
//   'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/moonless_golf_1k.hdr',
//   function (texture) {
//     texture.mapping = THREE.EquirectangularReflectionMapping;
//     scene.environment = texture;
//     scene.background = null; // <- keep background empty so stars show
//   }
// );

// // Planet setup
// const radius = 1.2;
// const segments = 64;
// const textures = [
//   "./venusmap.jpg",
//   "./earth.jpg",
//   "./mars_1k_color.jpg",
//   "./jupitermap.jpg"
// ];
// const group = new THREE.Group();

// for (let i = 0; i < 4; i++) {
//   const geometry = new THREE.SphereGeometry(radius, segments, segments);
//   const texture = new THREE.TextureLoader().load(textures[i]);
//   const material = new THREE.MeshStandardMaterial({ map: texture });
// texture.colorSpace=THREE.SRGBColorSpace;
//   const sphere = new THREE.Mesh(geometry, material);
//   const angle = (i / 4) * Math.PI * 2;
//   sphere.position.x = Math.cos(angle) * 6;
//   sphere.position.z = Math.sin(angle) * 6;

//   group.add(sphere);
// }
// scene.rotation.x = 0.2;
// scene.add(group);

// // Camera position
// camera.position.z = 10;

// const starTexture = new THREE.TextureLoader().load("./starspaces.jpg", (tex) => {
//   tex.encoding = THREE.sRGBEncoding; // correct gamma
//   scene.background = tex;
// });
// renderer.outputEncoding = THREE.sRGBEncoding; // match gamma

// // Lighting for brightness
// const light = new THREE.DirectionalLight(0xffffff, 2);
// light.position.set(5, 5, 5);
// scene.add(light);

// const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
// scene.add(ambientLight);

// // Renderer brightness tweak
// renderer.toneMappingExposure = 2;

// // Window resize handling
// function onWindowResize() {
//   camera.aspect = window.innerWidth / window.innerHeight;
//   camera.updateProjectionMatrix();
//   renderer.setSize(window.innerWidth, window.innerHeight);
// }
// window.addEventListener('resize', onWindowResize);

// // Smooth GSAP rotation
// setInterval(() => {
//   gsap.to(group.rotation, {
//     y: group.rotation.y + Math.PI / 2,
//     duration: 2,
//     ease: "expo.easeInOut"
//   });
// }, 2000);

// // Animation loop
// function animate() {
//   requestAnimationFrame(animate);
//   renderer.render(scene, camera);
// }
// animate();

// // Initial resize
// onWindowResize();
// Fixed code with correct planet order matching the HTML
// Fixed code with correct planet order matching the HTML
import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader';
import { gsap } from 'gsap';

// Scene, Camera, Renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    40,
    window.innerWidth / window.innerHeight,
    0.1,
    500
);
const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById('canvas'),
    antialias: true
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// HDR environment
const loader = new RGBELoader();
loader.load(
    'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/moonless_golf_1k.hdr',
    function (texture) {
        texture.mapping = THREE.EquirectangularReflectionMapping;
        scene.environment = texture;
        scene.background = null;
    }
);

// Planet setup - FIXED ORDER to match HTML (Venus, Earth, Mars, Jupiter)
const radius = 1.2;
const segments = 64;
const textures = [
    "./venusmap.jpg",      // Index 0 - Venus (matches first card)
    "./earth.jpg",         // Index 1 - Earth (matches second card)
    "./mars_1k_color.jpg", // Index 2 - Mars (matches third card)
    "./jupitermap.jpg"     // Index 3 - Jupiter (matches fourth card)
];

const group = new THREE.Group();

for (let i = 0; i < 4; i++) {
    const geometry = new THREE.SphereGeometry(radius, segments, segments);
    const texture = new THREE.TextureLoader().load(textures[i]);
    const material = new THREE.MeshStandardMaterial({ map: texture });
    texture.colorSpace = THREE.SRGBColorSpace;
    const sphere = new THREE.Mesh(geometry, material);
    
    // Position planets in a circle
    const angle = (i / 4) * Math.PI * 2;
    sphere.position.x = Math.cos(angle) * 6;
    sphere.position.z = Math.sin(angle) * 6;
    
    // Store planet index for reference
    sphere.userData = { planetIndex: i };
    
    group.add(sphere);
}

scene.rotation.x = 0.2;
scene.add(group);

// Camera position
camera.position.z = 10;

// Star background
const starTexture = new THREE.TextureLoader().load("./starspaces.jpg", (tex) => {
    tex.encoding = THREE.sRGBEncoding;
    scene.background = tex;
});
renderer.outputEncoding = THREE.sRGBEncoding;

// Lighting for brightness
const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(5, 5, 5);
scene.add(light);
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// Renderer brightness tweak
renderer.toneMappingExposure = 2;

// Window resize handling
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onWindowResize);

// Dashboard control variables
let isRotating = true;
let rotationInterval;

// Modified rotation with correct planet alignment
function startRotation() {
    rotationInterval = setInterval(() => {
        if (isRotating) {
            gsap.to(group.rotation, {
                y: group.rotation.y + Math.PI / 2,
                duration: 2,
                ease: "expo.easeInOut"
            });
        }
    }, 2000);
}

// Control functions
function toggleRotation() {
    isRotating = !isRotating;
    const btn = document.querySelector('.control-btn');
    if (btn) {
        btn.textContent = isRotating ? 'Pause' : 'Play';
    }
}

function resetCamera() {
    gsap.to(camera.position, {
        x: 0, y: 0, z: 10,
        duration: 1.5,
        ease: "power2.out"
    });
    gsap.to(group.rotation, {
        y: 0, // Reset to show Venus (first planet) in front
        duration: 1.5,
        ease: "power2.out"
    });
}

// FIXED: Scroll-based animations with correct planet mapping
function handleScroll() {
    const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    const progressBar = document.getElementById('scrollProgress');
    if (progressBar) {
        progressBar.style.height = `${scrollPercent * 100}%`;
    }

    // Animate planet cards with CORRECT planet rotation
    const cards = document.querySelectorAll('.planet-card');
    cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
        
        if (isVisible) {
            card.classList.add('visible');
            
            // FIXED: Correct rotation to match planet order
            // Index 0 = Venus, 1 = Earth, 2 = Mars, 3 = Jupiter
            const targetRotation = -(index * Math.PI / 2);
            gsap.to(group.rotation, {
                y: targetRotation,
                duration: 1.5,
                ease: "power2.out"
            });
            
            // Stop auto-rotation when manually navigating
            if (isRotating) {
                isRotating = false;
                const btn = document.querySelector('.control-btn');
                if (btn) btn.textContent = 'Play';
            }
        }
    });

    // Parallax effect for camera
    const scrollY = window.scrollY;
    camera.position.y = scrollY * 0.001;
    
    // Dynamic lighting based on scroll
    light.intensity = 1.5 + Math.sin(scrollY * 0.001) * 0.5;
}

// Mouse interaction
let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    
    // Subtle camera movement based on mouse
    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.02;
});

// Individual planet rotation with realistic speeds
function rotatePlanets() {
    group.children.forEach((planet, index) => {
        // Different rotation speeds for each planet
        const rotationSpeeds = [
            0.002, // Venus (very slow)
            0.005, // Earth (moderate)
            0.004, // Mars (slightly slower than Earth)
            0.008  // Jupiter (faster)
        ];
        
        planet.rotation.y += rotationSpeeds[index];
        // planet.rotation.x += 0.001;
    });
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    rotatePlanets();
    renderer.render(scene, camera);
}

// Event listeners
window.addEventListener('scroll', handleScroll);

// Make functions global for HTML buttons
window.toggleRotation = toggleRotation;
window.resetCamera = resetCamera;

// ADDED: Function to manually navigate to specific planet
window.goToPlanet = function(planetIndex) {
    const targetRotation = -(planetIndex * Math.PI / 2);
    gsap.to(group.rotation, {
        y: targetRotation,
        duration: 1.5,
        ease: "power2.out"
    });
    
    // Scroll to corresponding card
    const cards = document.querySelectorAll('.planet-card');
    if (cards[planetIndex]) {
        cards[planetIndex].scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }
};

// Start everything
startRotation();
animate();
onWindowResize();
handleScroll();

console.log("Planet Explorer loaded - Planet order: Venus, Earth, Mars, Jupiter");