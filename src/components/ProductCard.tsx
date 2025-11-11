import { useState } from "react";

type ProductCardProps = {
  name: string;
  price: number;
  image: string;
  onAdd: () => void;
};

export default function ProductCard({ name, price, image, onAdd }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    if (!added) onAdd();  
    setAdded(!added);     
  };

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      width: "150px",
      textAlign: "center",
      margin: "10px",
      borderRadius: "8px"
    }}>
      <img src={image} alt={name} style={{ width: "100%" }} />
      <h3>{name}</h3>
      <p>Rp{price}</p>
      <button
        onClick={handleClick}
        style={{
          backgroundColor: added ? "green" : "blue",
          color: "white",
          border: "none",
          padding: "5px 10px",
          borderRadius: "4px",
          cursor: "pointer"
        }}
      >
        {added ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}
