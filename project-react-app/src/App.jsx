import axios from 'axios';
import { useEffect, useState } from 'react';

function App() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((response) => {
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.log(error);


      });

  }, []);
  console.log(products);

  return (
    <div>
      <h1>Products list
      </h1>
      {products.map((product) => (
        <div key={product.id}
          style={{
            border: "1px solid black", margin: "10px", padding: "10px"

          }}
        >
          <img src={product.thumbnail} alt={product.title} width="100px" />
          <h2>{product.title}</h2>
          </div>
        ))
      
    
}

        </div>
      )}
      export default App;