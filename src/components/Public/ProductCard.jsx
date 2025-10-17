import { FaEye } from "react-icons/fa";
import { BsCartPlus } from "react-icons/bs";
import { CiHeart } from "react-icons/ci";
import "./ProductCard.css";
const ProductCard = ({ image, hoverImage, category, name, oldPrice, newPrice, sale }) => {
    return (
        <div className="card border-0 shadow-sm text-center h-100">
            <div className="card-body d-flex flex-column align-items-center">
                <div className="image-container position-relative">
                    <img
                        src={image}
                        alt={name}
                        className="img-fluid mb-3 product-image main-image"
                        style={{ width: "400px", objectFit: "contain" }}
                    />
                    <img
                        src={hoverImage}
                        alt={name}
                        className="img-fluid mb-3 product-image hover-image"
                        style={{ width: "400px", objectFit: "contain" }}
                    />

                    <div className="overlay-icons d-flex justify-content-center align-items-center">
                        <div className="icon"><FaEye /></div>
                        <div className="icon mx-2"><BsCartPlus /></div>
                        <div className="icon"><CiHeart /></div>
                    </div>
                </div>


                <small className="text-muted">{category}</small>
                <h5 className="mt-2">{name}</h5>
                <p className="mb-0 text-muted">
                    <span className="text-decoration-line-through me-1">
                        {oldPrice}
                    </span>
                    <span className="fw-bold new-price">{newPrice}</span>
                </p>
            </div>
            <div className="card-footer bg-white border-top d-flex justify-content-between align-items-center">
                <span className="badge bg-success">{sale} SALE</span>
                <div className=" stars">{"★".repeat(5)}</div>
            </div>
        </div>
    )
}

export default ProductCard