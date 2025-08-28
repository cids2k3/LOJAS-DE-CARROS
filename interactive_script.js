const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// --- Controle de Interação com o Mouse ---
window.addEventListener('mousemove', (e) => {
    const xPercent = e.clientX / window.innerWidth;
    const yPercent = e.clientY / window.innerHeight;

    // Atualiza as cores do gradiente
    const hue1 = 200 + (xPercent * 50);
    const hue2 = 280 + (yPercent * 50);
    document.documentElement.style.setProperty('--color-bg-1', `hsl(${hue1}, 90%, 60%)`);
    document.documentElement.style.setProperty('--color-bg-2', `hsl(${hue2}, 90%, 60%)`);

    // Calcula o efeito parallax para o card
    const parallaxX = (xPercent - 0.5) * -30; // -15px a +15px
    const parallaxY = (yPercent - 0.5) * -30; // -15px a +15px
    document.documentElement.style.setProperty('--parallax-x', `${parallaxX}px`);
    document.documentElement.style.setProperty('--parallax-y', `${parallaxY}px`);
});

// --- Animação de Partículas ---
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        // O 'z' simula a profundidade: afeta tamanho e velocidade
        this.z = Math.random() * 0.8 + 0.2; // de 0.2 a 1.0
        this.size = this.z * 3;
        this.speedX = (Math.random() - 0.5) * this.z;
        this.speedY = (Math.random() - 0.5) * this.z;
        this.opacity = this.z * 0.5;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Faz as partículas voltarem para a tela
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const particleCount = Math.floor((canvas.width * canvas.height) / 10000);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const particle of particles) {
        particle.update();
        particle.draw();
    }

    // Conecta partículas próximas
    for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
            const dx = particles[a].x - particles[b].x;
            const dy = particles[a].y - particles[b].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.strokeStyle = `rgba(255, 255, 255, ${1 - distance / 120})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(animate);
}

initParticles();
animate();