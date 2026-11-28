import { useParams } from "react-router";
import { useEffect, useState } from "react";
import type { NailSet } from "../src/models/Nailset.ts";
import "./ProductPage.css";

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<NailSet | null>(null);
  useEffect(() => {
    fetch("http://localhost:5051/api/productId/" + id)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to receive product");
        return response.json();
      })
      .then((data) => setProduct(data));
  }, [id]);

  if (product === null) {
    return (
      <>
        {" "}
        <p>Loading...</p>{" "}
      </>
    );
  }
  return (
    <>
      <h1> Welcome to the page of {id} </h1>
      <img className="productImage" src={`/react/${product.imageUrl}`}></img>
      <p> {product.imageUrl}</p>
    </>
  );
}

export default ProductPage;
