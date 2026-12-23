document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
}), { threshold: .05 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// 3D card tilt
document.querySelectorAll(".card").forEach(c => {
    c.addEventListener("mousemove", e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(700px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg) scale(1.03)`;
    });
    c.addEventListener("mouseleave", () => c.style.transform = "");
});

// 3D background
if (window.THREE) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, .1, 100);
    camera.position.z = 14;
    const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("bg"), antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

    const wire = (geo, color, opacity) => new THREE.Mesh(geo,
        new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity }));

    const globe = wire(new THREE.IcosahedronGeometry(5, 2), 0x1677ff, .18);
    scene.add(globe);

    const shapes = [];
    const geos = [new THREE.TorusGeometry(.8, .25, 10, 30), new THREE.OctahedronGeometry(.9), new THREE.BoxGeometry(1, 1, 1)];
    for (let i = 0; i < 14; i++) {
        const s = wire(geos[i % 3], i % 2 ? 0x0b1f4d : 0x1677ff, .3);
        s.position.set((Math.random() - .5) * 28, (Math.random() - .5) * 16, (Math.random() - .5) * 8 - 2);
        s.userData = { y: s.position.y, speed: .5 + Math.random() };
        shapes.push(s);
        scene.add(s);
    }

    const pos = new Float32Array(1500 * 3).map(() => (Math.random() - .5) * 40);
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x1677ff, size: .07 }));
    scene.add(stars);

    let mx = 0, my = 0;
    addEventListener("pointermove", e => {
        mx = e.clientX / innerWidth - .5;
        my = e.clientY / innerHeight - .5;
    });

    const resize = () => {
        renderer.setSize(innerWidth, innerHeight);
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
    };
    addEventListener("resize", resize);
    resize();

    (function animate(t = 0) {
        requestAnimationFrame(animate);
        const s = t * .001;
        globe.rotation.set(s * .1, s * .15, 0);
        stars.rotation.y = s * .03;
        shapes.forEach(o => {
            o.rotation.x = o.rotation.y = s * o.userData.speed * .4;
            o.position.y = o.userData.y + Math.sin(s * o.userData.speed) * .7;
        });
        camera.position.x += (mx * 4 - camera.position.x) * .04;
        camera.position.y += (-my * 3 - camera.position.y) * .04;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
    })();
}// Contact form opens the visitor's email app
const COMPANY_EMAIL = "hello@example.com"; // change to your email
const form = document.getElementById("form");

if (form) {
    form.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const msg = document.getElementById("msg").value;
        const body = `${msg}\n\nFrom: ${name} (${email})`;
        location.href = `mailto:${COMPANY_EMAIL}?subject=Website enquiry&body=${encodeURIComponent(body)}`;
    });
}