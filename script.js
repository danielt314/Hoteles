// Base de datos de hoteles por ciudad
const hotelesData = {
    popayan: [
        {
            nombre: "Hotel Monasterio",
            descripcion: "Alojamiento en un edificio histórico del siglo XVIII",
            precio: "$120.000",
            rating: 4.5,
            imagen: "🏛️"
        },
        {
            nombre: "Plaza Hermosa Hotel",
            descripcion: "Hotel boutique frente a la plaza principal",
            precio: "$90.000",
            rating: 4.2,
            imagen: "🏨"
        },
        {
            nombre: "Colonial House Hotel",
            descripcion: "Experiencia colonial con comodidades modernas",
            precio: "$100.000",
            rating: 4.3,
            imagen: "🏰"
        }
    ],
    cali: [
        {
            nombre: "Marriott Cali",
            descripcion: "Hotel de lujo en el corazón de la ciudad",
            precio: "$150.000",
            rating: 4.6,
            imagen: "⭐"
        },
        {
            nombre: "San Fernando Plaza Hotel",
            descripcion: "Ubicado en zona comercial con todas las comodidades",
            precio: "$110.000",
            rating: 4.1,
            imagen: "🏨"
        },
        {
            nombre: "Cristo Rey Hotel",
            descripcion: "Vistas panorámicas de la ciudad",
            precio: "$95.000",
            rating: 3.9,
            imagen: "🌆"
        }
    ],
    cartagena: [
        {
            nombre: "Hotel Sofitel Santa Clara",
            descripcion: "Lujo en el corazón del centro histórico",
            precio: "$250.000",
            rating: 4.8,
            imagen: "✨"
        },
        {
            nombre: "Hilton Cartagena",
            descripcion: "Frente a la playa con vista al mar",
            precio: "$200.000",
            rating: 4.7,
            imagen: "🏖️"
        },
        {
            nombre: "Ananda Boutique Hotel",
            descripcion: "Hotel colonial restaurado con encanto",
            precio: "$180.000",
            rating: 4.5,
            imagen: "🏰"
        },
        {
            nombre: "Coral Level Iberostar",
            descripcion: "Todo incluido con acceso a playa privada",
            precio: "$220.000",
            rating: 4.6,
            imagen: "🌴"
        }
    ],
    'santa-marta': [
        {
            nombre: "Irotama Resort",
            descripcion: "Resort todo incluido frente al mar",
            precio: "$180.000",
            rating: 4.4,
            imagen: "🏝️"
        },
        {
            nombre: "Decameron Santa Marta",
            descripcion: "Hotel eco-friendly con playas privadas",
            precio: "$160.000",
            rating: 4.2,
            imagen: "🌿"
        },
        {
            nombre: "Arhuaco Hotel",
            descripcion: "Puerta a la Ciudad Perdida",
            precio: "$85.000",
            rating: 4.0,
            imagen: "🗻"
        }
    ],
    'san-andres': [
        {
            nombre: "Holiday Inn Resort San Andrés",
            descripcion: "Resort de playa con acceso directo a la arena",
            precio: "$170.000",
            rating: 4.5,
            imagen: "🏖️"
        },
        {
            nombre: "Decameron San Andrés",
            descripcion: "Todo incluido en la isla más hermosa del Caribe",
            precio: "$150.000",
            rating: 4.3,
            imagen: "🌺"
        },
        {
            nombre: "Tiara Resort & Hotel",
            descripcion: "Experiencia caribeña de lujo",
            precio: "$190.000",
            rating: 4.6,
            imagen: "👑"
        }
    ],
    medellin: [
        {
            nombre: "Mansion Medellín Hotel",
            descripcion: "Lujo absoluto en la zona de Laureles",
            precio: "$200.000",
            rating: 4.7,
            imagen: "💎"
        },
        {
            nombre: "Park 45 Hotel",
            descripcion: "Hotel moderno en el parque Bolívar",
            precio: "$140.000",
            rating: 4.4,
            imagen: "🏢"
        },
        {
            nombre: "Éxito Hotel",
            descripcion: "Céntrico y accesible para explorar la ciudad",
            precio: "$80.000",
            rating: 4.0,
            imagen: "🏨"
        },
        {
            nombre: "The Charlee",
            descripcion: "Boutique hotel de diseño en Parque Arví",
            precio: "$130.000",
            rating: 4.5,
            imagen: "🎨"
        }
    ],
    bogota: [
        {
            nombre: "Four Seasons Bogotá",
            descripcion: "Hogar del lujo en La Candelaria",
            precio: "$300.000",
            rating: 4.9,
            imagen: "👑"
        },
        {
            nombre: "JW Marriott Bogotá",
            descripcion: "Elegancia y confort en zona de negocios",
            precio: "$220.000",
            rating: 4.6,
            imagen: "⭐"
        },
        {
            nombre: "Casa de Lourdes",
            descripcion: "Boutique hotel con encanto en La Candelaria",
            precio: "$150.000",
            rating: 4.5,
            imagen: "🏰"
        },
        {
            nombre: "Art Double Tree by Hilton",
            descripcion: "Hotel moderno frente a Monserrate",
            precio: "$160.000",
            rating: 4.4,
            imagen: "🎭"
        }
    ]
};

let resenas = JSON.parse(localStorage.getItem('resenas')) || [];

// Función para cargar ciudad
function cargarCiudad(ciudad) {
    const ciudadNombres = {
        popayan: 'Popayán',
        cali: 'Cali',
        cartagena: 'Cartagena',
        'santa-marta': 'Santa Marta',
        'san-andres': 'San Andrés',
        medellin: 'Medellín',
        bogota: 'Bogotá'
    };

    const titulo = document.getElementById('ciudad-titulo');
    titulo.textContent = `Hoteles en ${ciudadNombres[ciudad]}`;

    const hoteles = hotelesData[ciudad];
    const grid = document.getElementById('hoteles-grid');
    grid.innerHTML = '';

    hoteles.forEach(hotel => {
        const card = document.createElement('div');
        card.className = 'hotel-card';
        card.innerHTML = `
            <div class="hotel-image">${hotel.imagen}</div>
            <div class="hotel-content">
                <h3>${hotel.nombre}</h3>
                <p>${hotel.descripcion}</p>
                <div class="hotel-rating">
                    ${generarEstrellas(hotel.rating)}
                    <span>(${hotel.rating})</span>
                </div>
                <div class="hotel-price">${hotel.precio} / noche</div>
                <button class="hotel-btn" onclick="preSeleccionarHotel('${hotel.nombre}', '${ciudadNombres[ciudad]}')">
                    Reseñar este hotel
                </button>
            </div>
        `;
        grid.appendChild(card);
    });

    window.scrollIntoView({ behavior: 'smooth' });
    document.querySelector('.hoteles-section').scrollIntoView({ behavior: 'smooth' });
}

// Función para generar estrellas
function generarEstrellas(rating) {
    let estrellas = '';
    const estrellasCompletas = Math.floor(rating);
    const tieneMitad = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
        if (i < estrellasCompletas) {
            estrellas += '<span class="star"><i class="fas fa-star"></i></span>';
        } else if (i === estrellasCompletas && tieneMitad) {
            estrellas += '<span class="star"><i class="fas fa-star-half-alt"></i></span>';
        } else {
            estrellas += '<span class="star"><i class="far fa-star"></i></span>';
        }
    }
    return estrellas;
}

// Función para preseleccionar hotel
function preSeleccionarHotel(nombreHotel, ciudad) {
    document.getElementById('ciudad-resena').value = ciudad.toLowerCase().replace('á', 'a').replace('é', 'e').replace('í', 'i').replace('ó', 'o').replace('ú', 'u');
    document.getElementById('hotel').value = nombreHotel;
    document.getElementById('resenas').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('nombre').focus();
}

// Enviar reseña
document.getElementById('formulario-resena').addEventListener('submit', function(e) {
    e.preventDefault();

    const resena = {
        id: Date.now(),
        nombre: document.getElementById('nombre').value,
        ciudad: document.getElementById('ciudad-resena').value,
        hotel: document.getElementById('hotel').value,
        rating: parseInt(document.querySelector('input[name="rating"]:checked').value),
        comentario: document.getElementById('comentario').value,
        fecha: new Date().toLocaleDateString('es-CO', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    };

    resenas.unshift(resena);
    localStorage.setItem('resenas', JSON.stringify(resenas));

    // Limpiar formulario
    this.reset();

    // Mostrar confirmación
    alert('¡Reseña publicada exitosamente!');

    // Actualizar lista de reseñas
    mostrarResenas();
});

// Función para mostrar reseñas
function mostrarResenas() {
    const lista = document.getElementById('resenas-lista');
    lista.innerHTML = '';

    if (resenas.length === 0) {
        lista.innerHTML = '<p style="text-align: center; color: #999; padding: 2rem;">Sé el primero en dejar una reseña...</p>';
        return;
    }

    resenas.forEach(resena => {
        const item = document.createElement('div');
        item.className = 'resena-item';
        item.innerHTML = `
            <div class="resena-header">
                <div>
                    <div class="resena-usuario">${resena.nombre}</div>
                    <div class="resena-hotel">🏨 ${resena.hotel}</div>
                </div>
                <div class="resena-rating">
                    ${generarEstrellas(resena.rating)}
                </div>
            </div>
            <div class="resena-texto">${resena.comentario}</div>
            <div class="resena-fecha">${resena.fecha}</div>
        `;
        lista.appendChild(item);
    });
}

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    mostrarResenas();
    // Cargar Bogotá por defecto
    cargarCiudad('bogota');
});

// Smooth scroll para botones de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});