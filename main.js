import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Crear la escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Crear geometría y material para el cubo
/*
const geometry = new THREE.BoxGeometry(3, 1, 2);
const material = new THREE.MeshStandardMaterial({ color: 0x0828FF });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
*/

//Crear geometría y material para icosahedro
const geo_ico = new THREE.IcosahedronGeometry(1);
const mat_ico = new THREE.MeshStandardMaterial({ color: 0x0828FF });
const icosahedro = new THREE.Mesh(geo_ico, mat_ico);
scene.add(icosahedro);

//Crear geometríq y material para el Corazón
const shape = new THREE.Shape();
const x = -1;
const y = -2;
shape.moveTo(x + 2.5, y + 2.5);
shape.bezierCurveTo(x + 2.5, y + 2.5, x + 2, y, x, y);
shape.bezierCurveTo(x - 3, y, x - 3, y + 3.5, x - 3, y + 3.5);
shape.bezierCurveTo(x - 3, y + 5.5, x - 1.5, y + 7.7, x + 2.5, y + 9.5);
shape.bezierCurveTo(x + 6, y + 7.7, x + 8, y + 4.5, x + 8, y + 3.5);
shape.bezierCurveTo(x + 8, y + 3.5, x + 8, y, x + 5, y);
shape.bezierCurveTo(x + 3.5, y, x + 2.5, y + 2.5, x + 2.5, y + 2.5);
const extrudeSettings = {
  steps: 2,
  depth: 0.5,   // antes 2
  bevelEnabled: true,
  bevelThickness: 0.3,
  bevelSize: 0.3,
  bevelSegments: 2,
};

const geo_cor = new THREE.ExtrudeGeometry(shape, extrudeSettings);
const mat_cor = new THREE.MeshStandardMaterial({ color: 0xFF282C });
const corazon = new THREE.Mesh(geo_cor, mat_cor);
scene.add(corazon);

corazon.scale.set(0.2, 0.2, 0.2);


//Crear geometría y material para icosahedro
const geo_ico2 = new THREE.IcosahedronGeometry(1);
const mat_ico2 = new THREE.MeshStandardMaterial({ color: 0x2DFF98 });
const icosahedro2 = new THREE.Mesh(geo_ico2, mat_ico2);
scene.add(icosahedro2);

// Agregar una luz direccional y ajustar su posición
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(0, 0, 1).normalize(); //(x,y,z)
scene.add(directionalLight);

// Posicionar la cámara
camera.position.z = 5;
corazon.position.set(0, 0, 0);
icosahedro.position.set(4, 0, 0);
icosahedro2.position.set(-4, 0, 0);

// Función de animación con rotación y renderizado
function animate() {
    icosahedro.rotation.x += 0.01; // Rotación en eje X
    icosahedro.rotation.y += 0.01; // Rotación en eje Y
    corazon.rotation.x += 0.2; // Rotación en eje X
    icosahedro2.rotation.x += 0.1; // Rotación en eje X
    icosahedro2.rotation.y += 0.1; // Rotación en eje Y
    renderer.render(scene, camera);
}

// Iniciar la animación
renderer.setAnimationLoop(animate);