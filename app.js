/* ============================================
   GeoVista 3D — Interactive City Viewer
   Built with deck.gl + MapLibre + OpenStreetMap
   ============================================ */

// ============================================
// CITY CONFIGURATION
// ============================================
const CITIES = {
    nyc: {
        name: 'New York City',
        country: 'USA',
        center: [-74.006, 40.7128],
        zoom: 14.5,
        pitch: 60,
        bearing: -20,
        bbox: { s: 40.70, w: -74.02, n: 40.73, e: -73.99 }
    },
    london: {
        name: 'London',
        country: 'UK',
        center: [-0.1276, 51.5074],
        zoom: 14.5,
        pitch: 60,
        bearing: 30,
        bbox: { s: 51.50, w: -0.14, n: 51.52, e: -0.11 }
    },
    tokyo: {
        name: 'Tokyo',
        country: 'Japan',
        center: [139.6917, 35.6895],
        zoom: 14.5,
        pitch: 60,
        bearing: 15,
        bbox: { s: 35.67, w: 139.67, n: 35.71, e: 139.71 }
    },
    paris: {
        name: 'Paris',
        country: 'France',
        center: [2.3522, 48.8566],
        zoom: 14.5,
        pitch: 60,
        bearing: -10,
        bbox: { s: 48.84, w: 2.33, n: 48.87, e: 2.37 }
    },
    dubai: {
        name: 'Dubai',
        country: 'UAE',
        center: [55.2708, 25.2048],
        zoom: 14,
        pitch: 60,
        bearing: 25,
        bbox: { s: 25.19, w: 55.26, n: 25.22, e: 55.29 }
    },
    singapore: {
        name: 'Singapore',
        country: 'Singapore',
        center: [103.8198, 1.3521],
        zoom: 14.5,
        pitch: 60,
        bearing: -15,
        bbox: { s: 1.34, w: 103.80, n: 1.36, e: 103.84 }
    },
    chicago: {
        name: 'Chicago',
        country: 'USA',
        center: [-87.6298, 41.8781],
        zoom: 14.5,
        pitch: 60,
        bearing: 20,
        bbox: { s: 41.86, w: -87.65, n: 41.89, e: -87.61 }
    },
    sydney: {
        name: 'Sydney',
        country: 'Australia',
        center: [151.2093, -33.8688],
        zoom: 14.5,
        pitch: 60,
        bearing: -30,
        bbox: { s: -33.89, w: 151.19, n: -33.84, e: 151.23 }
    }
};

// ============================================
// GLOBAL STATE
// ============================================
let map = null;
let deckOverlay = null;
let currentCity = 'nyc';
let extrusionScale = 1.0;
let showLabels = true;
let buildingData = [];

// ============================================
// DOM REFERENCES
// ============================================
const loader = document.getElementById('loader');
const loaderStatus = document.getElementById('loader-status');
const loaderBar = document.getElementById('loader-bar');
const citySelect = document.getElementById('city-select');
const extrusionSlider = document.getElementById('extrusion-scale');
const extrusionValue = document.getElementById('extrusion-value');
const showLabelsToggle = document.getElementById('show-labels');
const resetBtn = document.getElementById('reset-view');
const buildingCountEl = document.getElementById('building-count');
const tooltip = document.getElementById('tooltip');

// ============================================
// LOADER UTILITIES
// ============================================
function setLoaderProgress(percent, message) {
    loaderBar.style.width = percent + '%';
    if (message) loaderStatus.textContent = message;
}

function hideLoader() {
    setLoaderProgress(100, 'Ready!');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 400);
}

function showLoader(message) {
    loader.classList.remove('hidden');
    setLoaderProgress(10, message);
}

// ============================================
// HEIGHT PARSING
// ============================================
function parseHeight(tags) {
    let raw = tags.height || tags['building:height'] || tags['roof:height'] || '';

    if (raw) {
        const match = String(raw).match(/([0-9]+\.?[0-9]*)/);
        if (match) {
            let val = parseFloat(match[1]);
            const lower = String(raw).toLowerCase();
            if (lower.includes('ft') || lower.includes("'")) {
                val = val * 0.3048;
            } else if (lower.includes('m')) {
                // meters
            } else if (val > 80 && !lower.includes('m')) {
                val = val * 0.3048;
            }
            return val;
        }
    }

    const levels = tags['building:levels'] || tags.levels || tags['roof:levels'];
    if (levels) {
        const l = parseFloat(levels);
        if (!isNaN(l) && l > 0) {
            return l * 3.5;
        }
    }

    const type = (tags.building || '').toLowerCase();
    if (type === 'skyscraper' || type === 'tower') return 150;
    if (type === 'high-rise' || type === 'apartments') return 45;
    if (type === 'office') return 35;
    if (type === 'commercial') return 25;
    if (type === 'industrial') return 20;
    if (type === 'residential') return 15;
    if (type === 'house' || type === 'detached') return 9;

    return 12;
}

// ============================================
// COLOR GRADIENT (Height-based)
// ============================================
function getColorForHeight(height) {
    const stops = [
        { h: 0,    color: [26, 35, 126] },
        { h: 15,   color: [57, 73, 171] },
        { h: 30,   color: [0, 172, 193] },
        { h: 60,   color: [0, 212, 170] },
        { h: 120,  color: [105, 240, 174] },
        { h: 250,  color: [185, 246, 202] },
    ];

    for (let i = 0; i < stops.length - 1; i++) {
        if (height <= stops[i + 1].h) {
            const t = (height - stops[i].h) / (stops[i + 1].h - stops[i].h);
            return [
                Math.round(stops[i].color[0] + t * (stops[i + 1].color[0] - stops[i].color[0])),
                Math.round(stops[i].color[1] + t * (stops[i + 1].color[1] - stops[i].color[1])),
                Math.round(stops[i].color[2] + t * (stops[i + 1].color[2] - stops[i].color[2])),
                220
            ];
        }
    }
    return [185, 246, 202, 220];
}

// ============================================
// OSM → GEOJSON CONVERTER
// ============================================
function osmToGeoJSON(osmData) {
    const nodes = {};
    const ways = [];

    osmData.elements.forEach(el => {
        if (el.type === 'node') {
            nodes[el.id] = [el.lon, el.lat];
        }
    });

    osmData.elements.forEach(el => {
        if (el.type === 'way' && el.tags && el.tags.building && el.nodes) {
            const coords = el.nodes.map(nid => nodes[nid]).filter(Boolean);
            if (coords.length >= 3) {
                const first = coords[0];
                const last = coords[coords.length - 1];
                if (first[0] !== last[0] || first[1] !== last[1]) {
                    coords.push([first[0], first[1]]);
                }

                const height = parseHeight(el.tags);
                ways.push({
                    type: 'Feature',
                    properties: {
                        height: height,
                        levels: el.tags['building:levels'] || el.tags.levels || '?',
                        name: el.tags.name || el.tags['addr:street'] || 'Building',
                        type: el.tags.building,
                        color: getColorForHeight(height)
                    },
                    geometry: {
                        type: 'Polygon',
                        coordinates: [coords]
                    }
                });
            }
        }
    });

    return ways;
}

// ============================================
// GENERATE DEMO BUILDINGS (Fallback)
// ============================================
function generateDemoBuildings(cityKey) {
    const city = CITIES[cityKey];
    const bbox = city.bbox;
    const buildings = [];
    const count = 400;

    let seed = cityKey.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    const rand = () => {
        seed = (seed * 16807 + 0) % 2147483647;
        return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
        const cx = bbox.w + rand() * (bbox.e - bbox.w);
        const cy = bbox.s + rand() * (bbox.n - bbox.s);
        const w = 0.0005 + rand() * 0.002;
        const h = 0.0005 + rand() * 0.002;
        const buildingHeight = 5 + rand() * rand() * rand() * 200;

        const coords = [
            [cx - w/2, cy - h/2],
            [cx + w/2, cy - h/2],
            [cx + w/2, cy + h/2],
            [cx - w/2, cy + h/2],
            [cx - w/2, cy - h/2]
        ];

        buildings.push({
            type: 'Feature',
            properties: {
                height: buildingHeight,
                levels: Math.round(buildingHeight / 3.5),
                name: 'Building ' + (i + 1),
                type: buildingHeight > 80 ? 'skyscraper' : (buildingHeight > 30 ? 'high-rise' : 'residential'),
                color: getColorForHeight(buildingHeight),
                isDemo: true
            },
            geometry: {
                type: 'Polygon',
                coordinates: [coords]
            }
        });
    }

    return buildings;
}

// ============================================
// FETCH OSM DATA
// ============================================
async function fetchOSMBuildings(cityKey) {
    const city = CITIES[cityKey];
    const bbox = city.bbox;

    const query = '[out:json][timeout:30];(way["building"](' + 
        bbox.s + ',' + bbox.w + ',' + bbox.n + ',' + bbox.e + 
        '););out body;>;out skel qt;';

    setLoaderProgress(30, 'Querying OpenStreetMap...');

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 35000);

        const response = await fetch('https://overpass-api.de/api/interpreter', {
            method: 'POST',
            body: query,
            signal: controller.signal,
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });

        clearTimeout(timeoutId);

        if (!response.ok) throw new Error('Overpass API error: ' + response.status);

        setLoaderProgress(60, 'Processing building data...');
        const data = await response.json();
        const features = osmToGeoJSON(data);

        if (features.length === 0) {
            throw new Error('No buildings found');
        }

        setLoaderProgress(80, 'Loaded ' + features.length + ' buildings');
        return features;

    } catch (err) {
        console.warn('OSM fetch failed, using demo data:', err.message);
        setLoaderProgress(50, 'Using demo data (API limit)...');
        const demo = generateDemoBuildings(cityKey);
        setLoaderProgress(80, 'Generated ' + demo.length + ' demo buildings');
        return demo;
    }
}

// ============================================
// BUILD DECK.GL LAYERS
// ============================================
function createBuildingLayer(data) {
    return new deck.PolygonLayer({
        id: 'buildings',
        data: data,
        extruded: true,
        wireframe: false,
        filled: true,
        getPolygon: d => d.geometry.coordinates[0],
        getElevation: d => d.properties.height * extrusionScale,
        getFillColor: d => d.properties.color,
        getLineColor: [255, 255, 255, 30],
        lineWidthMinPixels: 0.5,
        material: {
            ambient: 0.4,
            diffuse: 0.6,
            shininess: 32,
            specularColor: [255, 255, 255]
        },
        transitions: {
            getElevation: 600,
            getFillColor: 600
        },
        pickable: true,
        onHover: info => handleHover(info),
        highlightColor: [0, 212, 170, 180],
        autoHighlight: true,
        parameters: {
            depthTest: true,
            blend: true,
            blendFunc: [770, 771]
        }
    });
}

function createLabelLayer(data) {
    if (!showLabels) return null;

    const tallBuildings = data.filter(d => d.properties.height > 50);

    return new deck.TextLayer({
        id: 'labels',
        data: tallBuildings,
        getPosition: d => {
            const coords = d.geometry.coordinates[0];
            let sumX = 0, sumY = 0;
            coords.forEach(c => { sumX += c[0]; sumY += c[1]; });
            return [sumX / coords.length, sumY / coords.length, d.properties.height * extrusionScale];
        },
        getText: d => d.properties.name || '',
        getSize: 12,
        getColor: [255, 255, 255, 200],
        getAngle: 0,
        getTextAnchor: 'middle',
        getAlignmentBaseline: 'center',
        billboard: true,
        fontFamily: 'Inter, sans-serif',
        fontWeight: '600',
        pickable: false,
        parameters: {
            depthTest: false
        }
    });
}

// ============================================
// TOOLTIP HANDLER
// ============================================
function handleHover(info) {
    if (info.object && info.coordinate) {
        const p = info.object.properties;
        const heightM = Math.round(p.height);
        const heightFt = Math.round(heightM * 3.28084);
        const isDemo = p.isDemo ? '<span style="color:#ffa502;font-size:0.7em"> (Demo)</span>' : '';

        tooltip.innerHTML = 
            '<div class="tooltip-building">' + p.name + isDemo + '</div>' +
            '<div class="tooltip-height">' + heightM + 'm / ' + heightFt + 'ft</div>' +
            '<div class="tooltip-levels">' + p.levels + ' floors &bull; ' + p.type + '</div>';

        tooltip.style.left = (info.x + 15) + 'px';
        tooltip.style.top = (info.y + 15) + 'px';
        tooltip.classList.add('visible');
        document.body.style.cursor = 'pointer';
    } else {
        tooltip.classList.remove('visible');
        document.body.style.cursor = 'default';
    }
}

// ============================================
// UPDATE MAP
// ============================================
function updateLayers() {
    if (!deckOverlay || !buildingData.length) return;

    const layers = [createBuildingLayer(buildingData)];
    const labelLayer = createLabelLayer(buildingData);
    if (labelLayer) layers.push(labelLayer);

    deckOverlay.setProps({ layers: layers });
}

async function loadCity(cityKey) {
    showLoader('Loading ' + CITIES[cityKey].name + '...');
    currentCity = cityKey;

    const city = CITIES[cityKey];

    map.flyTo({
        center: city.center,
        zoom: city.zoom,
        pitch: city.pitch,
        bearing: city.bearing,
        duration: 2000,
        essential: true
    });

    buildingData = await fetchOSMBuildings(cityKey);
    buildingCountEl.textContent = buildingData.length.toLocaleString();

    updateLayers();

    hideLoader();
}

// ============================================
// INITIALIZE MAP
// ============================================
function initMap() {
    const city = CITIES[currentCity];

    map = new maplibregl.Map({
        container: 'map-container',
        style: {
            version: 8,
            sources: {
                'carto-dark': {
                    type: 'raster',
                    tiles: [
                        'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
                        'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
                        'https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png'
                    ],
                    tileSize: 256,
                    attribution: '&copy; OSM contributors &copy; CARTO'
                }
            },
            layers: [
                {
                    id: 'carto-dark-layer',
                    type: 'raster',
                    source: 'carto-dark',
                    minzoom: 0,
                    maxzoom: 22
                }
            ]
        },
        center: city.center,
        zoom: city.zoom,
        pitch: city.pitch,
        bearing: city.bearing,
        antialias: true,
        maxPitch: 85
    });

    map.addControl(new maplibregl.NavigationControl({
        visualizePitch: true
    }), 'bottom-right');

    deckOverlay = new deck.MapboxOverlay({
        interleaved: true,
        layers: []
    });

    map.addControl(deckOverlay);

    map.on('load', () => {
        loadCity(currentCity);
    });

    map.on('move', () => {
        tooltip.classList.remove('visible');
    });
}

// ============================================
// EVENT LISTENERS
// ============================================
citySelect.addEventListener('change', (e) => {
    loadCity(e.target.value);
});

extrusionSlider.addEventListener('input', (e) => {
    extrusionScale = parseFloat(e.target.value);
    extrusionValue.textContent = extrusionScale.toFixed(1) + 'x';
    updateLayers();
});

showLabelsToggle.addEventListener('change', (e) => {
    showLabels = e.target.checked;
    updateLayers();
});

resetBtn.addEventListener('click', () => {
    const city = CITIES[currentCity];
    map.flyTo({
        center: city.center,
        zoom: city.zoom,
        pitch: city.pitch,
        bearing: city.bearing,
        duration: 1500
    });
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'r' || e.key === 'R') {
        resetBtn.click();
    }
});

// ============================================
// START
// ============================================
setLoaderProgress(5, 'Initializing 3D engine...');
initMap();
