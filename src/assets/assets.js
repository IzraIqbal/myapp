import menu_1 from "./menu_1.jpg";
import menu_2 from "./menu_2.jpg";
import menu_3 from "./menu_3.jpg";
import menu_4 from "./menu_4.jpg";
import menu_5 from "./menu_5.jpg";
import menu_6 from "./menu_6.jpg";
import menu_7 from "./menu_7.jpg";
import menu_8 from "./menu_8.jpg";
import food_1 from "./food_1.jpg";
import food_2 from "./food_2.jpg";
import food_3 from "./food_3.jpg";
import food_4 from "./food_4.jpg";
import food_5 from "./food_5.jpg";
import food_6 from "./food_6.jpg";
import food_7 from "./food_7.jpg";
import food_8 from "./food_8.jpg";
import food_9 from "./food_9.jpg";
import food_10 from "./food_10.jpg";
import food_11 from "./food_11.jpg";
import food_12 from "./food_12.jpg";
import food_13 from "./food_13.jpg";
import food_14 from "./food_14.jpg";
import food_15 from "./food_15.jpg";
import food_16 from "./food_16.jpg";
import food_17 from "./food_17.jpg";
import food_18 from "./food_18.jpg";
import food_19 from "./food_19.jpg";
import food_20 from "./food_20.jpg";
import rating from "./ratingf.png";
import add_icon from "./add_icon.png";
import remove_icon from "./remove_icon.png";
import add_green from "./add_icon_green.png";
import footer from "./footer.png";
import footer_logo from "./footer-logo.png";
import playstore from "./playstore.jpg";
import appstore from "./appstore.jpg";
import login_image from "./login_image.png";
export { add_icon };
export { rating };
export { remove_icon };
export { add_green };
export { footer };
export { footer_logo };
export { playstore };
export { appstore };
export { login_image };
export const menu_list = [
  { menu_name: "salad", menu_image: menu_1 },
  { menu_name: "Rolls", menu_image: menu_2 },
  {
    menu_name: "Dessert",
    menu_image: menu_3,
  },
  {
    menu_name: "Sandwich",
    menu_image: menu_4,
  },
  {
    menu_name: "Burger",
    menu_image: menu_5,
  },
  {
    menu_name: "Pizza",
    menu_image: menu_6,
  },
  {
    menu_name: "Noodles",
    menu_image: menu_7,
  },
  {
    menu_name: "Cake",
    menu_image: menu_8,
  },
];

export const food_list = [
  {
    id: 1,
    name: "Caesar Salad",
    image: food_1,
    price: 850,
    description:
      "Crisp romaine lettuce tossed with Caesar dressing, parmesan cheese, and crunchy croutons.",
    category: "salad",
  },
  {
    id: 2,
    name: "Greek Salad",
    image: food_2,
    price: 900,
    description:
      "A refreshing mix of tomatoes, cucumbers, red onions, olives, and feta cheese with olive oil dressing.",
    category: "salad",
  },
  {
    id: 3,
    name: "Quinoa & Veggie Bowl",
    image: food_3,
    price: 950,
    description:
      "A wholesome salad of quinoa, roasted vegetables, chickpeas, and lemon vinaigrette.",
    category: "salad",
  },
  {
    id: 4,
    name: "Spicy Chicken Roll",
    image: food_4,
    price: 850,
    description:
      "Tender grilled chicken wrapped in a soft paratha, with spicy mayo and lettuce.",
    category: "Rolls",
  },
  {
    id: 5,
    name: "Egg Cheese Roll",
    image: food_5,
    price: 700,
    description:
      "Fluffy egg omelet layered only with melted cheese in a more warm tortilla wrap with melted cheese.",
    category: "Rolls",
  },
  {
    id: 6,
    name: "BBQ Beef Roll",
    image: food_6,
    price: 950,
    description:
      "Slow-cooked beef in BBQ sauce with caramelized onions and coleslaw.",
    category: "Rolls",
  },
  {
    id: 7,
    name: "Veggie Delight Roll",
    image: food_7,
    price: 650,
    description:
      "A healthy mix of grilled veggies, hummus, and herbs in a soft roll.",
    category: "Rolls",
  },
  {
    id: 8,
    name: "Chocolate Lava Cake",
    image: food_8,
    price: 5.99,
    description:
      "Warm chocolate cake with a molten center, served with vanilla ice cream.",
    category: "Dessert",
  },
  {
    id: 9,
    name: "Cheesecake",
    image: food_9,
    price: 4.99,
    description:
      "Creamy cheesecake topped with fresh strawberries and strawberry glaze.",
    category: "Dessert",
  },
  {
    id: 10,
    name: "Tiramisu",
    image: food_10,
    price: 6.5,
    description:
      "Classic Italian dessert with layers of espresso-soaked ladyfingers and mascarpone cream.",
    category: "Dessert",
  },
  {
    id: 11,
    name: "Smooth Mango Pudding",
    image: food_11,
    price: 3.75,
    description:
      "Silky smooth mango-flavored pudding with a hint of coconut milk mango-flavored pudding smooth.",
    category: "Dessert",
  },
  {
    id: 12,
    name: "Churros with Chocolate Dip",
    image: food_12,
    price: 4.5,
    description:
      "Crispy cinnamon-sugar churros served with a rich chocolate dipping sauce.",
    category: "Dessert",
  },
  {
    id: 13,
    name: "Classic Club Sandwich",
    image: food_13,
    price: 950,
    description:
      "Triple-layered sandwich with grilled chicken, lettuce, tomatoes, fried egg, and mayo.",
    category: "Sandwich",
  },
  {
    id: 14,
    name: "Spicy Paneer Sandwich",
    image: food_14,
    price: 750,
    description:
      "Toasted sandwich filled with spicy marinated paneer, bell peppers, and mint chutney.",
    category: "Sandwich",
  },
  {
    id: 15,
    name: "Tuna Melt Sandwich",
    image: food_15,
    price: 850,
    description:
      "Creamy tuna salad and melted cheddar cheese grilled between slices of sourdough bread.",
    category: "Sandwich",
  },
  {
    id: 16,
    name: "Chicken Burger",
    image: food_16,
    price: 8.99,
    description:
      "Grilled chicken patty with double cheese, lettuce, and our special spicy mayo.",
    category: "Burger",
  },
  {
    id: 17,
    name: "Spicy Beef Burger",
    image: food_17,
    price: 9.49,
    description:
      "Juicy beef patty topped with jalapeños, pepper jack cheese, and chipotle sauce.",
    category: "Burger",
  },
  {
    id: 18,
    name: "Margherita Pizza",
    image: food_18,
    price: 1200,
    description:
      "Classic thin crust pizza topped with fresh tomatoes, basil, and mozzarella.",
    category: "Pizza",
  },
  {
    id: 19,
    name: "Chicken Hakka Noodles",
    image: food_19,
    price: 1050,
    description: "Stir-fried noodles with shredded chicken and Asian spices.",
    category: "Noodles",
  },
  {
    id: 6,
    name: "Strawberry Cheesecake",
    image: food_20,
    price: 700,
    description: "Creamy cheesecake topped with fresh strawberries and syrup.",
    category: "Cake",
  },
];
