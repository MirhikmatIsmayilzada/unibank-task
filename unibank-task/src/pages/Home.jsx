import ProductCard from "../components/ProductCard";
const Home = () => {
  return (
    <section id="home">
      <div className="container">
        <h2 className="kart">Kartlar</h2>
        <>
          <ProductCard />
        </>
      </div>
    </section>
  );
};

export default Home;
