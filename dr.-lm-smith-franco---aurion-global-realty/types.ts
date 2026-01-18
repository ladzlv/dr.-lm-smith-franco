
export interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface MarketInsight {
  topic: string;
  content: string;
}
