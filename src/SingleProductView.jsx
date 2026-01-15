import React from 'react';
import { useParams } from "react-router-dom";
export const SingleProductView = () => {
    
function getSingleProductById() {
        const [product, setProduct] = useState(null);
        const{ id } = useParams();
    }

async function getSingleProductById() {
    const { data } = await axios.get("https://fakestoreapi.com/products" + id)
    setProduct(data);
}

useEffect(() => {
    getSingleProductById();
}, []);

if(!product) {
    return <h1>Loading...</h1>
}

  return (
    <div>
        <h1>SingleProductView</h1>
        <div className='grid grid-cols-2'>
            <img src="{product.img}" alt="" className="h-100" />
        </div>
        <div>
            <h1 className="text-orange-700 font-semibold text-2xl mb-10">
                {product.title}
            </h1>
            <p>{product.description}</p>
            <h1 className="text-5xl mt-4">${product.price}</h1>
        </div>
    </div>
  );
}

export default SingleProductView;
