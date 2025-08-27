import logo from "../assets/images/ucard.webp";

const ProductCard = () => {
  return (
    <div className="product-card">
      <div className="ucard-images">
        <div className="image-box">
          <img src={logo} alt="logo" />
        </div>
      </div>

      <div className="ucard-content">
        <div className="title-content">
          <h3 className="ucard-title">UCard</h3>
          <div className="more-btn">
            <a href="https://unibank.az/az/cards/view/1998/ucard" target="">
              <span>Ətraflı</span>
              <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
        <p className="content">
          UCard - kredit və multivalyutalı debet kartını özündə birləşdirən tək
          kartdır.
        </p>
        <div className="companies">
          <div className="company">
            <i class="fa-regular fa-file"></i>
            <span>Multivalyutalı tək kart</span>
          </div>
          <div className="company">
            <i class="fa-solid fa-hourglass"></i>
            <span>40 günədək faizsiz kredit</span>
          </div>
          <div className="company">
            <i class="fa-solid fa-right-left"></i>
            <span>24 ayadək faizsiz alış-veriş</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
