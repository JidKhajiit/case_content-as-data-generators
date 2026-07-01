export type ProductType = 'cream' | 'lotion';

export interface ComponentData {
  title: string;
  description: string;
  effects: string[];
  backgroundColor: string;
  markerColor: string;
  size?: 's' | 'm' | 'l';
}

export interface CompositionData {
  productType: ProductType;
  title: string;
  components: ComponentData[];
  inciComposition: string;
}
