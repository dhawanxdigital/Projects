import component1 from "../assets/component1.jpg";
import component2 from "../assets/component2.jpg";
import component3 from "../assets/component3.jpg";
import component4 from "../assets/component4.jpg";
import component5 from "../assets/component5.jpg";
import component6 from "../assets/component6.jpg";
import component7 from "../assets/component7.jpg";
import component8 from "../assets/component8.jpg";
import component9 from "../assets/component9.jpg";
import component10 from "../assets/component10.jpg";
import component11 from "../assets/component11.jpg";
import component12 from "../assets/component12.jpg";

export const products = [

  {
    id: 1,

    name: "ASUS ROG Strix RTX 4090 OC Edition",

    category: "GPU",

    image: component1,

    gallery: [
      component1,
      component2,
      component1,
      component2,
    ],

    price: 1999.99,

    oldPrice: 2499.99,

    rating: 5,

    reviews: 342,

    isNew: true,

    discount: "-9%",

    stock: true,

    brand: "ASUS",

    description:
      "Built for ultra 4K gaming and AI accelerated workflows with exceptional cooling and premium aesthetics.",

    features: [
      "DLSS 3",
      "Ray Tracing",
      "24GB VRAM",
      "AI Accelerated",
    ],

    specifications: {
      Architecture: "Ada Lovelace",
      Memory: "24GB GDDR6X",
      BoostClock: "2610 MHz",
      TDP: "450W",
      Outputs: "HDMI 2.1, DisplayPort 1.4a",
    },
  },

  {
    id: 2,

    name: "AMD Radeon RX 7900 XTX",

    category: "GPU",

    image: component2,

    gallery: [
      component2,
      component1,
      component2,
      component1,
    ],

    price: 999.99,

    oldPrice: 1099.99,

    rating: 4,

    reviews: 218,

    discount: "-9%",

    stock: true,

    brand: "AMD",

    description:
      "AMD RDNA 3 architecture delivers elite 4K gaming and content creation performance.",

    features: [
      "FSR 3",
      "Ray Tracing",
      "24GB VRAM",
      "AV1 Encode",
    ],

    specifications: {
      Architecture: "RDNA 3",
      Memory: "24GB GDDR6",
      BoostClock: "2500 MHz",
      TDP: "355W",
      Outputs: "HDMI 2.1, DisplayPort 2.1",
    },
  },

  {
    id: 3,

    name: "Intel Core i9-14900K",

    category: "CPU",

    image: component3,

    gallery: [
      component3,
      component4,
      component3,
      component4,
    ],

    price: 589.99,

    oldPrice: 629.99,

    rating: 5,

    reviews: 456,

    isNew: true,

    discount: "-6%",

    stock: true,

    brand: "Intel",

    description:
      "Flagship Intel processor designed for gaming, multitasking and creator workloads.",

    features: [
      "24 Cores",
      "32 Threads",
      "6GHz Turbo",
      "Unlocked",
    ],

    specifications: {
      Cores: "24",
      Threads: "32",
      BaseClock: "3.2 GHz",
      TurboClock: "6.0 GHz",
      Socket: "LGA1700",
    },
  },

  {
    id: 4,

    name: "AMD Ryzen 7 7800X3D",

    category: "CPU",

    image: component4,

    gallery: [
      component4,
      component3,
      component4,
      component3,
    ],

    price: 449.99,

    oldPrice: 479.99,

    rating: 5,

    reviews: 389,

    discount: "-6%",

    stock: true,

    brand: "AMD",

    description:
      "The ultimate gaming CPU powered by AMD 3D V-Cache technology.",

    features: [
      "8 Cores",
      "3D V-Cache",
      "AM5",
      "Gaming Beast",
    ],

    specifications: {
      Cores: "8",
      Threads: "16",
      BaseClock: "4.2 GHz",
      TurboClock: "5.0 GHz",
      Socket: "AM5",
    },
  },

  {
    id: 5,

    name: "Corsair Dominator Platinum RGB 32GB DDR5",

    category: "RAM",

    image: component5,

    gallery: [
      component5,
      component6,
      component5,
      component6,
    ],

    price: 189.99,

    oldPrice: 219.99,

    rating: 4,

    reviews: 267,

    discount: "-14%",

    stock: true,

    brand: "Corsair",

    description:
      "High performance DDR5 memory with iconic RGB styling and premium cooling.",

    features: [
      "DDR5",
      "RGB",
      "5600MHz",
      "Low Latency",
    ],

    specifications: {
      Capacity: "32GB",
      Speed: "5600MHz",
      Type: "DDR5",
      Latency: "CL36",
      RGB: "Yes",
    },
  },

  {
    id: 6,

    name: "Samsung 990 Pro 2TB NVMe SSD",

    category: "Storage",

    image: component6,

    gallery: [
      component6,
      component5,
      component6,
      component5,
    ],

    price: 209.99,

    oldPrice: 249.99,

    rating: 5,

    reviews: 523,

    isNew: true,

    discount: "-16%",

    stock: true,

    brand: "Samsung",

    description:
      "Blazing fast PCIe Gen4 SSD built for gamers and creators.",

    features: [
      "PCIe Gen4",
      "2TB",
      "NVMe",
      "7000MB/s",
    ],

    specifications: {
      Capacity: "2TB",
      Interface: "PCIe Gen4",
      ReadSpeed: "7450MB/s",
      WriteSpeed: "6900MB/s",
      FormFactor: "M.2 2280",
    },
  },

  {
    id: 7,

    name: "NZXT H9 Elite Mid-Tower Case",

    category: "Case",

    image: component7,

    gallery: [
      component7,
      component8,
      component7,
      component8,
    ],

    price: 239.99,

    oldPrice: 269.99,

    rating: 4,

    reviews: 312,

    isNew: true,

    discount: "-8%",

    stock: true,

    brand: "NZXT",

    description:
      "Premium dual chamber case with panoramic tempered glass design.",

    features: [
      "Dual Chamber",
      "Tempered Glass",
      "RGB",
      "Premium Airflow",
    ],

    specifications: {
      Type: "Mid Tower",
      Motherboard: "ATX",
      GPUClearance: "435mm",
      FansIncluded: "4",
      Material: "Steel + Glass",
    },
  },

  {
    id: 8,

    name: "ASUS ROG Maximus Z790 Hero",

    category: "Motherboard",

    image: component8,

    gallery: [
      component8,
      component9,
      component8,
      component9,
    ],

    price: 599.99,

    oldPrice: 649.99,

    rating: 5,

    reviews: 178,

    isNew: true,

    discount: "-8%",

    stock: true,

    brand: "ASUS",

    description:
      "Flagship Z790 motherboard loaded with premium connectivity and overclocking features.",

    features: [
      "PCIe 5.0",
      "DDR5",
      "WiFi 6E",
      "RGB",
    ],

    specifications: {
      Socket: "LGA1700",
      Chipset: "Z790",
      Memory: "DDR5",
      WiFi: "WiFi 6E",
      Storage: "5x M.2",
    },
  },

  {
    id: 9,

    name: "MSI MEG X670E ACE",

    category: "Motherboard",

    image: component9,

    gallery: [
      component9,
      component8,
      component9,
      component8,
    ],

    price: 499.99,

    oldPrice: 549.99,

    rating: 4,

    reviews: 145,

    discount: "-9%",

    stock: true,

    brand: "MSI",

    description:
      "High-end AM5 motherboard designed for Ryzen performance enthusiasts.",

    features: [
      "AM5",
      "PCIe 5.0",
      "DDR5",
      "WiFi",
    ],

    specifications: {
      Socket: "AM5",
      Chipset: "X670E",
      Memory: "DDR5",
      WiFi: "WiFi 6E",
      Storage: "4x M.2",
    },
  },

  {
    id: 10,

    name: "Corsair RM1000x Shift 1000W PSU",

    category: "PSU",

    image: component10,

    gallery: [
      component10,
      component11,
      component10,
      component11,
    ],

    price: 189.99,

    oldPrice: 209.99,

    rating: 5,

    reviews: 198,

    discount: "-10%",

    stock: true,

    brand: "Corsair",

    description:
      "80+ Gold fully modular PSU built for next generation gaming PCs.",

    features: [
      "1000W",
      "Modular",
      "80+ Gold",
      "Silent Fan",
    ],

    specifications: {
      Wattage: "1000W",
      Efficiency: "80+ Gold",
      Modular: "Fully Modular",
      Fan: "140mm",
      Warranty: "10 Years",
    },
  },

  {
    id: 11,

    name: "NZXT Kraken Elite 360 AIO Cooler",

    category: "Cooling",

    image: component11,

    gallery: [
      component11,
      component12,
      component11,
      component12,
    ],

    price: 219.99,

    oldPrice: 299.99,

    rating: 4,

    reviews: 198,

    isNew: true,

    discount: "-7%",

    stock: true,

    brand: "NZXT",

    description:
      "Premium liquid cooler with LCD display and silent cooling performance.",

    features: [
      "360mm",
      "LCD Display",
      "RGB",
      "AIO",
    ],

    specifications: {
      Size: "360mm",
      Type: "Liquid Cooler",
      RGB: "Yes",
      Display: "LCD",
      SocketSupport: "Intel + AMD",
    },
  },

  {
    id: 12,

    name: "NVIDIA GeForce RTX 4070 Ti Super",

    category: "GPU",

    image: component12,

    gallery: [
      component12,
      component1,
      component12,
      component1,
    ],

    price: 799.99,

    oldPrice: 849.99,

    rating: 5,

    reviews: 289,

    discount: "-6%",

    stock: true,

    brand: "NVIDIA",

    description:
      "Next generation performance GPU designed for ultra smooth 1440p and 4K gaming.",

    features: [
      "DLSS 3",
      "Ray Tracing",
      "16GB VRAM",
      "AI Boost",
    ],

    specifications: {
      Architecture: "Ada Lovelace",
      Memory: "16GB GDDR6X",
      BoostClock: "2610 MHz",
      TDP: "285W",
      Outputs: "HDMI 2.1, DisplayPort 1.4a",
    },
  },

];