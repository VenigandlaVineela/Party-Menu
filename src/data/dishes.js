// src/data/dishes.js
export const dishes = [
  // STARTERS
  {
    id: 1,
    name: "Veg Spring Rolls",
    mealType: "STARTER",
    type: "VEG",
    description: "Crispy golden rolls stuffed with vegetables, served with sweet chili sauce.",
    ingredients: [
      { name: "Cabbage", qty: "50g" },
      { name: "Carrot", qty: "30g" },
      { name: "Spring Roll Sheets", qty: "2 pcs" }
    ],
    image: "/images/vegRolls.jpeg"
  },
  {
    id: 2,
    name: "Paneer Tikka",
    mealType: "STARTER",
    type: "VEG",
    description: "Marinated paneer cubes grilled to perfection with capsicum and onion.",
    ingredients: [
      { name: "Paneer", qty: "100g" },
      { name: "Yogurt", qty: "50g" },
      { name: "Spices", qty: "10g" }
    ],
    image: "/images/paneerTikka.jpeg"
  },
  {
    id: 3,
    name: "Chicken Tikka",
    mealType: "STARTER",
    type: "NON-VEG",
    description: "Juicy chicken chunks marinated with Indian spices and grilled.",
    ingredients: [
      { name: "Chicken", qty: "120g" },
      { name: "Yogurt", qty: "50g" },
      { name: "Lemon", qty: "5ml" }
    ],
    image: "/images/chickenTikka.jpeg"
  },
  {
    id: 4,
    name: "French Fries",
    mealType: "STARTER",
    type: "VEG",
    description: "Crispy potato fries served with ketchup.",
    ingredients: [
      { name: "Potatoes", qty: "150g" },
      { name: "Salt", qty: "to taste" }
    ],
    image: "/images/frenchFries.jpeg"
  },
  {
    id: 5,
    name: "Garlic Bread",
    mealType: "STARTER",
    type: "VEG",
    description: "Toasted bread with garlic butter and herbs.",
    ingredients: [
      { name: "Bread", qty: "2 slices" },
      { name: "Garlic", qty: "5g" },
      { name: "Butter", qty: "10g" }
    ],
    image: "/images/garlicBread.jpeg"
  },
  {
    id: 6,
    name: "Veg Manchurian",
    mealType: "STARTER",
    type: "VEG",
    description: "Deep fried vegetable balls tossed in spicy sauce.",
    ingredients: [
      { name: "Cabbage", qty: "50g" },
      { name: "Carrot", qty: "30g" },
      { name: "Soy Sauce", qty: "10ml" }
    ],
    image: "/images/vegManchuria.jpeg"
  },
  {
    id: 7,
    name: "Chicken Wings",
    mealType: "STARTER",
    type: "NON-VEG",
    description: "Spicy glazed chicken wings served hot.",
    ingredients: [
      { name: "Chicken Wings", qty: "6 pcs" },
      { name: "Hot Sauce", qty: "20ml" }
    ],
    image: "/images/chickenWings.jpeg"
  },
  {
    id: 8,
    name: "Hara Bhara Kabab",
    mealType: "STARTER",
    type: "VEG",
    description: "Healthy kababs made with spinach, peas and potatoes.",
    ingredients: [
      { name: "Spinach", qty: "50g" },
      { name: "Peas", qty: "30g" },
      { name: "Potato", qty: "80g" }
    ],
    image: "/images/haraKebab.jpeg"
  },
  {
    id: 9,
    name: "Fish Fingers",
    mealType: "STARTER",
    type: "NON-VEG",
    description: "Crispy breadcrumb coated fish fillets fried golden.",
    ingredients: [
      { name: "Fish Fillet", qty: "120g" },
      { name: "Breadcrumbs", qty: "30g" }
    ],
    image: "/images/fishFingers.jpeg"
  },
  {
    id: 10,
    name: "Nachos with Salsa",
    mealType: "STARTER",
    type: "VEG",
    description: "Crispy nachos served with tangy salsa dip.",
    ingredients: [
      { name: "Nachos", qty: "50g" },
      { name: "Tomato Salsa", qty: "30g" }
    ],
    image: "/images/nachosSalsa.jpeg"
  },

  // MAIN COURSE
  {
    id: 11,
    name: "Margherita Pizza",
    mealType: "MAIN COURSE",
    type: "VEG",
    description: "Classic thin-crust pizza with tomato sauce, basil, and mozzarella.",
    ingredients: [
      { name: "Pizza Dough", qty: "1 pc" },
      { name: "Tomato Sauce", qty: "80g" },
      { name: "Mozzarella", qty: "120g" }
    ],
    image: "/images/pizza.jpeg"
  },
  {
    id: 12,
    name: "Classic Burger",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    description: "Juicy beef patty with lettuce, tomato and special sauce.",
    ingredients: [
      { name: "Beef Patty", qty: "150g" },
      { name: "Bun", qty: "1 pc" },
      { name: "Lettuce", qty: "20g" }
    ],
    image: "/images/burger.jpeg"
  },
  {
    id: 13,
    name: "Paneer Butter Masala",
    mealType: "MAIN COURSE",
    type: "VEG",
    description: "Creamy tomato-based curry with paneer cubes.",
    ingredients: [
      { name: "Paneer", qty: "100g" },
      { name: "Tomato Puree", qty: "80g" },
      { name: "Cream", qty: "20ml" }
    ],
    image: "/images/PannerbutterMasala.jpeg"
  },
  {
    id: 14,
    name: "Butter Chicken",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    description: "Rich and creamy chicken curry cooked in butter and tomato base.",
    ingredients: [
      { name: "Chicken", qty: "150g" },
      { name: "Butter", qty: "20g" },
      { name: "Cream", qty: "20ml" }
    ],
    image: "/images/butterChicken.jpeg"
  },
  {
    id: 15,
    name: "Veg Biryani",
    mealType: "MAIN COURSE",
    type: "VEG",
    description: "Fragrant rice cooked with vegetables and spices.",
    ingredients: [
      { name: "Basmati Rice", qty: "120g" },
      { name: "Mixed Vegetables", qty: "100g" },
      { name: "Spices", qty: "10g" }
    ],
    image: "/images/vegbiryani.jpeg"
  },
  {
    id: 16,
    name: "Chicken Biryani",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    description: "Flavored rice cooked with marinated chicken and spices.",
    ingredients: [
      { name: "Chicken", qty: "150g" },
      { name: "Basmati Rice", qty: "120g" },
      { name: "Spices", qty: "15g" }
    ],
    image: "/images/chickenBiryani.jpeg"
  },
  {
    id: 17,
    name: "Dal Tadka",
    mealType: "MAIN COURSE",
    type: "VEG",
    description: "Yellow dal cooked with spices and tempered with ghee and garlic.",
    ingredients: [
      { name: "Toor Dal", qty: "80g" },
      { name: "Garlic", qty: "5g" },
      { name: "Ghee", qty: "10g" }
    ],
    image: "/images/dalTadaka.jpeg"
  },
  {
    id: 18,
    name: "Grilled Fish",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    description: "Tender fish fillet grilled with lemon and herbs.",
    ingredients: [
      { name: "Fish Fillet", qty: "200g" },
      { name: "Lemon", qty: "10ml" }
    ],
    image: "/images/grilledfish.jpeg"
  },
  {
    id: 19,
    name: "Veg Fried Rice",
    mealType: "MAIN COURSE",
    type: "VEG",
    description: "Fried rice tossed with vegetables and soy sauce.",
    ingredients: [
      { name: "Rice", qty: "120g" },
      { name: "Carrot", qty: "20g" },
      { name: "Soy Sauce", qty: "10ml" }
    ],
    image: "/images/vegFriedRice.jpeg"
  },
  {
    id: 20,
    name: "Chicken Curry",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    description: "Spicy chicken curry cooked with onion, tomato and spices.",
    ingredients: [
      { name: "Chicken", qty: "150g" },
      { name: "Onion", qty: "50g" },
      { name: "Tomato", qty: "50g" }
    ],
    image: "/images/chickenCurry.jpeg"
  },

  // DESSERTS
  {
    id: 21,
    name: "Pink Ice Cream",
    mealType: "DESSERT",
    type: "VEG",
    description: "Creamy rose-flavored ice cream topped with sprinkles.",
    ingredients: [
      { name: "Milk", qty: "200ml" },
      { name: "Sugar", qty: "50g" },
      { name: "Rose Syrup", qty: "10ml" }
    ],
    image: "/images/icecream.jpg"
  },
  {
    id: 22,
    name: "Chocolate Brownie",
    mealType: "DESSERT",
    type: "VEG",
    description: "Rich chocolate brownie served warm.",
    ingredients: [
      { name: "Flour", qty: "50g" },
      { name: "Cocoa", qty: "20g" },
      { name: "Sugar", qty: "30g" }
    ],
    image: "/images/browny.jpeg"
  },
  {
    id: 23,
    name: "Gulab Jamun",
    mealType: "DESSERT",
    type: "VEG",
    description: "Soft milk dumplings soaked in sugar syrup.",
    ingredients: [
      { name: "Khoya", qty: "50g" },
      { name: "Sugar Syrup", qty: "50ml" }
    ],
    image: "/images/jamun.jpeg"
  },
  {
    id: 24,
    name: "Rasmalai",
    mealType: "DESSERT",
    type: "VEG",
    description: "Soft paneer discs soaked in sweetened milk.",
    ingredients: [
      { name: "Paneer", qty: "50g" },
      { name: "Milk", qty: "200ml" }
    ],
    image: "/images/rasmalai.jpeg"
  },
  {
    id: 25,
    name: "Cheesecake",
    mealType: "DESSERT",
    type: "VEG",
    description: "Creamy baked cheesecake topped with berries.",
    ingredients: [
      { name: "Cream Cheese", qty: "100g" },
      { name: "Sugar", qty: "30g" },
      { name: "Berries", qty: "20g" }
    ],
    image: "/images/cheesecake.jpeg"
  },
  {
    id: 26,
    name: "Fruit Salad",
    mealType: "DESSERT",
    type: "VEG",
    description: "Fresh seasonal fruits served with cream.",
    ingredients: [
      { name: "Mixed Fruits", qty: "150g" },
      { name: "Cream", qty: "30ml" }
    ],
    image: "/images/fruitsalad.jpeg"
  },
  {
    id: 27,
    name: "Ice Cream Sundae",
    mealType: "DESSERT",
    type: "VEG",
    description: "Ice cream topped with chocolate syrup and nuts.",
    ingredients: [
      { name: "Ice Cream", qty: "100g" },
      { name: "Chocolate Syrup", qty: "20ml" },
      { name: "Nuts", qty: "10g" }
    ],
    image: "/images/icecreamSunde.jpeg"
  },
  {
    id: 28,
    name: "Pudding",
    mealType: "DESSERT",
    type: "VEG",
    description: "Creamy pudding flavored with vanilla.",
    ingredients: [
      { name: "Milk", qty: "200ml" },
      { name: "Sugar", qty: "30g" },
      { name: "Vanilla", qty: "5ml" }
    ],
    image: "/images/pudding.jpeg"
  },
  {
    id: 29,
    name: "Apple Pie",
    mealType: "DESSERT",
    type: "VEG",
    description: "Classic pie filled with sweet apple filling.",
    ingredients: [
      { name: "Apples", qty: "100g" },
      { name: "Flour", qty: "50g" },
      { name: "Sugar", qty: "30g" }
    ],
    image: "/images/applepie.jpeg"
  },
  {
    id: 30,
    name: "Mango Mousse",
    mealType: "DESSERT",
    type: "VEG",
    description: "Light and airy mousse made with mango pulp.",
    ingredients: [
      { name: "Mango Pulp", qty: "100g" },
      { name: "Cream", qty: "50ml" }
    ],
    image: "/images/mangoMousse.jpeg"
  },

  // SIDES
  {
    id: 31,
    name: "Cold Drink (Coke)",
    mealType: "SIDES",
    type: "VEG",
    description: "Chilled carbonated cola to refresh your guests.",
    ingredients: [
      { name: "Coke Bottle", qty: "300ml" }
    ],
    image: "/images/drink.jpeg"
  },
  {
    id: 32,
    name: "Lemonade",
    mealType: "SIDES",
    type: "VEG",
    description: "Refreshing homemade lemonade with mint.",
    ingredients: [
      { name: "Lemon", qty: "2 pcs" },
      { name: "Sugar", qty: "20g" },
      { name: "Mint", qty: "5g" }
    ],
    image: "/images/lemondade.jpeg"
  },
  {
    id: 33,
    name: "Iced Tea",
    mealType: "SIDES",
    type: "VEG",
    description: "Chilled tea served with lemon and ice.",
    ingredients: [
      { name: "Tea", qty: "150ml" },
      { name: "Lemon", qty: "5ml" }
    ],
    image: "/images/icedTea.jpeg"
  },
  {
    id: 34,
    name: "Garlic Dip",
    mealType: "SIDES",
    type: "VEG",
    description: "Creamy garlic dip perfect for sides.",
    ingredients: [
      { name: "Garlic", qty: "10g" },
      { name: "Yogurt", qty: "50g" }
    ],
    image: "/images/garlicDip.jpeg"
  },
  {
    id: 35,
    name: "French Fries (Side)",
    mealType: "SIDES",
    type: "VEG",
    description: "Crispy fries as a quick snack.",
    ingredients: [
      { name: "Potatoes", qty: "100g" },
      { name: "Salt", qty: "to taste" }
    ],
    image: "/images/fries.jpeg"
  },
  {
    id: 36,
    name: "Onion Rings",
    mealType: "SIDES",
    type: "VEG",
    description: "Crispy fried onion rings.",
    ingredients: [
      { name: "Onion", qty: "80g" },
      { name: "Breadcrumbs", qty: "30g" }
    ],
    image: "/images/onionRings.jpeg"
  },
  {
    id: 37,
    name: "Salad Bowl",
    mealType: "SIDES",
    type: "VEG",
    description: "Fresh salad with greens and dressing.",
    ingredients: [
      { name: "Lettuce", qty: "50g" },
      { name: "Cucumber", qty: "30g" },
      { name: "Tomato", qty: "30g" }
    ],
    image: "/images/saladBowl.jpeg"
  },
  {
    id: 38,
    name: "Curd",
    mealType: "SIDES",
    type: "VEG",
    description: "Plain curd served with meals.",
    ingredients: [
      { name: "Milk", qty: "200ml" },
      { name: "Curd Culture", qty: "5g" }
    ],
    image: "/images/curd.jpeg"
  },
  {
    id: 39,
    name: "Soup Bowl",
    mealType: "SIDES",
    type: "VEG",
    description: "Warm vegetable soup bowl.",
    ingredients: [
      { name: "Mixed Vegetables", qty: "100g" },
      { name: "Spices", qty: "5g" }
    ],
    image: "/images/soupBowl.jpeg"
  },
  {
    id: 40,
    name: "Smoothie",
    mealType: "SIDES",
    type: "VEG",
    description: "Fruit smoothie blended with yogurt.",
    ingredients: [
      { name: "Banana", qty: "1 pc" },
      { name: "Milk", qty: "150ml" },
      { name: "Yogurt", qty: "50ml" }
    ],
    image: "/images/smoothie.jpeg"
  }
];
