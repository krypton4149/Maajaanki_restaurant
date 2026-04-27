export type ThaliMenuItem = {
  name: string;
  price: string;
  description?: string;
  tags?: string[];
};

export type ThaliMenuSection = {
  id: string;
  navLabel: string;
  title: string;
  subtitle: string;
  items: ThaliMenuItem[];
};

export const thaliMenuSections: ThaliMenuSection[] = [
  {
    id: "thalis",
    navLabel: "Thalis",
    title: "Thalis",
    subtitle: "House platters",
    items: [
      {
        name: "Jaanki Special Thali",
        price: "—",
        description:
          "Kaju masala, paneer gravy, dal makhni, mix veg, Kashmiri pulav, 1 laccha paratha, 1 stuffed naan, 1 missi roti, shahi tukda or gulab jamun.",
      },
      {
        name: "Deluxe Thali",
        price: "₹360",
        description:
          "Paneer gravy, dal fry, mix veg, jeera rice, 1 laccha paratha, 1 butter naan, gulab jamun.",
      },
    ],
  },
  {
    id: "desserts",
    navLabel: "Desserts",
    title: "Desserts",
    subtitle: "Sweet finish",
    items: [
      { name: "Gulab Jamun", price: "₹45" },
      { name: "Gajar Halwa", price: "₹80" },
      { name: "Gulab Jamun with Ice Cream", price: "₹99" },
      { name: "Shahi Tukda", price: "₹155" },
      { name: "Moong Dal Halwa", price: "₹155" },
      { name: "Sizzling Brownie with Ice Cream", price: "₹199" },
    ],
  },
  {
    id: "continental",
    navLabel: "Continental",
    title: "Continental",
    subtitle: "Light plates",
    items: [
      { name: "Veg Sandwich", price: "₹149" },
      { name: "Veg Cheese Sandwich", price: "₹180" },
      { name: "Veg Cheese Grilled Sandwich", price: "₹220" },
      { name: "Bombay Masala Sandwich", price: "₹229" },
      { name: "Corn Spinach Sandwich", price: "₹240" },
      { name: "Veg Supreme Burger", price: "₹149" },
    ],
  },
  {
    id: "ice-creams",
    navLabel: "Ice creams",
    title: "Ice creams",
    subtitle: "Scoops & sundaes",
    items: [
      { name: "Vanilla Ice Cream", price: "₹70" },
      { name: "Strawberry Ice Cream", price: "₹70" },
      { name: "Rich Dark Chocolate Ice Cream", price: "₹99" },
      { name: "Butter Scotch Ice Cream", price: "₹99" },
      { name: "Kesar Pista Ice Cream", price: "₹99" },
      { name: "Tutti Frutti Ice Cream", price: "₹95" },
      { name: "Jaanki Special Triple Sundae", price: "₹205" },
      { name: "Jaanki Special Ice Cream", price: "₹245" },
    ],
  },
  {
    id: "momos",
    navLabel: "Momos",
    title: "Momos point",
    subtitle: "Steamed & fried",
    items: [
      { name: "Steamed Veg Momos", price: "₹265" },
      { name: "Fried Veg Momos", price: "₹275" },
      { name: "Rich Dark Chocolate Ice Cream", price: "₹295" },
      { name: "Steamed Paneer Momos", price: "₹310" },
      { name: "Fried Paneer Momos", price: "₹320" },
      { name: "Paneer Kurkure Momos", price: "₹330" },
      { name: "Veg Chilli Momos", price: "₹290" },
      { name: "Paneer Chilli Momos", price: "₹299" },
      { name: "Tandoori Malai Momos", price: "₹375" },
    ],
  },
  {
    id: "bread-basket",
    navLabel: "Bread basket",
    title: "Bread basket",
    subtitle: "From the tandoor",
    items: [
      { name: "Plain Roti", price: "₹25" },
      { name: "Butter Roti", price: "₹30" },
      { name: "Laccha Paratha", price: "₹65" },
      { name: "Missi Roti", price: "₹65" },
      { name: "Missi Masala Roti", price: "₹75" },
      { name: "Plain Naan", price: "₹65" },
      { name: "Butter Naan", price: "₹85" },
      { name: "Garlic Naan", price: "₹95" },
      { name: "Cheese Garlic Naan", price: "₹115" },
      { name: "Stuffed Naan", price: "₹115" },
      { name: "Paneer Stuffed Naan", price: "₹149" },
      { name: "Kabuli Naan", price: "₹135" },
      { name: "Stuffed Kulcha", price: "₹125" },
      { name: "Paneer Kulcha", price: "₹145" },
      { name: "Kashmiri Naan", price: "₹145" },
      { name: "Soya Keema Naan (spicy)", price: "₹165" },
      { name: "Mughlai Khamiri Roti", price: "₹135" },
      { name: "Green Chilli Laccha Paratha", price: "₹65" },
    ],
  },
  {
    id: "snacks",
    navLabel: "Snacks",
    title: "Snacks",
    subtitle: "Small bites",
    items: [
      { name: "Veg Pakoda (assorted)", price: "₹175" },
      { name: "Paneer Pakoda", price: "₹240" },
      { name: "Cheese Balls", price: "₹280" },
      { name: "Veg Cutlet", price: "₹180" },
      { name: "Paneer Cutlet", price: "₹280" },
      { name: "Corn Cutlet", price: "₹280" },
      { name: "Paneer Rolls", price: "₹280" },
      { name: "Veg Spring Rolls", price: "₹280" },
      { name: "French Fries", price: "₹180" },
      { name: "Peri-Peri Masala Fries", price: "₹190" },
      { name: "Baked Cheesy Fries", price: "₹299" },
      { name: "Cigar Rolls", price: "₹260" },
      { name: "Mushroom Duplex", price: "₹300" },
      { name: "Chilli Honey Potato", price: "₹260" },
      { name: "Chilli Potato", price: "₹250" },
      { name: "Fry Kaju Masala", price: "₹399" },
      { name: "Masala Papad", price: "₹120" },
      { name: "Cheese Chilly Toast", price: "₹220" },
      { name: "Garlic Bread", price: "₹170" },
      { name: "Cheese Garlic Bread", price: "₹240" },
      {
        name: "Bombay Pav Bhaji",
        price: "₹190",
        description: "Extra pav ₹60.",
      },
      {
        name: "Punjabi Choley Bhature",
        price: "—",
        description: "Extra choley ₹120.",
      },
    ],
  },
  {
    id: "rice",
    navLabel: "Rice",
    title: "Rice",
    subtitle: "Pulav & biryani",
    items: [
      { name: "Steamed Rice", price: "₹210" },
      { name: "Jeera Rice", price: "₹225" },
      { name: "Veg Pulav", price: "₹245" },
      { name: "Matar Pulav", price: "₹290" },
      { name: "Paneer Pulav", price: "₹295" },
      { name: "Kashmiri Pulav", price: "₹320" },
      { name: "Veg Biryani", price: "₹340" },
      { name: "Veg Hyderabadi Biryani", price: "₹365" },
    ],
  },
  {
    id: "oriental",
    navLabel: "Oriental",
    title: "Oriental cuisine",
    subtitle: "Sushi & Thai",
    items: [
      { name: "California Roll Sushi", price: "₹650" },
      { name: "Veg Tempura Sushi Rolls", price: "₹699" },
      { name: "Green Thai Curry", price: "₹480" },
      { name: "Red Thai Curry", price: "₹480" },
    ],
  },
  {
    id: "beverages",
    navLabel: "Beverages",
    title: "Hot & cold beverages",
    subtitle: "Drinks",
    items: [
      { name: "Fresh Lime Soda (sweet / salty)", price: "₹79" },
      { name: "Cold Coffee (with ice cream)", price: "₹199" },
      {
        name: "Milk Shakes (with ice cream)",
        price: "₹200",
        description:
          "Vanilla · strawberry · chocolate · butterscotch · Oreo · Kitkat.",
      },
      { name: "Masala Tea", price: "₹40" },
      { name: "Hot Coffee", price: "₹80" },
      { name: "Hot Chocolate", price: "₹90" },
    ],
  },
  {
    id: "sizzlers",
    navLabel: "Sizzlers",
    title: "Sizzlers",
    subtitle: "On the stone",
    items: [
      { name: "Veg Sizzler (spicy)", price: "₹455" },
      { name: "Manchurian Sizzler", price: "₹445" },
      { name: "Chilli Paneer Sizzler", price: "₹465" },
      { name: "Jaanki Special Sizzler", price: "₹510" },
    ],
  },
  {
    id: "tandoori-starters",
    navLabel: "Tandoori",
    title: "Tandoori starters",
    subtitle: "From the tandoor",
    items: [
      { name: "Hara Bhara Kababs", price: "₹195" },
      { name: "Paneer Tikka", price: "₹465" },
      { name: "Soya Chaap Tikka", price: "₹349" },
      { name: "Jaanki Special Tandoori Platter", price: "₹525" },
    ],
  },
  {
    id: "indian-main",
    navLabel: "Indian mains",
    title: "Indian main course",
    subtitle: "Curries & gravies",
    items: [
      { name: "Dal Makhani", price: "₹335" },
      { name: "Paneer Butter Masala", price: "₹425" },
      { name: "Malai Kofta", price: "₹425" },
      { name: "Kadai Paneer", price: "₹425" },
      { name: "Handi Paneer Jaanki Special", price: "₹555" },
      { name: "Kaju Masala Curry", price: "₹499" },
    ],
  },
  {
    id: "pasta-pizza",
    navLabel: "Pasta & pizza",
    title: "Pasta & pizza",
    subtitle: "Italian corner",
    items: [
      { name: "Pasta (Alfredo sauce)", price: "₹310" },
      { name: "Margherita Pizza", price: "₹290" },
      { name: "Country Feast Pizza", price: "₹380" },
      { name: "Jaanki Special Pizza", price: "₹510" },
    ],
  },
  {
    id: "chinese-noodles",
    navLabel: "Chinese",
    title: "Chinese & noodles",
    subtitle: "Indo-Chinese",
    items: [
      { name: "Veg Manchurian Dry", price: "₹365" },
      { name: "Chilli Paneer Dry", price: "₹395" },
      { name: "Veg Hakka Noodles", price: "₹185" },
      { name: "Jaanki Special Spicy Noodles", price: "₹225" },
    ],
  },
  {
    id: "south-indian",
    navLabel: "South Indian",
    title: "South Indian",
    subtitle: "Classics",
    items: [
      { name: "Masala Dosa", price: "₹180" },
      { name: "Paneer Masala Dosa", price: "₹260" },
      { name: "Idli Sambhar", price: "₹180" },
    ],
  },
];
