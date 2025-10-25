export interface Crop {
  id: string;
  name: string;
  icon: string;
  category: 'grain' | 'fruit' | 'vegetable' | 'livestock';
  description: string;
}

export interface CropAdvice {
  cropId: string;
  before: string[];
  during: string[];
  after: string[];
  weatherCondition: 'frost' | 'drought' | 'flood' | 'heatwave' | 'storm';
}