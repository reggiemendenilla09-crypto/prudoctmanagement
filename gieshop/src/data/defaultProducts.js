import EarbudsImg from "../img/wireless_earbuds.jpg";
import MugImg from "../img/travel_mug.jpg";
import BackpackImg from "../img/notebook_backpack.jpg";
import WatchImg from "../img/smart_watch.jpg";
import LampImg from "../img/desk_lamp.jpg";
import ShoesImg from "../img/running_shoes.jpg";

const defaultProducts = [
    {
      id: "p1",
      name: "Wireless Earbuds",
      category: "Electronics",
      description: "Comfortable wireless earbuds with noise reduction.",
      spec: "Bluetooth 5.2, 24h battery",
      rating: 4.5,
      price: 899.0,
      quantity: 3,
      image: EarbudsImg
    },
    {
      id: "p2",
      name: "Travel Mug",
      category: "Home",
      description: "Stainless steel travel mug keeps drinks hot.",
      spec: "500ml, double-wall",
      rating: 4.2,
      price: 349.0,
      quantity: 12,
      image: MugImg
    },
    {
      id: "p3",
      name: "Notebook Backpack",
      category: "Bags",
      description: "Durable backpack with laptop compartment.",
      spec: "15.6 inch laptop sleeve, water-resistant",
      rating: 4.7,
      price: 1299.0,
      quantity: 2,
      image: BackpackImg
    },
    {
      id: "p4",
      name: "Smart Watch",
      category: "Electronics",
      description: "Track your fitness and notifications.",
      spec: "Heart rate, GPS, 7-day battery",
      rating: 4.4,
      price: 1999.0,
      quantity: 5,
      image: WatchImg
    },
    {
      id: "p5",
      name: "Desk Lamp",
      category: "Home",
      description: "LED desk lamp with adjustable brightness.",
      spec: "Touch control, 3 brightness levels",
      rating: 4.1,
      price: 499.0,
      quantity: 7,
      image: LampImg
    },
    {
      id: "p6",
      name: "Running Shoes",
      category: "Shoes",
      description: "Lightweight and comfortable for daily runs.",
      spec: "Breathable mesh, size 6-12",
      rating: 4.6,
      price: 1599.0,
      quantity: 4,
      image: ShoesImg
    }
  ];
  
  export default defaultProducts;
  