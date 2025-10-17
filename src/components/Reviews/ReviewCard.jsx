// ReviewCard.jsx
import { FaQuoteLeft } from "react-icons/fa6";

const ReviewCard = ({ image, name, comment, rating }) => {
    return (
        <div className="review-card text-center p-4 bg-white rounded-2xl shadow-md">
            <img
                src={image}
                alt={name}
                className="w-20 h-20 rounded-full mx-auto mb-3"
            />
            <div className="stars mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                    <span
                        key={i}
                        style={{ color: i < rating ? "#7c3aed" : "#ccc", fontSize: "18px" }}
                    >
                        ★
                    </span>
                ))}
            </div>
                  <p className="comment text-gray-600 mb-4">{comment}</p>

            <div className="information">
                <FaQuoteLeft size={50} color="#7c3aed" />
                <div className="text-left">
                    <h5 className="font-semibold">{name}</h5>
                    <small className="text-sm text-gray-500">Store customer</small>
                </div>
            </div>

        </div>
    );
};

export default ReviewCard;
