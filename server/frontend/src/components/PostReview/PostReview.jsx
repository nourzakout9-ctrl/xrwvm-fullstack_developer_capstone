import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../Header/Header';

const PostReview = () => {
  const [dealer, setDealer] = useState({});
  const [review, setReview] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [date, setDate] = useState("");
  const [carmodels, setCarmodels] = useState([]);

  const params = useParams();
  const id = params.id;
  const root = window.location.origin;
  const dealer_url = root + "/djangoapp/dealer/" + id;
  const review_url = root + "/djangoapp/add_review";
  const carmodels_url = root + "/djangoapp/get_cars";

  const get_dealer = async () => {
    const res = await fetch(dealer_url, { method: "GET" });
    const retobj = await res.json();
    if (retobj.status === 200) {
      const dealerobjs = Array.from(retobj.dealer);
      if (dealerobjs.length > 0) setDealer(dealerobjs[0]);
    }
  };

  const get_cars = async () => {
    const res = await fetch(carmodels_url, { method: "GET" });
    const retobj = await res.json();
    const carmodelsarr = Array.from(retobj.CarModels);
    setCarmodels(carmodelsarr);
  };

  const postreview = async () => {
    const name = sessionStorage.getItem("username");
    if (!model || review === "" || date === "" || year === "") {
      alert("All details are mandatory");
      return;
    }
    const model_split = model.split(" ");
    const jsoninput = JSON.stringify({
      name: name,
      dealership: id,
      review: review,
      purchase: true,
      purchase_date: date,
      car_make: model_split[0],
      car_model: model_split[1],
      car_year: year,
    });
    const res = await fetch(review_url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: jsoninput,
    });
    const json = await res.json();
    if (json.status === 200) {
      window.location.href = root + "/dealer/" + id;
    }
  };

  useEffect(() => {
    get_dealer();
    get_cars();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <Header />
      <div style={{ margin: "5%" }}>
        <h1 style={{ color: "darkblue" }}>{dealer.full_name}</h1>
        <textarea id="review" cols="50" rows="5" placeholder="Write your review here..." onChange={(e) => setReview(e.target.value)}></textarea>
        <div style={{ marginTop: "15px" }}>
          Purchase Date <input type="date" onChange={(e) => setDate(e.target.value)} />
        </div>
        <div style={{ marginTop: "15px" }}>
          Car Make and Model{" "}
          <select defaultValue="" onChange={(e) => setModel(e.target.value)}>
            <option value="" disabled hidden>Choose Car Make and Model</option>
            {carmodels.map((carmodel, index) => (
              <option key={index} value={carmodel.CarMake + " " + carmodel.CarModel}>
                {carmodel.CarMake} {carmodel.CarModel}
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginTop: "15px" }}>
          Car Year <input type="number" onChange={(e) => setYear(e.target.value)} max={2023} min={2015} />
        </div>
        <div style={{ marginTop: "15px" }}>
          <button style={{ padding: "10px 20px" }} onClick={postreview}>Post Review</button>
        </div>
      </div>
    </div>
  );
};

export default PostReview;
