
/* =====================================
   STUDYHUB INTERACTIVE PERIODIC TABLE
===================================== */

const rawElements = `
H|Hydrogen|1.008|1s1
He|Helium|4.003|1s2
Li|Lithium|6.94|[He] 2s1
Be|Beryllium|9.012|[He] 2s2
B|Boron|10.81|[He] 2s2 2p1
C|Carbon|12.011|[He] 2s2 2p2
N|Nitrogen|14.007|[He] 2s2 2p3
O|Oxygen|15.999|[He] 2s2 2p4
F|Fluorine|18.998|[He] 2s2 2p5
Ne|Neon|20.180|[He] 2s2 2p6
Na|Sodium|22.990|[Ne] 3s1
Mg|Magnesium|24.305|[Ne] 3s2
Al|Aluminium|26.982|[Ne] 3s2 3p1
Si|Silicon|28.085|[Ne] 3s2 3p2
P|Phosphorus|30.974|[Ne] 3s2 3p3
S|Sulfur|32.06|[Ne] 3s2 3p4
Cl|Chlorine|35.45|[Ne] 3s2 3p5
Ar|Argon|39.95|[Ne] 3s2 3p6
K|Potassium|39.098|[Ar] 4s1
Ca|Calcium|40.078|[Ar] 4s2
Sc|Scandium|44.956|[Ar] 3d1 4s2
Ti|Titanium|47.867|[Ar] 3d2 4s2
V|Vanadium|50.942|[Ar] 3d3 4s2
Cr|Chromium|51.996|[Ar] 3d5 4s1
Mn|Manganese|54.938|[Ar] 3d5 4s2
Fe|Iron|55.845|[Ar] 3d6 4s2
Co|Cobalt|58.933|[Ar] 3d7 4s2
Ni|Nickel|58.693|[Ar] 3d8 4s2
Cu|Copper|63.546|[Ar] 3d10 4s1
Zn|Zinc|65.38|[Ar] 3d10 4s2
Ga|Gallium|69.723|[Ar] 3d10 4s2 4p1
Ge|Germanium|72.630|[Ar] 3d10 4s2 4p2
As|Arsenic|74.922|[Ar] 3d10 4s2 4p3
Se|Selenium|78.971|[Ar] 3d10 4s2 4p4
Br|Bromine|79.904|[Ar] 3d10 4s2 4p5
Kr|Krypton|83.798|[Ar] 3d10 4s2 4p6
Rb|Rubidium|85.468|[Kr] 5s1
Sr|Strontium|87.62|[Kr] 5s2
Y|Yttrium|88.906|[Kr] 4d1 5s2
Zr|Zirconium|91.222|[Kr] 4d2 5s2
Nb|Niobium|92.906|[Kr] 4d4 5s1
Mo|Molybdenum|95.95|[Kr] 4d5 5s1
Tc|Technetium|—|[Kr] 4d5 5s2
Ru|Ruthenium|101.07|[Kr] 4d7 5s1
Rh|Rhodium|102.91|[Kr] 4d8 5s1
Pd|Palladium|106.42|[Kr] 4d10
Ag|Silver|107.87|[Kr] 4d10 5s1
Cd|Cadmium|112.41|[Kr] 4d10 5s2
In|Indium|114.82|[Kr] 4d10 5s2 5p1
Sn|Tin|118.71|[Kr] 4d10 5s2 5p2
Sb|Antimony|121.76|[Kr] 4d10 5s2 5p3
Te|Tellurium|127.60|[Kr] 4d10 5s2 5p4
I|Iodine|126.90|[Kr] 4d10 5s2 5p5
Xe|Xenon|131.29|[Kr] 4d10 5s2 5p6
Cs|Caesium|132.91|[Xe] 6s1
Ba|Barium|137.33|[Xe] 6s2
La|Lanthanum|138.91|[Xe] 5d1 6s2
Ce|Cerium|140.12|[Xe] 4f1 5d1 6s2
Pr|Praseodymium|140.91|[Xe] 4f3 6s2
Nd|Neodymium|144.24|[Xe] 4f4 6s2
Pm|Promethium|—|[Xe] 4f5 6s2
Sm|Samarium|150.36|[Xe] 4f6 6s2
Eu|Europium|151.96|[Xe] 4f7 6s2
Gd|Gadolinium|157.25|[Xe] 4f7 5d1 6s2
Tb|Terbium|158.93|[Xe] 4f9 6s2
Dy|Dysprosium|162.50|[Xe] 4f10 6s2
Ho|Holmium|164.93|[Xe] 4f11 6s2
Er|Erbium|167.26|[Xe] 4f12 6s2
Tm|Thulium|168.93|[Xe] 4f13 6s2
Yb|Ytterbium|173.05|[Xe] 4f14 6s2
Lu|Lutetium|174.97|[Xe] 4f14 5d1 6s2
Hf|Hafnium|178.49|[Xe] 4f14 5d2 6s2
Ta|Tantalum|180.95|[Xe] 4f14 5d3 6s2
W|Tungsten|183.84|[Xe] 4f14 5d4 6s2
Re|Rhenium|186.21|[Xe] 4f14 5d5 6s2
Os|Osmium|190.23|[Xe] 4f14 5d6 6s2
Ir|Iridium|192.22|[Xe] 4f14 5d7 6s2
Pt|Platinum|195.08|[Xe] 4f14 5d9 6s1
Au|Gold|196.97|[Xe] 4f14 5d10 6s1
Hg|Mercury|200.59|[Xe] 4f14 5d10 6s2
Tl|Thallium|204.38|[Xe] 4f14 5d10 6s2 6p1
Pb|Lead|207.2|[Xe] 4f14 5d10 6s2 6p2
Bi|Bismuth|208.98|[Xe] 4f14 5d10 6s2 6p3
Po|Polonium|—|[Xe] 4f14 5d10 6s2 6p4
At|Astatine|—|[Xe] 4f14 5d10 6s2 6p5
Rn|Radon|—|[Xe] 4f14 5d10 6s2 6p6
Fr|Francium|—|[Rn] 7s1
Ra|Radium|—|[Rn] 7s2
Ac|Actinium|—|[Rn] 6d1 7s2
Th|Thorium|232.04|[Rn] 6d2 7s2
Pa|Protactinium|231.04|[Rn] 5f2 6d1 7s2
U|Uranium|238.03|[Rn] 5f3 6d1 7s2
Np|Neptunium|—|[Rn] 5f4 6d1 7s2
Pu|Plutonium|—|[Rn] 5f6 7s2
Am|Americium|—|[Rn] 5f7 7s2
Cm|Curium|—|[Rn] 5f7 6d1 7s2
Bk|Berkelium|—|[Rn] 5f9 7s2
Cf|Californium|—|[Rn] 5f10 7s2
Es|Einsteinium|—|[Rn] 5f11 7s2
Fm|Fermium|—|[Rn] 5f12 7s2
Md|Mendelevium|—|[Rn] 5f13 7s2
No|Nobelium|—|[Rn] 5f14 7s2
Lr|Lawrencium|—|[Rn] 5f14 7s2 7p1
Rf|Rutherfordium|—|[Rn] 5f14 6d2 7s2
Db|Dubnium|—|[Rn] 5f14 6d3 7s2
Sg|Seaborgium|—|[Rn] 5f14 6d4 7s2
Bh|Bohrium|—|[Rn] 5f14 6d5 7s2
Hs|Hassium|—|[Rn] 5f14 6d6 7s2
Mt|Meitnerium|—|[Rn] 5f14 6d7 7s2
Ds|Darmstadtium|—|[Rn] 5f14 6d9 7s1
Rg|Roentgenium|—|[Rn] 5f14 6d10 7s1
Cn|Copernicium|—|[Rn] 5f14 6d10 7s2
Nh|Nihonium|—|[Rn] 5f14 6d10 7s2 7p1
Fl|Flerovium|—|[Rn] 5f14 6d10 7s2 7p2
Mc|Moscovium|—|[Rn] 5f14 6d10 7s2 7p3
Lv|Livermorium|—|[Rn] 5f14 6d10 7s2 7p4
Ts|Tennessine|—|[Rn] 5f14 6d10 7s2 7p5
Og|Oganesson|—|[Rn] 5f14 6d10 7s2 7p6
`;

/* PERIODIC TABLE POSITIONS */

function getPosition(z) {

    if (z === 1) return [1, 1, 1];
    if (z === 2) return [1, 18, 1];

    if (z <= 10) {
        return [2, z <= 4 ? z - 2 : z + 8, 2];
    }

    if (z <= 18) {
        return [3, z <= 12 ? z - 10 : z, 3];
    }

    if (z <= 36) {
        return [4, z - 18, 4];
    }

    if (z <= 54) {
        return [5, z - 36, 5];
    }

    if (z <= 56) {
        return [6, z - 54, 6];
    }

    if (z <= 71) {
        return [9, z - 54, 6];
    }

    if (z <= 86) {
        return [6, z - 68, 6];
    }

    if (z <= 88) {
        return [7, z - 86, 7];
    }

    if (z <= 103) {
        return [10, z - 86, 7];
    }

    return [7, z - 100, 7];
}

/* ELEMENT CATEGORIES */

const categories = {
    alkali: "Alkali metals",
    alkaline: "Alkaline earth metals",
    transition: "d-block metals",
    post: "Post-transition metals",
    metalloid: "Metalloids",
    nonmetal: "Other nonmetals",
    halogen: "Halogens",
    noble: "Noble gases",
    lanthanide: "Lanthanides",
    actinide: "Actinides"
};

function getCategory(z, group) {

    if (z >= 57 && z <= 71) return "lanthanide";
    if (z >= 89 && z <= 103) return "actinide";

    if (group === 18) return "noble";
    if (group === 17) return "halogen";

    if ([1, 6, 7, 8, 15, 16, 34].includes(z)) {
        return "nonmetal";
    }

    if ([5, 14, 32, 33, 51, 52].includes(z)) {
        return "metalloid";
    }

    if (group === 1) return "alkali";
    if (group === 2) return "alkaline";

    if (group >= 3 && group <= 12) {
        return "transition";
    }

    return "post";
}

/* CREATE ELEMENT OBJECTS */

const elements = rawElements.trim()
    .split("\n")
    .map(function (line, index) {

        const [symbol, name, mass, configuration] =
            line.trim().split("|");

        const z = index + 1;

        const [row, column, period] = getPosition(z);

        const group = row >= 9 ? null : column;

        return {
            z,
            symbol,
            name,
            mass,
            configuration,
            row,
            column,
            period,
            group,
            category: getCategory(z, group)
        };

    });

/* ELECTRON CONFIGURATION FORMATTING */

function formatConfiguration(configuration) {

    const superscripts = {
        "0": "⁰",
        "1": "¹",
        "2": "²",
        "3": "³",
        "4": "⁴",
        "5": "⁵",
        "6": "⁶",
        "7": "⁷",
        "8": "⁸",
        "9": "⁹"
    };

    return configuration.replace(
        /([spdf])(\d+)/g,
        function (match, orbital, number) {

            return orbital + number.split("")
                .map(digit => superscripts[digit])
                .join("");

        }
    );

}

/* DOM ELEMENTS */

const grid = document.getElementById("periodic-grid");
const legend = document.getElementById("periodic-legend");
const details = document.getElementById("element-details");
const search = document.getElementById("element-search");
const count = document.getElementById("element-count");
const reset = document.getElementById("reset-elements");

let selectedElement = null;
let activeCategory = null;

/* SHOW ELEMENT INFORMATION */

function showElement(element) {

    selectedElement = element.z;

    document.querySelectorAll(".element-cell")
        .forEach(function (cell) {

            const selected =
                Number(cell.dataset.number) === element.z;

            cell.classList.toggle("selected", selected);
            cell.setAttribute("aria-pressed", selected);

        });

    const groupText = element.group === null
        ? "Inner series"
        : element.group;

    const massText = element.mass === "—"
        ? "No standard atomic weight"
        : element.mass;

    let note = "";

    if (element.z >= 104) {
        note = `
            <p class="element-note">
                Electronic configuration and chemical
                classification may be predicted.
            </p>
        `;
    }

    details.innerHTML = `
        <div class="element-detail-header">

            <div class="large-element ${element.category}">
                <small>${element.z}</small>
                <strong>${element.symbol}</strong>
                <span>${element.mass}</span>
            </div>

            <div>
                <h2>${element.name}</h2>
                <p>${categories[element.category]}</p>
            </div>

        </div>

        <div class="element-property-grid">

            <div>
                <small>Atomic Number</small>
                <strong>${element.z}</strong>
            </div>

            <div>
                <small>Relative Atomic Mass</small>
                <strong>${massText}</strong>
            </div>

            <div>
                <small>Group</small>
                <strong>${groupText}</strong>
            </div>

            <div>
                <small>Period</small>
                <strong>${element.period}</strong>
            </div>

            <div>
                <small>Protons</small>
                <strong>${element.z}</strong>
            </div>

            <div>
                <small>Electrons (Neutral Atom)</small>
                <strong>${element.z}</strong>
            </div>

        </div>

        <div class="element-configuration">
            <small>Electron Configuration</small>
            <strong>
                ${formatConfiguration(element.configuration)}
            </strong>
        </div>

        ${note}
    `;

}

/* BUILD PERIODIC TABLE */

for (let group = 1; group <= 18; group++) {

    const label = document.createElement("div");

    label.className = "periodic-group-label";
    label.textContent = group;
    label.style.gridColumn = group;
    label.style.gridRow = 1;

    grid.appendChild(label);

}

elements.forEach(function (element) {

    const button = document.createElement("button");

    button.type = "button";
    button.className =
        "element-cell " + element.category;

    button.style.gridColumn = element.column;
    button.style.gridRow = element.row + 1;

    button.dataset.number = element.z;

    button.setAttribute(
        "aria-label",
        element.name + ", atomic number " + element.z
    );

    button.setAttribute("aria-pressed", "false");

    button.innerHTML = `
        <span class="element-number">${element.z}</span>
        <strong class="element-symbol">${element.symbol}</strong>
        <span class="element-name">${element.name}</span>
        <span class="element-mass">${element.mass}</span>
    `;

    button.addEventListener("click", function () {
        showElement(element);
    });

    grid.appendChild(button);

});

/* LANTHANIDE AND ACTINIDE LABELS */

[
    [7, "57–71"],
    [8, "89–103"]
].forEach(function ([row, text]) {

    const marker = document.createElement("div");

    marker.className = "series-marker";
    marker.style.gridColumn = 3;
    marker.style.gridRow = row;
    marker.textContent = text;

    grid.appendChild(marker);

});

[
    [10, "Lanthanides"],
    [11, "Actinides"]
].forEach(function ([row, text]) {

    const marker = document.createElement("div");

    marker.className = "series-label";
    marker.style.gridColumn = "1 / 4";
    marker.style.gridRow = row;
    marker.textContent = text;

    grid.appendChild(marker);

});

/* SEARCH AND CATEGORY FILTERS */

function filterElements() {

    const query = search.value.trim().toLowerCase();

    let visibleCount = 0;

    elements.forEach(function (element) {

        const cell = grid.querySelector(
            `[data-number="${element.z}"]`
        );

        const matchesSearch =
            element.name.toLowerCase().includes(query) ||
            element.symbol.toLowerCase() === query ||
            String(element.z) === query;

        const matchesCategory =
            !activeCategory ||
            element.category === activeCategory;

        const matches = matchesSearch && matchesCategory;

        cell.classList.toggle("dimmed", !matches);

        if (matches) visibleCount++;

    });

    count.textContent =
        visibleCount + " of " + elements.length +
        " elements matching";

}

/* BUILD CLICKABLE LEGEND */

Object.entries(categories).forEach(function ([key, label]) {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "legend-button";

    button.setAttribute("aria-pressed", "false");

    button.innerHTML = `
        <span class="legend-colour ${key}"></span>
        ${label}
    `;

    button.addEventListener("click", function () {

        activeCategory = activeCategory === key
            ? null
            : key;

        legend.querySelectorAll("button")
            .forEach(function (item) {

                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");

            });

        if (activeCategory) {

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

        }

        filterElements();

    });

    legend.appendChild(button);

});

search.addEventListener("input", filterElements);

reset.addEventListener("click", function () {

    search.value = "";
    activeCategory = null;

    legend.querySelectorAll("button")
        .forEach(function (button) {

            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");

        });

    filterElements();

});

/* INITIAL ELEMENT */

filterElements();
showElement(elements[0]);
