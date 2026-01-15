import axios from 'axios'
import { useEffect, useState } from 'react';
import { Loader } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function App() {
  const [product, setProduct] = useState([])
 async function getAllProducts() {    
  const response = await axios.get('https://fakestoreapi.com/products');
  //console.log(response.data);
  setProduct(response.data)
 }

 useEffect(() => {
  getAllProducts()
 }, []);


 if (product.length === 0) {
  return (
  <h1>
    <Loader size={100}/> Please wait...
  </h1>
  );
 }
``
  return (
    <>
    <h1>ALL PRODUCTS</h1>
    <div className='grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 p-10'> 
    {product.map((item) => (
      <div className='shadow rounded-2xl p-5' key={item.id}>
        <Link to={"product/" + item.id}>
        <img src={item.image} alt="" className="h-50"/>
        <h2 ClassName="text-2xl font-bold my-3 line-clamp-1 ">{item.title}</h2>
        <p ClassName="line-clamp-2">{item.description}</p>
        <p ClassName="text-lg font-bold my-3 ">{item.price}</p>
        </Link>
      </div>
    ))}
    </div>
    </>
  )
}
