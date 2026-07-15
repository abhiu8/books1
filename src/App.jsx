import { useState } from "react";
import Cardlist from "./Cardlist1";
import { useApi } from "./Hooks/useApi";

function App() {
  const [url, setUrl] = useState("http://localhost:3000/product");

  const [data, loading] = useApi(url);

  console.log(data);

  return (
    <>
      <button className="btn btn-success">
        CallAPI
      </button>

      <div id="div1">
        <button
          onClick={() => {
            setUrl("http://localhost:3000/product");
          }}
        >
          All
        </button>

        <button
          onClick={() => {
            setUrl("http://localhost:3000/product?category=Watch");
          }}
        >
          Watch
        </button>

        <button
          onClick={() => {
            setUrl("http://localhost:3000/product?category=Laptop");
          }}
        >
          Laptop
        </button>

        <button
          onClick={() => {
            setUrl("http://localhost:3000/product?category=SmartPhone");
          }}
        >
          SmartPhone
        </button>

        <button
          onClick={() => {
            setUrl("http://localhost:3000/product?category=TV");
          }}
        >
          TV
        </button>

        {loading && (
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        )}
      </div>

      <Cardlist products={data} />
    </>
  );
}

export default App;