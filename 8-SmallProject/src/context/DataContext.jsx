import React from 'react'
import { createContext } from 'react'
import { useState } from 'react';

export const Data = createContext(null);

const DataContext = (props) => {

  let data = [
    {
      title: "Spaghetti Carbonara",
      chef: "Gordon Ramsay",
      description: "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
      image: "https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      category: "dinner",
      id: " 56rvun4 j6eh5tr"
    },
    {
      title: "Avocado Toast",
      chef: "Jamie Oliver",
      description: "A healthy breakfast option with mashed avocado, salt, pepper, and lemon juice on toasted bread.",
      image: "https://images.pexels.com/photos/691114/pexels-photo-691114.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "breakfast",
      id: "wv 45yg6te6yw3gww4e"
    },
    {
      title: "Veggie Spring Rolls",
      chef: "Sanjeev Kapoor",
      description: "Crispy rolls filled with fresh vegetables and served with sweet chili sauce.",
      image: "https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      category: "snacks",
      id: "46uby345wetfv"
    },
    {
      title: "Chicken Biryani",
      chef: "Ranveer Brar",
      description: "A flavorful rice dish with marinated chicken, aromatic spices, and herbs.",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      category: "dinner",
      id: "vwy5wg4g5uyh34w5g"
    },
    {
      title: "Pancakes",
      chef: "Nigella Lawson",
      description: "Fluffy pancakes served with maple syrup and fresh berries.",
      image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      category: "breakfast",
      id: "67uhygw4efs"
    },
    {
      title: "Spaghetti Carbonara",
      chef: "Gordon Ramsay",
      description: "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
      image: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "dinner",
      id: "56yv245wrfe4c"
    },
    {
      title: "Avocado Toast",
      chef: "Jamie Oliver",
      description: "A healthy breakfast option with mashed avocado, salt, pepper, and lemon juice on toasted bread.",
      image: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "breakfast",
      id: "576bj h354gwefwv4 t"
    },
    {
      title: "Veggie Spring Rolls",
      chef: "Sanjeev Kapoor",
      description: "Crispy rolls filled with fresh vegetables and served with sweet chili sauce.",
      image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "snacks",
      id: "thvg4frect65vu7653"
    },
    {
      title: "Chicken Biryani",
      chef: "Ranveer Brar",
      description: "A flavorful rice dish with marinated chicken, aromatic spices, and herbs.",
      image: "https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "dinner",
      id: "3v5u64yh63g54fr"
    },
    {
      title: "Pancakes",
      chef: "Nigella Lawson",
      description: "Fluffy pancakes served with maple syrup and fresh berries.",
      image: "https://images.pexels.com/photos/718742/pexels-photo-718742.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "breakfast",
      id: "456ub473gt"
    },
    {
      title: "Caesar Salad",
      chef: "Jamie Oliver",
      description: "Crisp romaine lettuce tossed with Caesar dressing, croutons, and parmesan cheese.",
      image: "https://images.pexels.com/photos/1400172/pexels-photo-1400172.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "lunch",
      id: "5786uyhtegv"
    },
    {
      title: "Grilled Cheese Sandwich",
      chef: "Gordon Ramsay",
      description: "Golden, crispy bread filled with melted cheese.",
      image: "https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      category: "snacks",
      id: "vu7iu67j4hg5t"
    },
    {
      title: "Vegetable Stir Fry",
      chef: "Sanjeev Kapoor",
      description: "A mix of colorful vegetables stir-fried with soy sauce and spices.",
      image: "https://images.pexels.com/photos/1860204/pexels-photo-1860204.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "dinner",
      id: "ve5u6674heg5"
    },
    {
      title: "Mango Smoothie",
      chef: "Jamie Oliver",
      description: "A refreshing blend of ripe mangoes and yogurt.",
      image: "https://images.pexels.com/photos/541216/pexels-photo-541216.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "breakfast",
      id: "546ub46v"
    },
    {
      title: "Chicken Tikka Masala",
      chef: "Ranveer Brar",
      description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
      image: "https://images.pexels.com/photos/1907244/pexels-photo-1907244.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "dinner",
      id: "ertye56 y563"
    },
    {
      title: "Chocolate Cake",
      chef: "Nigella Lawson",
      description: "A rich and moist chocolate cake topped with creamy frosting.",
      image: "https://images.pexels.com/photos/3789885/pexels-photo-3789885.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "dessert",
      id: " 465u74 65y "
    },
    {
      title: "Fruit Salad",
      chef: "Jamie Oliver",
      description: "A mix of fresh seasonal fruits tossed together.",
      image: "https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "snacks",
      id: " srtgw45tw43"
    },
    {
      title: "Beef Stew",
      chef: "Gordon Ramsay",
      description: "Tender beef chunks simmered with vegetables in a savory broth.",
      image: "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "dinner",
      id: " w45t wrt"
    },
    {
      title: "Vegetable Soup",
      chef: "Sanjeev Kapoor",
      description: "A hearty soup made with a variety of vegetables.",
      image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "lunch",
      id: "s45tyw45tv"
    },
    {
      title: "Apple Pie",
      chef: "Nigella Lawson",
      description: "A classic dessert with spiced apple filling in a flaky crust.",
      image: "https://images.pexels.com/photos/2454533/pexels-photo-2454533.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "dessert",
      id: "xfbser4334"
    }
  ]

  // localStorage.setItem('recipeData', JSON.stringify(data))

  // let data2 = JSON.parse(localStorage.getItem('recipeData'))

  const [recipedata, setrecipedata] = useState(data);
  



  return (
    <Data.Provider value={[recipedata, setrecipedata]}>
      {props.children}
    </Data.Provider>
  )
}

export default DataContext