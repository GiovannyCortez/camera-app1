const video = document.getElementById('camera');
const shutterBtn = document.querySelector('.shutter');
const radialMenu = document.querySelector('.radial');
const thumbnail = document.getElementById('thumbnail');
const modeIndicator = document.querySelector('.mode-indicator');
const photoViewer = document.getElementById('photoViewer');
const fullPhoto = document.getElementById('fullPhoto');

let currentMode = 'normal';
let menuOpen = false;

// Iniciar cámara
async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
  } catch (err) {
    alert('No se pudo acceder a la cámara 😢');
  }
}
startCamera();

// Mostrar / ocultar menú
shutterBtn.addEventListener('click', () => {
  menuOpen = !menuOpen;
  radialMenu.classList.toggle('show', menuOpen);
});

// Cambiar modo
document.querySelectorAll('.mode').forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    currentMode = mode;
    video.style.filter = cameraModes[mode].filter;
    modeIndicator.textContent = cameraModes[mode].label.toUpperCase();

    // Animación rápida
    modeIndicator.style.opacity = '0.2';
    setTimeout(() => modeIndicator.style.opacity = '1', 300);

    radialMenu.classList.remove('show');
    menuOpen = false;
  });
});

// Tomar foto y descargar
shutterBtn.addEventListener('dblclick', async () => {
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.filter = cameraModes[currentMode].filter;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const photoURL = canvas.toDataURL('image/png');

  // Mostrar miniatura
  thumbnail.src = photoURL;

  // Descargar automáticamente
  const link = document.createElement('a');
  link.href = photoURL;
  link.download = `foto_${currentMode}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// Abrir imagen completa
thumbnail.addEventListener('click', () => {
  if (thumbnail.src) {
    fullPhoto.src = thumbnail.src;
    photoViewer.classList.add('show');
  }
});

// Cerrar al tocar fuera
photoViewer.addEventListener('click', () => {
  photoViewer.classList.remove('show');
});
