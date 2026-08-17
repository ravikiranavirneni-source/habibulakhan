/* =====================================================
   JAVA LAB PORTFOLIO
   3D ANIMATED ENTRY SCENE
===================================================== */


/* =====================================================
   BASIC SETUP
===================================================== */

const container = document.getElementById("three-container");

let scene;
let camera;
let renderer;

let particles;
let particleGeometry;
let particleMaterial;

let floatingObjects = [];

let mouseX = 0;
let mouseY = 0;

let targetMouseX = 0;
let targetMouseY = 0;


/* =====================================================
   THREE.JS SCENE
===================================================== */

function initThreeJS() {

    /* ---------------------------------------------
       SCENE
    --------------------------------------------- */

    scene = new THREE.Scene();

    scene.fog = new THREE.FogExp2(
        0x050816,
        0.0018
    );


    /* ---------------------------------------------
       CAMERA
    --------------------------------------------- */

    camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        2000
    );

    camera.position.z = 500;


    /* ---------------------------------------------
       RENDERER
    --------------------------------------------- */

    renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setClearColor(
        0x000000,
        0
    );

    container.appendChild(
        renderer.domElement
    );


    /* ---------------------------------------------
       PARTICLE SYSTEM
    --------------------------------------------- */

    createParticles();


    /* ---------------------------------------------
       FLOATING 3D OBJECTS
    --------------------------------------------- */

    createFloatingObjects();


    /* ---------------------------------------------
       RESIZE
    --------------------------------------------- */

    window.addEventListener(
        "resize",
        handleResize
    );


    /* ---------------------------------------------
       MOUSE
    --------------------------------------------- */

    window.addEventListener(
        "mousemove",
        handleMouseMove
    );


    /* ---------------------------------------------
       START ANIMATION
    --------------------------------------------- */

    animate();
}


/* =====================================================
   CREATE PARTICLES
===================================================== */

function createParticles() {

    const particleCount =
        window.innerWidth < 700
        ? 1000
        : 2200;


    particleGeometry =
        new THREE.BufferGeometry();


    const positions =
        new Float32Array(
            particleCount * 3
        );


    const sizes =
        new Float32Array(
            particleCount
        );


    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        const i3 = i * 3;


        /* -----------------------------------------
           3D SPACE
        ----------------------------------------- */

        positions[i3] =
            (Math.random() - 0.5) * 1400;

        positions[i3 + 1] =
            (Math.random() - 0.5) * 900;

        positions[i3 + 2] =
            (Math.random() - 0.5) * 1000;


        sizes[i] =
            Math.random() * 2.5 + 0.5;
    }


    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
            positions,
            3
        )
    );


    particleGeometry.setAttribute(
        "size",
        new THREE.BufferAttribute(
            sizes,
            1
        )
    );


    /* -----------------------------------------
       PARTICLE MATERIAL
    ----------------------------------------- */

    particleMaterial =
        new THREE.PointsMaterial({

            color: 0x66d9ff,

            size: 2,

            transparent: true,

            opacity: 0.65,

            blending:
                THREE.AdditiveBlending,

            depthWrite: false
        });


    particles =
        new THREE.Points(
            particleGeometry,
            particleMaterial
        );


    scene.add(
        particles
    );
}


/* =====================================================
   FLOATING 3D OBJECTS
===================================================== */

function createFloatingObjects() {

    const objectCount =
        window.innerWidth < 700
        ? 12
        : 22;


    for (
        let i = 0;
        i < objectCount;
        i++
    ) {

        let geometry;


        /* -----------------------------------------
           RANDOM SHAPES
        ----------------------------------------- */

        const random =
            Math.floor(
                Math.random() * 4
            );


        if (random === 0) {

            geometry =
                new THREE.BoxGeometry(
                    8,
                    8,
                    8
                );

        }

        else if (random === 1) {

            geometry =
                new THREE.TetrahedronGeometry(
                    10,
                    0
                );

        }

        else if (random === 2) {

            geometry =
                new THREE.OctahedronGeometry(
                    9,
                    0
                );

        }

        else {

            geometry =
                new THREE.IcosahedronGeometry(
                    8,
                    0
                );
        }


        /* -----------------------------------------
           MATERIAL
        ----------------------------------------- */

        const material =
            new THREE.MeshBasicMaterial({

                color:
                    i % 2 === 0
                    ? 0xff7b00
                    : 0x00c3ff,

                wireframe: true,

                transparent: true,

                opacity: 0.35
            });


        const mesh =
            new THREE.Mesh(
                geometry,
                material
            );


        /* -----------------------------------------
           POSITION
        ----------------------------------------- */

        mesh.position.x =
            (Math.random() - 0.5) * 1200;

        mesh.position.y =
            (Math.random() - 0.5) * 700;

        mesh.position.z =
            (Math.random() - 0.5) * 700;


        /* -----------------------------------------
           ROTATION
        ----------------------------------------- */

        mesh.rotation.x =
            Math.random() * Math.PI;

        mesh.rotation.y =
            Math.random() * Math.PI;

        mesh.rotation.z =
            Math.random() * Math.PI;


        /* -----------------------------------------
           CUSTOM DATA
        ----------------------------------------- */

        mesh.userData = {

            rotationSpeedX:
                (Math.random() - 0.5)
                * 0.006,

            rotationSpeedY:
                (Math.random() - 0.5)
                * 0.008,

            rotationSpeedZ:
                (Math.random() - 0.5)
                * 0.005,

            floatSpeed:
                Math.random() * 0.015
                + 0.005,

            floatOffset:
                Math.random() * Math.PI * 2
        };


        scene.add(mesh);

        floatingObjects.push(mesh);
    }
}


/* =====================================================
   MOUSE MOVEMENT
===================================================== */

function handleMouseMove(event) {

    targetMouseX =
        (event.clientX / window.innerWidth)
        * 2 - 1;


    targetMouseY =
        (event.clientY / window.innerHeight)
        * 2 - 1;
}


/* =====================================================
   ANIMATION LOOP
===================================================== */

let clock =
    new THREE.Clock();


function animate() {

    requestAnimationFrame(
        animate
    );


    const elapsed =
        clock.getElapsedTime();


    /* -----------------------------------------
       SMOOTH MOUSE
    ----------------------------------------- */

    mouseX +=
        (targetMouseX - mouseX)
        * 0.03;

    mouseY +=
        (targetMouseY - mouseY)
        * 0.03;


    /* -----------------------------------------
       PARTICLE ROTATION
    ----------------------------------------- */

    if (particles) {

        particles.rotation.y =
            elapsed * 0.015
            + mouseX * 0.08;

        particles.rotation.x =
            mouseY * 0.04;
    }


    /* -----------------------------------------
       FLOATING OBJECTS
    ----------------------------------------- */

    floatingObjects.forEach(
        (object, index) => {

            object.rotation.x +=
                object.userData.rotationSpeedX;

            object.rotation.y +=
                object.userData.rotationSpeedY;

            object.rotation.z +=
                object.userData.rotationSpeedZ;


            object.position.y +=
                Math.sin(
                    elapsed *
                    object.userData.floatSpeed *
                    60 +
                    object.userData.floatOffset
                ) * 0.002;


            /* Mouse parallax */

            object.position.x +=
                (mouseX * 0.3)
                * (index % 3 === 0 ? 0.02 : 0.01);
        }
    );


    /* -----------------------------------------
       CAMERA PARALLAX
    ----------------------------------------- */

    camera.position.x +=
        (
            mouseX * 35 -
            camera.position.x
        ) * 0.025;


    camera.position.y +=
        (
            -mouseY * 20 -
            camera.position.y
        ) * 0.025;


    camera.lookAt(
        scene.position
    );


    /* -----------------------------------------
       RENDER
    ----------------------------------------- */

    renderer.render(
        scene,
        camera
    );
}


/* =====================================================
   WINDOW RESIZE
===================================================== */

function handleResize() {

    if (!camera || !renderer) {
        return;
    }


    camera.aspect =
        window.innerWidth /
        window.innerHeight;


    camera.updateProjectionMatrix();


    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );


    renderer.setPixelRatio(
        Math.min(
            window.devicePixelRatio,
            2
        )
    );
}


/* =====================================================
   PROFILE CARD 3D TILT
===================================================== */

const profileCard =
    document.getElementById(
        "profileCard"
    );


document.addEventListener(
    "mousemove",
    (event) => {

        if (!profileCard) {
            return;
        }


        const x =
            event.clientX /
            window.innerWidth -
            0.5;


        const y =
            event.clientY /
            window.innerHeight -
            0.5;


        const rotateX =
            -y * 12;


        const rotateY =
            x * 12;


        profileCard.style.transform =
            `
            perspective(900px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            `;
    }
);


/* =====================================================
   RESET CARD POSITION
===================================================== */

document.addEventListener(
    "mouseleave",
    () => {

        if (!profileCard) {
            return;
        }

        profileCard.style.transform =
            `
            perspective(900px)
            rotateX(0deg)
            rotateY(0deg)
            `;
    }
);


/* =====================================================
   ENTER JAVA LAB
===================================================== */

const enterButton =
    document.getElementById(
        "enterButton"
    );


const transitionScreen =
    document.getElementById(
        "transitionScreen"
    );


if (enterButton) {

    enterButton.addEventListener(
        "click",
        () => {

            /* -------------------------------------
               Activate transition
            ------------------------------------- */

            transitionScreen.classList.add(
                "active"
            );


            /* -------------------------------------
               Speed up particles
            ------------------------------------- */

            if (particles) {

                particles.scale.set(
                    2,
                    2,
                    2
                );
            }


            /* -------------------------------------
               Move camera forward
            ------------------------------------- */

            const startZ =
                camera.position.z;


            const targetZ =
                80;


            let progress = 0;


            function zoomCamera() {

                progress += 0.025;


                const eased =
                    1 -
                    Math.pow(
                        1 - progress,
                        3
                    );


                camera.position.z =
                    startZ +
                    (
                        targetZ -
                        startZ
                    ) *
                    eased;


                if (progress < 1) {

                    requestAnimationFrame(
                        zoomCamera
                    );

                }

            }


            zoomCamera();


            /* -------------------------------------
               Open dashboard
            ------------------------------------- */

            setTimeout(
                () => {

                    /*
                       CHANGE THIS PATH LATER
                       TO YOUR REAL DASHBOARD FILE
                    */

                    window.location.href =
                        "dashboard.html";

                },
                2300
            );

        }
    );
}


/* =====================================================
   KEYBOARD ENTER SUPPORT
===================================================== */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Enter" &&
            enterButton
        ) {

            enterButton.click();

        }

    }
);


/* =====================================================
   START
===================================================== */

initThreeJS();