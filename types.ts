
export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  imageUrl: string;
}

export interface Benefit {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  location: string;
}
