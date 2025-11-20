import { Bike, Category } from './types';

export const BIKES: Bike[] = [
  {
    id: '1',
    brand: 'Summit',
    model: 'Explorer X1',
    name: 'Summit Explorer X1',
    price: 450000,
    category: Category.MTB,
    images: [
      'https://images.unsplash.com/photo-1576435728678-68d0194ea420?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1532298229144-0ec0c57e3606?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1485965120184-e224f723d621?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Domina los senderos con la Summit Explorer. Suspensión delantera y frenos de disco hidráulicos para un control total en terrenos difíciles.',
    specs: {
      frame: 'Aluminio Hidroformado 6061',
      brakes: 'Disco Hidráulico Shimano MT200',
      gears: 'Shimano Deore 1x12',
      size: 'M (17")'
    }
  },
  {
    id: '2',
    brand: 'UrbanCycle',
    model: 'Glide Pro',
    name: 'UrbanCycle Glide Pro',
    price: 320000,
    category: Category.URBAN,
    images: [
      'https://images.unsplash.com/photo-1485965120184-e224f723d621?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507035895480-08acdf9b909d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'La compañera perfecta para la ciudad. Ligera, rápida y con estilo retro moderno, ideal para el commute diario.',
    specs: {
      frame: 'Acero Cromoly Ligero',
      brakes: 'V-Brake Tektro',
      gears: 'Shimano Nexus 3 Vel (Internos)',
      size: 'L (19")'
    }
  },
  {
    id: '3',
    brand: 'Velocity',
    model: 'Aero 500',
    name: 'Velocity Aero 500',
    price: 890000,
    category: Category.ROAD,
    images: [
      'https://images.unsplash.com/photo-1532298229144-0ec0c57e3606?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1576435728678-68d0194ea420?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Diseñada para la velocidad. Aerodinámica pura para tus entrenamientos en carretera y competición amateur.',
    specs: {
      frame: 'Fibra de Carbono OCLV',
      brakes: 'Disco Hidráulico Ultegra',
      gears: 'Shimano 105 Di2 2x12',
      size: '54cm'
    }
  },
  {
    id: '4',
    brand: 'Volt',
    model: 'E-City X',
    name: 'Volt E-City X',
    price: 1200000,
    category: Category.ELECTRIC,
    images: [
      'https://images.unsplash.com/photo-1571068316344-75bc76f7788f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1558981806-ec527fa84c3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Olvídate del sudor al ir al trabajo. Asistencia eléctrica inteligente hasta 25km/h con batería integrada.',
    specs: {
      frame: 'Aluminio Reforzado E-Bike',
      brakes: 'Disco Mecánico Shimano',
      gears: 'Shimano Altus 8 Vel',
      size: 'Unica (Ajustable)'
    }
  },
  {
    id: '5',
    brand: 'KidsZoom',
    model: 'Rider 16"',
    name: 'KidsZoom Rider 16"',
    price: 150000,
    category: Category.KIDS,
    images: [
      'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Seguridad y diversión para los más pequeños. Incluye ruedas de entrenamiento removibles y cubrecadenas.',
    specs: {
      frame: 'Acero Hi-Ten',
      brakes: 'Contra pedal + V-Brake del',
      gears: '1 Velocidad',
      size: '16 Pulgadas (4-6 años)'
    }
  },
  {
    id: '6',
    brand: 'Titan',
    model: 'Mountain King',
    name: 'Titan Mountain King',
    price: 650000,
    category: Category.MTB,
    images: [
      'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1576435728678-68d0194ea420?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Doble suspensión para los terrenos más difíciles. Nada te detendrá en tus descensos más técnicos.',
    specs: {
      frame: 'Aluminio con Linkage de Carbono',
      brakes: 'Magura MT5 4 Pistones',
      gears: 'SRAM GX Eagle 1x12',
      size: 'L (19")'
    }
  }
];