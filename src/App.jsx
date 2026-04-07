// import './App.css'

// function App() {
//   return (
//     <div>
//       <nav className="navbar">
//         <h2>ShopWithLoba</h2>
//         <ul>
//           <li>Home</li>
//           <li>Products</li>
//           <li>Cart</li>
//         </ul>
//       </nav>

//       <h1>Welcome to my store 🛒</h1>
//     </div>
//   )

// function App() {
//   const products = [
//     { id: 1, name: "Sneakers", price: "#50" },
//     { id: 2, name: "T-Shirt", price: "#20" },
//     { id: 3, name: "Cap", price: "#15" },
//   ]

//   return (
//     <div>
//       <nav className="navbar">
//         <h2>ShopWithLoba</h2>
//         <ul>
//           <li>Home</li>
//           <li>Products</li>
//           <li>Cart</li>
//         </ul>
//       </nav>

//       <h1>Products</h1>

//       <div className="products">
//         {products.map(product => (
//           <div key={product.id} className="card">
//             <h3>{product.name}</h3>
//             <p>{product.price}</p>
//             <button>Add to Cart</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// }

// export default App
import { useState } from 'react'
import './App.css'

function App() {
  const [cart, setCart] = useState([])

  const products = [
    { id: 1, name: "Sneakers", price: 50 },
    { id: 2, name: "T-Shirt", price: 20 },
    { id: 3, name: "Cap", price: 15 },
  ]

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  return (
    <div>
      <nav className="navbar">
        <h2>ShopWithLoba</h2>
        <p>Cart: {cart.length}</p>
      </nav>

      <h1>Products</h1>

      <div className="products">
        {products.map(product => (
          <div key={product.id} className="card">
            <h3>{product.name}</h3>
            <p>#{product.price}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App


