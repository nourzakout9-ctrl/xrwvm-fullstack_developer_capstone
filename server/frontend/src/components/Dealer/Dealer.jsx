import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../Header/Header';

const Dealer = () => {
  const [dealer, setDealer] = useState({});
  const [reviews, setReviews] = useState([]);
  const [unreviewed, setUnreviewed] = useState(false);

  const params = useParams();
  const id = params.id;
  const root = window.location.origin;
  const dealer_url = root + "/djangoapp/dealer/" + id;
  const reviews_url = root + "/djangoapp/reviews/dealer/" + id;

  const get_dealer = async () => {
    const res = await fetch(dealer_url, { method: "GET" });
    const retobj = await res.json();
    if (retobj.status === 200) {
      const dealerobjs = Array.from(retobj.dealer);
      if (dealerobjs.length > 0) setDealer(dealerobjs[0]);
    }
  };

  const get_reviews = async () => {
    const res = await fetch(reviews_url, { method: "GET" });
    const retobj = await res.json();
    if (retobj.status === 200) {
      if (retobj.reviews.length > 0) {
        setReviews(retobj.reviews);
      } else {
        setUnreviewed(true);
      }
    }
  };

  const senti_color = (s) => (s === "positive" ? "green" : s === "negative" ? "red" : "grey");

  useEffect(() => {
    get_dealer();
    get_reviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ margin: "20px" }}>
      <Header />
      <div style={{ marginTop: "10px" }}>
        <h1 style={{ color: "grey" }}>{dealer.full_name}</h1>
        <h4 style={{ color: "grey" }}>
          {dealer.city}, {dealer.address}, Zip - {dealer.zip}, {dealer.state}
        </h4>
      </div>
      <h3>Reviews</h3>
      <div>
        {reviews.length === 0 && unreviewed === false ? (
          <p>Loading Reviews....</p>
        ) : unreviewed === true ? (
          <div>No reviews yet!</div>
        ) : (
          reviews.map((review, index) => (
            <div key={index} style={{ borderBottom: "1px solid #ccc", padding: "10px" }}>
              <span style={{ color: senti_color(review.sentiment), fontWeight: "bold" }}>
                [{review.sentiment}]
              </span>
              <div style={{ fontSize: "18px" }}>{review.review}</div>
              <div style={{ color: "grey" }}>
                {review.name} {review.car_make} {review.car_model} {review.purchase_date}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dealer;
