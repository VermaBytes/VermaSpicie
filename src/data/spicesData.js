import tarmaricImg from "../images/tarmaric.png";
import chiliImg from "../images/chilli.png";
import cuminImg from "../images/dhaniya.png";
import haldiImg from "../images/haldi.png";
import dalchineImg from "../images/dalchini.png";
import jeeraImg from "../images/jeera.png";

const spices = [
  {
    id: 1,
    name: "Turmeric",
    price: 120,
    discount: 10,
    weight: "100gm",
    image: tarmaricImg,
    category: "powder",
    description: "Pure and natural turmeric powder for healthy cooking."
  },
  {
    id: 4,
    name: "Coriander Powder",
    price: 130,
    discount: 15,
    weight: "100gm",
    image: cuminImg,
    category: "powder",
    description: "Freshly ground coriander powder for authentic flavors."
  },
  {
    id: 2,
    name: "Red Chili Powder",
    price: 150,
    discount: 20,
    weight: "100gm",
    image: chiliImg,
    category: "powder",
    description: "Hot and spicy red chili powder to add flavor."
  },
  {
    id: 21,
    name: "Jeera",
    price: 140,
    discount: 12,
    weight: "100gm",
    image: jeeraImg,
    category: "whole",
    description: "Premium cumin seeds with rich aroma."
  },
  {
    id: 22,
    name: "Turmeric Powder",
    price: 120,
    discount: 10,
    weight: "100gm",
    image: haldiImg,
    category: "powder",
    description: "Pure and natural turmeric powder for healthy cooking."
  },
  {
    id: 3,
    name: "Cumin Seeds",
    price: 100,
    discount: 5,
    weight: "100gm",
    image: "https://i.ibb.co/W5qjCJh/cumin.jpg",
    category: "whole",
    description: "Premium quality cumin seeds for rich aroma."
  },
  {
    id: 5,
    name: "Black Pepper",
    price: 250,
    discount: 12,
    weight: "100gm",
    image: "https://i.ibb.co/bRy8hLc/black-pepper.jpg",
    category: "whole",
    description: "Whole black pepper with strong aroma and taste."
  },
  {
    id: 6,
    name: "Cloves",
    price: 300,
    discount: 18,
    weight: "50gm",
    image: "https://i.ibb.co/X4jLxFV/cloves.jpg",
    category: "whole",
    description: "High-quality cloves for rich taste and aroma."
  },
  {
    id: 7,
    name: "Cardamom (Green Elaichi)",
    price: 450,
    discount: 10,
    weight: "50gm",
    image: "https://i.ibb.co/QmMcfyk/cardamom.jpg",
    category: "whole",
    description: "Premium green cardamom for sweet fragrance and flavor."
  },
  {
    id: 8,
    name: "Mustard Seeds",
    price: 90,
    discount: 5,
    weight: "100gm",
    image: "https://i.ibb.co/vV5j5RL/mustard.jpg",
    category: "whole",
    description: "Fresh mustard seeds for seasoning and pickling."
  },
  {
    id: 9,
    name: "Fenugreek Seeds (Methi)",
    price: 80,
    discount: 5,
    weight: "100gm",
    image: "https://i.ibb.co/5GFJMH8/fenugreek.jpg",
    category: "whole",
    description: "Healthy fenugreek seeds with a slight bitter taste."
  },
  {
    id: 10,
    name: "Bay Leaves (Tej Patta)",
    price: 60,
    discount: 8,
    weight: "25gm",
    image: "https://i.ibb.co/vZmS3P1/bayleaves.jpg",
    category: "whole",
    description: "Aromatic bay leaves for flavorful cooking."
  },
  {
    id: 11,
    name: "Cinnamon Sticks (Dalchini)",
    price: 200,
    discount: 12,
    weight: "50gm",
    image: dalchineImg,
    category: "whole",
    description: "High-quality cinnamon sticks with sweet, warm flavor."
  },
  {
    id: 12,
    name: "Nutmeg (Jaiphal)",
    price: 350,
    discount: 15,
    weight: "50gm",
    image: "https://i.ibb.co/TkmjkqN/nutmeg.jpg",
    category: "whole",
    description: "Fresh nutmeg for baking and rich curry flavors."
  },
  {
    id: 13,
    name: "Star Anise",
    price: 220,
    discount: 10,
    weight: "50gm",
    image: "https://i.ibb.co/BGt7H5H/star-anise.jpg",
    category: "whole",
    description: "Fragrant star anise for Chinese and Indian dishes."
  },
  {
    id: 14,
    name: "Fennel Seeds (Saunf)",
    price: 110,
    discount: 5,
    weight: "100gm",
    image: "https://i.ibb.co/7z1f8Kt/fennel.jpg",
    category: "whole",
    description: "Sweet and aromatic fennel seeds for digestion."
  },
  {
    id: 15,
    name: "Ginger Powder (Sonth)",
    price: 180,
    discount: 10,
    weight: "100gm",
    image: "https://i.ibb.co/LtGksdW/ginger.jpg",
    category: "powder",
    description: "Pure dry ginger powder for medicinal and culinary use."
  },
  {
    id: 16,
    name: "Kasuri Methi (Dried Fenugreek Leaves)",
    price: 90,
    discount: 8,
    weight: "50gm",
    image: "https://i.ibb.co/5Lxqf1L/kasuri-methi.jpg",
    category: "whole",
    description: "Flavorful dried fenugreek leaves for rich curries."
  },
  {
    id: 17,
    name: "Rock Salt (Sendha Namak)",
    price: 70,
    discount: 5,
    weight: "500gm",
    image: "https://i.ibb.co/MhTwNrd/rocksalt.jpg",
    category: "whole",
    description: "Natural rock salt, perfect for fasting and seasoning."
  },
  {
    id: 18,
    name: "Hing (Asafoetida)",
    price: 500,
    discount: 10,
    weight: "50gm",
    image: "https://i.ibb.co/xgqGpR2/hing.jpg",
    category: "whole",
    description: "Strong and aromatic hing to enhance flavor in dishes."
  },
  {
    id: 19,
    name: "Black Salt (Kala Namak)",
    price: 60,
    discount: 5,
    weight: "200gm",
    image: "https://i.ibb.co/5FzT7r5/blacksalt.jpg",
    category: "whole",
    description: "Tangy and flavorful black salt for salads and snacks."
  },
  {
    id: 20,
    name: "Dry Mango Powder (Amchur)",
    price: 140,
    discount: 12,
    weight: "100gm",
    image: "https://i.ibb.co/80pPSv5/amchur.jpg",
    category: "powder",
    description: "Tangy amchur powder for a zesty twist in curries."
  },
];

export default spices;
