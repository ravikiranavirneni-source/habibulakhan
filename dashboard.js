/* =====================================================
   JAVA LAB PORTFOLIO
   DASHBOARD JAVASCRIPT
===================================================== */


/* =====================================================
   WEEK DATA
===================================================== */

const weeks = {

    1: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 01",
        pdf: "pdfs/week1.pdf"
    },

    2: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 02",
        pdf: "pdfs/week2.pdf"
    },

    3: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 03",
        pdf: "pdfs/week3.pdf"
    },

    4: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 04",
        pdf: "pdfs/week4.pdf"
    },

    5: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 05",
        pdf: "pdfs/week5.pdf"
    },

    6: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 06",
        pdf: "pdfs/week6.pdf"
    },

    7: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 07",
        pdf: "pdfs/week7.pdf"
    },

    8: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 08",
        pdf: "pdfs/week8.pdf"
    },

    9: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 09",
        pdf: "pdfs/week9.pdf"
    },

    10: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 10",
        pdf: "pdfs/week10.pdf"
    },

    11: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 11",
        pdf: "pdfs/week11.pdf"
    },

    12: {
        title: "Java Programming Lab",
        description: "Advanced Java Programming Laboratory — Week 12",
        pdf: "pdfs/week12.pdf"
    }

};


/* =====================================================
   CURRENT WEEK
===================================================== */

let currentWeek = 1;


/* =====================================================
   DOM ELEMENTS
===================================================== */

const weekItems =
    document.querySelectorAll(".week-item");

const pdfFrame =
    document.getElementById("pdfFrame");

const pdfLoading =
    document.getElementById("pdfLoading");

const pdfError =
    document.getElementById("pdfError");

const currentWeekName =
    document.getElementById("currentWeekName");

const experimentNumber =
    document.getElementById("experimentNumber");

const experimentTitle =
    document.getElementById("experimentTitle");

const experimentDescription =
    document.getElementById("experimentDescription");

const weekNumber =
    document.getElementById("weekNumber");

const statusWeek =
    document.getElementById("statusWeek");

const viewerFileName =
    document.getElementById("viewerFileName");

const viewerStatus =
    document.getElementById("viewerStatus");

const workspace =
    document.querySelector(".workspace");

const prevButton =
    document.getElementById("prevWeek");

const nextButton =
    document.getElementById("nextWeek");

const openPdfButton =
    document.getElementById("openPdf");

const fullscreenButton =
    document.getElementById("fullscreenButton");

const themeButton =
    document.getElementById("themeButton");


/* =====================================================
   FORMAT WEEK NUMBER
===================================================== */

function formatWeek(number) {

    return String(number).padStart(2, "0");

}


/* =====================================================
   UPDATE WEEK UI
===================================================== */

function updateWeekUI(week) {

    const data = weeks[week];

    if (!data) {
        return;
    }


    currentWeek = week;


    const formattedWeek =
        formatWeek(week);


    /* ---------------------------------------------
       UPDATE TEXT
    --------------------------------------------- */

    currentWeekName.textContent =
        `Week_${formattedWeek}`;


    experimentNumber.textContent =
        formattedWeek;


    experimentTitle.textContent =
        data.title;


    experimentDescription.textContent =
        data.description;


    weekNumber.textContent =
        formattedWeek;


    statusWeek.textContent =
        formattedWeek;


    viewerFileName.textContent =
        `week${week}.pdf`;


    /* ---------------------------------------------
       UPDATE ACTIVE SIDEBAR ITEM
    --------------------------------------------- */

    weekItems.forEach(item => {

        const itemWeek =
            Number(item.dataset.week);

        item.classList.toggle(
            "active",
            itemWeek === week
        );

    });


    /* ---------------------------------------------
       UPDATE PREVIOUS BUTTON
    --------------------------------------------- */

    if (week <= 1) {

        prevButton.disabled = true;

        prevButton.style.opacity = "0.35";

        prevButton.style.cursor = "not-allowed";

    } else {

        prevButton.disabled = false;

        prevButton.style.opacity = "1";

        prevButton.style.cursor = "pointer";

    }


    /* ---------------------------------------------
       UPDATE NEXT BUTTON
    --------------------------------------------- */

    if (week >= 12) {

        nextButton.disabled = true;

        nextButton.style.opacity = "0.35";

        nextButton.style.cursor = "not-allowed";

    } else {

        nextButton.disabled = false;

        nextButton.style.opacity = "1";

        nextButton.style.cursor = "pointer";

    }


    /* ---------------------------------------------
       LOAD PDF
    --------------------------------------------- */

    loadPDF(data.pdf);


    /* ---------------------------------------------
       SAVE CURRENT WEEK
    --------------------------------------------- */

    try {

        localStorage.setItem(
            "javaLabCurrentWeek",
            String(week)
        );

    } catch (error) {

        console.warn(
            "Could not save current week."
        );

    }


    /* ---------------------------------------------
       WORKSPACE ANIMATION
    --------------------------------------------- */

    workspace.classList.remove(
        "week-changing"
    );


    void workspace.offsetWidth;


    workspace.classList.add(
        "week-changing"
    );

}

// load pdf
function loadPDF(pdfPath) {

    // Reset viewer
    pdfError.classList.remove("show");

    pdfLoading.style.display = "flex";
    viewerStatus.textContent = "LOADING";

    // Clear old PDF
    pdfFrame.onload = null;
    pdfFrame.onerror = null;

    // Create fresh iframe source
    const finalPath =
        pdfPath + "?v=" + Date.now();

    // Load PDF
    pdfFrame.src = finalPath;

    // PDF successfully loaded
    pdfFrame.onload = function () {

        pdfLoading.style.display = "none";

        pdfError.classList.remove("show");

        viewerStatus.textContent = "READY";

    };

    // PDF failed
    pdfFrame.onerror = function () {

        pdfLoading.style.display = "none";

        pdfError.classList.add("show");

        viewerStatus.textContent = "ERROR";

    };

    // Safety timeout
    setTimeout(function () {

        if (pdfLoading.style.display !== "none") {

            pdfLoading.style.display = "none";

            viewerStatus.textContent = "CHECK FILE";

        }

    }, 10000);
}


    /* ---------------------------------------------
       FORCE NEW PDF LOAD
       
       Adding a cache-busting parameter prevents
       browser caching from causing the old
       week/PDF switching problem.
    --------------------------------------------- */

    const separator =
        pdfPath.includes("?")
        ? "&"
        : "?";


    const finalPath =
        `${pdfPath}${separator}v=${Date.now()}`;


    /* ---------------------------------------------
       CLEAR OLD PDF
    --------------------------------------------- */

    pdfFrame.src =
        "about:blank";


    /* ---------------------------------------------
       Small delay ensures iframe completely resets
    --------------------------------------------- */

    setTimeout(() => {

        pdfFrame.src =
            finalPath;

    }, 50);


    /* ---------------------------------------------
       LOADING TIMEOUT
    --------------------------------------------- */

    const loadingTimeout =
        setTimeout(() => {

            if (
                pdfLoading.style.display !==
                "none"
            ) {

                pdfLoading.style.display =
                    "none";

                viewerStatus.textContent =
                    "CHECK FILE";

            }

        }, 8000);


    /* ---------------------------------------------
       PDF LOAD EVENT
    --------------------------------------------- */

    pdfFrame.onload = () => {

        clearTimeout(
            loadingTimeout
        );


        pdfLoading.style.display =
            "none";


        pdfError.classList.remove(
            "show"
        );


        viewerStatus.textContent =
            "READY";

    };


    /* ---------------------------------------------
       PDF ERROR
    --------------------------------------------- */

    pdfFrame.onerror = () => {

        clearTimeout(
            loadingTimeout
        );


        pdfLoading.style.display =
            "none";


        pdfError.classList.add(
            "show"
        );


        viewerStatus.textContent =
            "ERROR";

    };

}


/* =====================================================
   WEEK CLICK
===================================================== */

weekItems.forEach(item => {

    item.addEventListener(
        "click",
        () => {

            const selectedWeek =
                Number(item.dataset.week);


            if (
                selectedWeek >= 1 &&
                selectedWeek <= 12
            ) {

                updateWeekUI(
                    selectedWeek
                );

            }

        }
    );

});


/* =====================================================
   PREVIOUS WEEK
===================================================== */

prevButton.addEventListener(
    "click",
    () => {

        if (currentWeek > 1) {

            updateWeekUI(
                currentWeek - 1
            );

        }

    }
);


/* =====================================================
   NEXT WEEK
===================================================== */

nextButton.addEventListener(
    "click",
    () => {

        if (currentWeek < 12) {

            updateWeekUI(
                currentWeek + 1
            );

        }

    }
);


/* =====================================================
   OPEN PDF
===================================================== */

openPdfButton.addEventListener(
    "click",
    () => {

        const data =
            weeks[currentWeek];


        if (!data) {
            return;
        }


        window.open(
            data.pdf,
            "_blank",
            "noopener,noreferrer"
        );

    }
);


/* =====================================================
   FULLSCREEN
===================================================== */

fullscreenButton.addEventListener(
    "click",
    async () => {

        try {

            if (!document.fullscreenElement) {

                await document.documentElement
                    .requestFullscreen();

            } else {

                await document.exitFullscreen();

            }

        } catch (error) {

            console.warn(
                "Fullscreen unavailable:",
                error
            );

        }

    }
);


/* =====================================================
   FULLSCREEN ICON UPDATE
===================================================== */

document.addEventListener(
    "fullscreenchange",
    () => {

        if (
            document.fullscreenElement
        ) {

            fullscreenButton.textContent =
                "⛶";

        } else {

            fullscreenButton.textContent =
                "⛶";

        }

    }
);


/* =====================================================
   THEME BUTTON
===================================================== */

let lightTheme =
    false;


themeButton.addEventListener(
    "click",
    () => {

        lightTheme =
            !lightTheme;


        document.body.classList.toggle(
            "light-theme",
            lightTheme
        );

    }
);


/* =====================================================
   KEYBOARD NAVIGATION
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        /* -----------------------------------------
           LEFT ARROW
        ----------------------------------------- */

        if (
            event.key === "ArrowLeft" &&
            currentWeek > 1
        ) {

            updateWeekUI(
                currentWeek - 1
            );

        }


        /* -----------------------------------------
           RIGHT ARROW
        ----------------------------------------- */

        if (
            event.key === "ArrowRight" &&
            currentWeek < 12
        ) {

            updateWeekUI(
                currentWeek + 1
            );

        }

    }
);


/* =====================================================
   RESTORE LAST OPENED WEEK
===================================================== */

function restoreLastWeek() {

    let savedWeek = 1;


    try {

        const stored =
            localStorage.getItem(
                "javaLabCurrentWeek"
            );


        if (stored !== null) {

            const parsed =
                Number(stored);


            if (
                Number.isInteger(parsed) &&
                parsed >= 1 &&
                parsed <= 12
            ) {

                savedWeek = parsed;

            }

        }

    } catch (error) {

        console.warn(
            "Could not restore saved week."
        );

    }


    updateWeekUI(
        savedWeek
    );

}


/* =====================================================
   INITIALIZE DASHBOARD
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        restoreLastWeek();

    }
);