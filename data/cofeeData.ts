export type CoffeeItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  image: any;
  category: string;
};

export const coffeeData: CoffeeItem[] = [
  {
    id: 1,
    name: "Caffe Mocha",
    description: "Deep Foam",
    price: 4.53,
    rating: 4.8,
    reviews: 230,
    image: require("../assets/images/coffe-2.png"),
    category: "All Coffee",
  },
  {
    id: 2,
    name: "Flat White",
    description: "Espresso",
    price: 3.53,
    rating: 4.8,
    reviews: 230,
    image: require("../assets/images/coffe-3.png"),
    category: "All Coffee",
  },
  {
    id: 3,
    name: "Macchiato",
    description: "Foam",
    price: 4.8,
    rating: 4.9,
    reviews: 150,
    image: require("../assets/images/coffe-4.png"),
    category: "Macchiato",
  },
];
