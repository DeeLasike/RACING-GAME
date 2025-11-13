// Racing Game with Two Players using Three.js
// Controls: Player 1 (WASD), Player 2 (Arrow Keys)

// --- Setup Scene ---
const WIDTH = 800;
const HEIGHT = 600;
const TRACK_WIDTH = 600;
const TRACK_HEIGHT = 400;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(WIDTH, HEIGHT);
document.getElementById('game-container').appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

const camera = new THREE.OrthographicCamera(
	WIDTH / -2, WIDTH / 2, HEIGHT / 2, HEIGHT / -2, 1, 1000
);
camera.position.z = 10;

// --- Track ---
const trackGeometry = new THREE.PlaneGeometry(TRACK_WIDTH, TRACK_HEIGHT);
const trackMaterial = new THREE.MeshBasicMaterial({ color: 0x444444 });
const track = new THREE.Mesh(trackGeometry, trackMaterial);
scene.add(track);

// --- Cars ---
function createCar(color) {
	const carGeometry = new THREE.BoxGeometry(40, 20, 1);
	const carMaterial = new THREE.MeshBasicMaterial({ color });
	const car = new THREE.Mesh(carGeometry, carMaterial);
	return car;
}

const car1 = createCar(0xff3333); // Red
const car2 = createCar(0x3333ff); // Blue

car1.position.set(-200, -150, 2);
car2.position.set(-200, 150, 2);

scene.add(car1);
scene.add(car2);

// --- Game State ---
const carSpeed = 4;
const carTurnSpeed = Math.PI / 32;
let car1Angle = 0;
let car2Angle = 0;

const keys = {};
window.addEventListener('keydown', e => { keys[e.code] = true; });
window.addEventListener('keyup', e => { keys[e.code] = false; });

function moveCar(car, angle, forward, left, right) {
	if (keys[forward]) {
		car.position.x += Math.cos(angle) * carSpeed;
		car.position.y += Math.sin(angle) * carSpeed;
	}
	if (keys[left]) angle -= carTurnSpeed;
	if (keys[right]) angle += carTurnSpeed;
	car.rotation.z = -angle;
	return angle;
}

// --- Finish Line ---
const finishGeometry = new THREE.PlaneGeometry(10, TRACK_HEIGHT);
const finishMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
const finishLine = new THREE.Mesh(finishGeometry, finishMaterial);
finishLine.position.x = TRACK_WIDTH / 2 - 20;
scene.add(finishLine);

let winner = null;

function checkWin(car, name) {
	if (car.position.x > TRACK_WIDTH / 2 - 40) {
		winner = name;
	}
}

// --- Game Loop ---
function animate() {
	if (!winner) {
		car1Angle = moveCar(car1, car1Angle, 'KeyW', 'KeyA', 'KeyD');
		car2Angle = moveCar(car2, car2Angle, 'ArrowUp', 'ArrowLeft', 'ArrowRight');
		checkWin(car1, 'Player 1');
		checkWin(car2, 'Player 2');
	}
	renderer.render(scene, camera);
	if (winner) {
		showWinner();
	} else {
		requestAnimationFrame(animate);
	}
}

function showWinner() {
	const div = document.createElement('div');
	div.style.position = 'absolute';
	div.style.top = '50%';
	div.style.left = '50%';
	div.style.transform = 'translate(-50%, -50%)';
	div.style.background = '#fff';
	div.style.padding = '32px';
	div.style.fontSize = '2em';
	div.style.borderRadius = '16px';
	div.innerText = winner + ' Wins!';
	document.body.appendChild(div);
}

animate();
