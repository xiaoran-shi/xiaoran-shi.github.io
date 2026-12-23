/* =======================================
   BRAIN CONTOUR ILLUSTRATION
======================================= */

const svgNS = "http://www.w3.org/2000/svg";

const hemisphere = document.getElementById("hemisphere");

for (let i = 0; i < 17; i++) {

    const contour = document.createElementNS(
        svgNS,
        "use"
    );

    const scale = 1 - i * 0.053;

    const offset = -3 * i;

    contour.setAttribute("href", "#contour");

    contour.setAttribute(
        "transform",
        "translate(" + offset + " 0) scale(" + scale + ")"
    );

    contour.setAttribute(
        "opacity",
        1 - i * 0.018
    );

    hemisphere.appendChild(contour);

}


/* =======================================
   ACTIVE NAVIGATION
======================================= */

const sections = document.querySelectorAll(
    "main section[id]"
);

const navLinks = document.querySelectorAll(
    ".nav-links a"
);

function updateNavigation() {

    let current = "home";

    sections.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top <= 180) {

            current = section.id;

        }

    });

    const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 3;

    if (atBottom) {

        current = "cv";

    }

    navLinks.forEach(link => {

        const selected =
            link.getAttribute("href") === "#" + current;

        link.classList.toggle("active", selected);

    });

}

window.addEventListener(
    "scroll",
    updateNavigation,
    { passive: true }
);

window.addEventListener(
    "resize",
    updateNavigation
);

updateNavigation();


/* =======================================
   BEYOND — GENERATIVE ART
======================================= */

function createArtwork(type) {

    let lines = "";

    let background;

    let stroke;

    let sun;

    if (type === 1) {

        background = "#e3e9df";

        stroke = "#35655f";

        sun = `
            <circle
                cx="250"
                cy="62"
                r="23"
                fill="#b55539"
            />
        `;

        for (let i = 0; i < 37; i++) {

            let y = 105 + i * 5;

            lines += `
                <path d="
                    M -10 ${y}
                    Q 90 ${y - 32 + i * 0.8}
                    180 ${y + 3}
                    T 370 ${y - 13}
                "/>
            `;

        }

    }


    if (type === 2) {

        background = "#eee1cf";

        stroke = "#91472e";

        sun = `
            <circle
                cx="76"
                cy="75"
                r="22"
                fill="#b55539"
            />
        `;

        for (let i = 0; i < 37; i++) {

            lines += `
                <path d="
                    M ${30 + i * 8} 280
                    C 410 140
                    0 130
                    ${70 + i * 7} -10
                "/>
            `;

        }

    }


    if (type === 3) {

        background = "#244c49";

        stroke = "#b5d1be";

        sun = `
            <circle
                cx="188"
                cy="109"
                r="23"
                fill="#efd7ac"
            />
        `;

        for (let i = 0; i < 37; i++) {

            lines += `
                <ellipse
                    cx="${181 + i * 0.8}"
                    cy="${145 + i * 0.8}"
                    rx="${6 + i * 6}"
                    ry="${3 + i * 2.8}"
                />
            `;

        }

    }


    return `

        <svg
            viewBox="0 0 360 270"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >

            <rect
                width="360"
                height="270"
                fill="${background}"
            />

            ${sun}

            <g
                fill="none"
                stroke="${stroke}"
                stroke-width="1.1"
            >

                ${lines}

            </g>

        </svg>

    `;

}


for (let i = 1; i <= 3; i++) {

    const artwork = document.getElementById("art" + i);

    if (artwork && !artwork.querySelector("img")) {

        artwork.innerHTML = createArtwork(i);

    }

}


/* =======================================
   FOOTER YEAR
======================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
