import ProductCard from './components/ProductCard'
import laptops from './mockdata/products'

function App() {
  const styles = {
    grid: {
      display: "grid",
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: "16px",
    }
  }

  return (
    <>
      <div style={styles.grid}>
        {laptops.map((product) => (
          <ProductCard
            key={product.id}
            productName={product.productName}
            price={product.price}
            description={product.description}
            imgUrl={product.imgUrl} />
        ))}
      </div>
    </>
  )
}

export default App;