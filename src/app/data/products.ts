export interface Product {
  id: string;
  name: string;
  category: 'motos' | 'repuestos' | 'accesorios' | 'juguetes' | 'hogar' | 'electrodomesticos' | 'otros';
  price: number;
  oldPrice?: number;
  image: string;
  images?: string[];
  rating: number;
  reviews: number;
  badge?: 'new' | 'sale' | 'featured' | 'premium';
  inStock: boolean;
  stock: number;
  description: string;
  specifications?: Record<string, string>;
  features?: string[];
  brand?: string;
  variants?: Array<{
    name: string;
    options: string[];
  }>;
}

export const motorcycles: Product[] = [
  {
    id: 'moto-001',
    name: 'Yamaha MT-03 2026',
    category: 'motos',
    price: 4500,
    oldPrice: 5200,
    image: 'https://images.unsplash.com/photo-1632927062611-68037fee9f2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1632927062611-68037fee9f2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1667940823834-3f19425ddb53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    ],
    rating: 4.8,
    reviews: 124,
    badge: 'sale',
    inStock: true,
    stock: 5,
    brand: 'Yamaha',
    description: 'La Yamaha MT-03 2026 combina un diseño agresivo con un rendimiento excepcional. Motor bicilíndrico en línea de 321cc, perfecta para el uso urbano y carretera.',
    specifications: {
      'Motor': 'Bicilíndrico en línea, 4 tiempos',
      'Cilindraje': '321 cc',
      'Potencia Máxima': '42 HP @ 10,750 rpm',
      'Torque Máximo': '29.6 Nm @ 9,000 rpm',
      'Transmisión': '6 velocidades',
      'Frenos Delanteros': 'Disco doble 298mm',
      'Frenos Traseros': 'Disco simple 220mm',
      'Peso': '169 kg',
      'Capacidad Tanque': '14 litros',
      'Velocidad Máxima': '180 km/h',
      'Tipo': 'Gasolina'
    },
    features: [
      'Sistema ABS de doble canal',
      'Panel de instrumentos LCD completo',
      'Luces LED frontales y traseras',
      'Asiento ergonómico para dos personas',
      'Chasis de acero diamante',
      'Suspensión telescópica delantera de 41mm'
    ],
    variants: [
      {
        name: 'Color',
        options: ['Rojo Racing', 'Negro Mate', 'Azul Deportivo']
      }
    ]
  },
  {
    id: 'moto-002',
    name: 'Honda CB500X Adventure',
    category: 'motos',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1759665996018-066524748642?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.9,
    reviews: 89,
    badge: 'new',
    inStock: true,
    stock: 8,
    brand: 'Honda',
    description: 'Aventura sin límites con la Honda CB500X. Ideal para largos viajes y terrenos mixtos. Confort, potencia y versatilidad en un solo paquete.',
    specifications: {
      'Motor': 'Bicilíndrico en línea, 4 tiempos, DOHC',
      'Cilindraje': '471 cc',
      'Potencia Máxima': '47 HP @ 8,600 rpm',
      'Torque Máximo': '43 Nm @ 6,500 rpm',
      'Transmisión': '6 velocidades',
      'Frenos Delanteros': 'Disco doble 310mm con ABS',
      'Frenos Traseros': 'Disco simple 240mm con ABS',
      'Peso': '196 kg',
      'Capacidad Tanque': '17.7 litros',
      'Velocidad Máxima': '190 km/h',
      'Tipo': 'Gasolina'
    },
    features: [
      'Parabrisas ajustable en altura',
      'Protección contra caídas integrada',
      'Sistema de navegación GPS compatible',
      'Asiento ajustable 810-830mm',
      'Maleteros laterales opcionales',
      'Suspensión de largo recorrido'
    ],
    variants: [
      {
        name: 'Color',
        options: ['Negro Grafito', 'Rojo Adventure']
      },
      {
        name: 'Equipamiento',
        options: ['Estándar', 'Adventure Plus (con maletas)']
      }
    ]
  },
  {
    id: 'moto-003',
    name: 'Ducati Monster 797 Sport',
    category: 'motos',
    price: 6800,
    image: 'https://images.unsplash.com/photo-1667940823834-3f19425ddb53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 5.0,
    reviews: 67,
    badge: 'premium',
    inStock: true,
    stock: 3,
    brand: 'Ducati',
    description: 'Icono del estilo naked italiano. La Ducati Monster 797 ofrece pura emoción deportiva con el legendario motor Desmodromic.',
    specifications: {
      'Motor': 'L-Twin Desmodromic, 2 cilindros',
      'Cilindraje': '803 cc',
      'Potencia Máxima': '73 HP @ 8,250 rpm',
      'Torque Máximo': '67 Nm @ 5,750 rpm',
      'Transmisión': '6 velocidades',
      'Frenos Delanteros': 'Disco doble 320mm Brembo',
      'Frenos Traseros': 'Disco simple 245mm',
      'Peso': '193 kg',
      'Capacidad Tanque': '16.5 litros',
      'Velocidad Máxima': '205 km/h',
      'Tipo': 'Gasolina'
    },
    features: [
      'Sistema ABS Bosch Cornering',
      'Modos de conducción: Sport, Urban, Touring',
      'Control de tracción de 8 niveles',
      'Asiento monoplaza deportivo',
      'Chasis tubular de acero',
      'Suspensión Kayaba totalmente ajustable'
    ],
    variants: [
      {
        name: 'Color',
        options: ['Rojo Ducati', 'Negro Brillante', 'Amarillo Racing']
      }
    ]
  },
  {
    id: 'moto-004',
    name: 'BMW G 310 GS Urban',
    category: 'motos',
    price: 7500,
    oldPrice: 8200,
    image: 'https://images.unsplash.com/photo-1761001003712-2923f73258f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.7,
    reviews: 95,
    badge: 'featured',
    inStock: true,
    stock: 6,
    brand: 'BMW',
    description: 'La entrada perfecta al mundo GS de BMW. Compacta, ágil y lista para cualquier aventura urbana o fuera de la ciudad.',
    specifications: {
      'Motor': 'Monocilíndrico, 4 tiempos, DOHC',
      'Cilindraje': '313 cc',
      'Potencia Máxima': '34 HP @ 9,500 rpm',
      'Torque Máximo': '28 Nm @ 7,500 rpm',
      'Transmisión': '6 velocidades',
      'Frenos Delanteros': 'Disco simple 300mm con ABS',
      'Frenos Traseros': 'Disco simple 240mm con ABS',
      'Peso': '169.5 kg',
      'Capacidad Tanque': '11 litros',
      'Velocidad Máxima': '143 km/h',
      'Tipo': 'Gasolina'
    },
    features: [
      'ABS desconectable para off-road',
      'Pantalla LCD multifunción',
      'Iluminación LED completa',
      'Protector de motor incluido',
      'Asiento regulable',
      'Compatible con accesorios BMW Motorrad'
    ],
    variants: [
      {
        name: 'Color',
        options: ['Blanco Racing', 'Azul Cosmic', 'Negro Storm']
      }
    ]
  },
  {
    id: 'moto-005',
    name: 'Kawasaki Ninja 400 Electric',
    category: 'motos',
    price: 8900,
    image: 'https://images.unsplash.com/photo-1658064274604-12b15b3ba8fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.6,
    reviews: 52,
    badge: 'new',
    inStock: true,
    stock: 4,
    brand: 'Kawasaki',
    description: 'El futuro de las motos deportivas. La Kawasaki Ninja 400 Electric combina el espíritu deportivo Ninja con tecnología de propulsión eléctrica de vanguardia.',
    specifications: {
      'Motor': 'Motor eléctrico de imanes permanentes',
      'Potencia Equivalente': '54 HP (40 kW)',
      'Torque Máximo': '140 Nm (instantáneo)',
      'Transmisión': 'Directa (sin cambios)',
      'Frenos Delanteros': 'Disco doble 310mm',
      'Frenos Traseros': 'Disco simple 220mm',
      'Peso': '185 kg (con batería)',
      'Batería': '12 kWh Litio-Ion',
      'Autonomía': '180 km (modo eco) / 120 km (modo sport)',
      'Velocidad Máxima': '160 km/h',
      'Tipo': 'Eléctrica'
    },
    features: [
      'Carga rápida: 0-80% en 45 minutos',
      'Modos de conducción: Eco, Normal, Sport',
      'Regeneración de energía en frenado',
      'Pantalla TFT a color',
      'Conectividad Bluetooth y app móvil',
      'Sonido deportivo artificial configurable'
    ],
    variants: [
      {
        name: 'Color',
        options: ['Verde Kawasaki', 'Negro Eléctrico', 'Blanco Futuro']
      },
      {
        name: 'Cargador',
        options: ['Estándar', 'Cargador Rápido Premium']
      }
    ]
  },
  {
    id: 'moto-006',
    name: 'Suzuki V-Strom 650 Custom',
    category: 'motos',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1725382360491-98feb282f7be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.8,
    reviews: 78,
    badge: 'featured',
    inStock: false,
    stock: 0,
    brand: 'Suzuki',
    description: 'Versión personalizada de la legendaria V-Strom. Preparada para largas distancias con estilo único.',
    specifications: {
      'Motor': 'V-Twin 90°, 4 tiempos, DOHC',
      'Cilindraje': '645 cc',
      'Potencia Máxima': '71 HP @ 8,800 rpm',
      'Torque Máximo': '62 Nm @ 6,400 rpm',
      'Transmisión': '6 velocidades',
      'Frenos Delanteros': 'Disco doble 310mm',
      'Frenos Traseros': 'Disco simple 260mm',
      'Peso': '214 kg',
      'Capacidad Tanque': '20 litros',
      'Velocidad Máxima': '195 km/h',
      'Tipo': 'Gasolina'
    },
    features: [
      'Pintura custom roja metálica',
      'Maletas laterales de aluminio',
      'Protector de motor reforzado',
      'Asiento confort de cuero',
      'Manillar elevado personalizado',
      'Sistema de escape deportivo'
    ],
    variants: [
      {
        name: 'Color',
        options: ['Rojo Custom (único)']
      }
    ]
  }
];

export const accessories: Product[] = [
  {
    id: 'acc-001',
    name: 'Casco Integral Deportivo AGV',
    category: 'accesorios',
    price: 89,
    oldPrice: 120,
    image: 'https://images.unsplash.com/photo-1759776421981-c4ad3c596a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.6,
    reviews: 203,
    badge: 'sale',
    inStock: true,
    stock: 25,
    brand: 'AGV',
    description: 'Casco integral de alta gama con interior de cuero premium y ventilación optimizada. Certificación DOT y ECE.',
    specifications: {
      'Material': 'Fibra de vidrio y carbono',
      'Peso': '1.35 kg',
      'Tallas': 'XS, S, M, L, XL, XXL',
      'Certificación': 'DOT, ECE 22.06',
      'Visor': 'Anti-rayón, anti-empañante'
    },
    features: [
      'Sistema de ventilación de 5 puntos',
      'Interior extraíble y lavable',
      'Visor con sistema de apertura rápida',
      'Compatible con sistemas de comunicación Bluetooth',
      'Protección solar integrada'
    ],
    variants: [
      {
        name: 'Talla',
        options: ['S', 'M', 'L', 'XL']
      },
      {
        name: 'Color',
        options: ['Blanco', 'Negro Mate', 'Rojo Racing']
      }
    ]
  },
  {
    id: 'acc-002',
    name: 'Casco Modular Negro Premium',
    category: 'accesorios',
    price: 95,
    image: 'https://images.unsplash.com/photo-1760273054941-84f7077ce6b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.9,
    reviews: 156,
    badge: 'new',
    inStock: true,
    stock: 18,
    brand: 'Shoei',
    description: 'Casco modular con tecnología Bluetooth integrada. Diseño personalizado con gráficos únicos.',
    specifications: {
      'Material': 'Policarbonato avanzado',
      'Peso': '1.65 kg',
      'Tallas': 'S, M, L, XL, XXL',
      'Certificación': 'DOT, ECE 22.06',
      'Bluetooth': 'Integrado (versión 5.0)'
    },
    features: [
      'Mentónera abatible con un solo botón',
      'Bluetooth integrado para música y llamadas',
      'Visor solar retráctil',
      'Sistema de cierre micrométrico',
      'Gráficos premium grabados'
    ],
    variants: [
      {
        name: 'Talla',
        options: ['M', 'L', 'XL']
      }
    ]
  },
  {
    id: 'acc-003',
    name: 'Kit de Protección Completo',
    category: 'accesorios',
    price: 65,
    oldPrice: 85,
    image: 'https://images.unsplash.com/photo-1777013280228-ddafbd218f6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.5,
    reviews: 89,
    badge: 'sale',
    inStock: true,
    stock: 32,
    brand: 'Alpinestars',
    description: 'Kit completo de protección: rodilleras, coderas y protector de espalda. Certificado CE.',
    specifications: {
      'Material': 'Polímero de alto impacto',
      'Tallas': 'S/M, L/XL',
      'Certificación': 'CE Nivel 2',
      'Ajuste': 'Elástico con velcro'
    },
    features: [
      'Protector de espalda con 9 placas articuladas',
      'Rodilleras con refuerzo lateral',
      'Coderas anatómicas',
      'Sistema de ventilación integrado',
      'Lavable en máquina'
    ],
    variants: [
      {
        name: 'Talla',
        options: ['S/M', 'L/XL']
      }
    ]
  }
];

export const homeProducts: Product[] = [
  {
    id: 'home-001',
    name: 'Tostadora Eléctrica 4 Ranuras',
    category: 'electrodomesticos',
    price: 35,
    oldPrice: 45,
    image: 'https://images.unsplash.com/photo-1740803292814-13d2e35924c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.3,
    reviews: 267,
    badge: 'sale',
    inStock: true,
    stock: 45,
    brand: 'Oster',
    description: 'Tostadora de 4 ranuras extra anchas con 7 niveles de tostado. Bandeja recoge migas extraíble.',
    specifications: {
      'Potencia': '1500W',
      'Ranuras': '4 extra anchas',
      'Niveles de tostado': '7',
      'Funciones': 'Descongelar, recalentar, cancelar',
      'Material': 'Acero inoxidable'
    },
    features: [
      'Ranuras extra anchas para todo tipo de pan',
      'Función de elevación alta',
      'Bandeja recoge migas extraíble',
      'Sistema de apagado automático',
      'Diseño en acero inoxidable'
    ],
    variants: [
      {
        name: 'Color',
        options: ['Acero Inoxidable', 'Negro', 'Rojo']
      }
    ]
  },
  {
    id: 'home-002',
    name: 'Microondas Digital 20L',
    category: 'electrodomesticos',
    price: 150,
    image: 'https://images.unsplash.com/photo-1740803292374-1b167c1558b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rating: 4.7,
    reviews: 189,
    badge: 'featured',
    inStock: true,
    stock: 28,
    brand: 'Samsung',
    description: 'Microondas digital con 10 niveles de potencia y programas automáticos. Panel táctil digital.',
    specifications: {
      'Capacidad': '20 litros',
      'Potencia': '700W',
      'Niveles': '10 niveles de potencia',
      'Programas': '8 automáticos',
      'Dimensiones': '45 x 35 x 26 cm'
    },
    features: [
      'Panel táctil digital',
      '8 programas de cocción automática',
      'Descongelación por peso',
      'Reloj y temporizador',
      'Plato giratorio de vidrio',
      'Bloqueo de seguridad para niños'
    ]
  }
];

export const allProducts: Product[] = [
  ...motorcycles,
  ...accessories,
  ...homeProducts
];
