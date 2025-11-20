export enum Category {
  MTB = 'Montaña',
  ROAD = 'Ruta',
  URBAN = 'Urbana',
  KIDS = 'Niños',
  ELECTRIC = 'Eléctrica'
}

export interface BikeSpecs {
  frame: string;
  brakes: string;
  gears: string;
  size: string;
}

export interface Bike {
  id: string;
  brand: string;
  model: string;
  name: string;
  price: number;
  category: Category;
  images: string[];
  description: string;
  specs: BikeSpecs;
}

export interface CartItem extends Bike {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}