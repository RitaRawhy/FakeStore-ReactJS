import React,{useState,useEffect,createContext, Children} from 'react'
import axios from 'axios';

export  const ProductContext = createContext();

export default function ProductProvider(props) {

  const [products,setProducts] = useState([])
   const [categories, setCategories] = useState([]);
  
    const getProducts = async () => {
 try {
 const response = await axios.get('https://fakestoreapi.com/products');
 setProducts(response.data);
 } catch (error) {
 console.error('Error fetching products:', error);
 }
 }; // getAllProducts

  

const getCategories = async () => {
 try {
 const res = await 
axios.get('https://fakestoreapi.com/products/categories');
 setCategories(res.data);
 } catch (err) {
 console.error(err);
 }
 };

  const getProductsByCategory = async (category) => {
 try {
 const res = await 
axios.get(`https://fakestoreapi.com/products/category/${category}`);
 setProducts(res.data);
 } catch (err) {
 console.error(err);
 }
 };

  useEffect(()=>{
    getProducts()
    getCategories();
   } , [])
   console.log(products)
   console.log(categories)
  return (
   <ProductContext.Provider value={{products,categories,getProductsByCategory,getProducts}}>
               {props.children}
   </ProductContext.Provider>
  )
}
