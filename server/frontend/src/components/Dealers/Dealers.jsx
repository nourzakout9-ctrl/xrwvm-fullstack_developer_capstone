import React, { useState, useEffect } from 'react';
import Header from '../Header/Header';

const Dealers = () => {
  const [dealersList, setDealersList] = useState([]);
  const dealer_url = window.location.origin + "/djangoapp/get_dealers";
  const isLoggedIn = sessionStorage.getItem("username") !== null;

  const get_dealers = async () => {
    const res = await fetch(dealer_url, { method: "GET" });
    const retobj = await res.json();
    if (retobj.status === 200) {
      setDealersList(retobj.dealers);
    }
  };

  useEffect(() => {
    get_dealers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <Header />
      <h2 style={{ margin: "20px" }}>Dealerships</h2>
      {isLoggedIn ? (
        <p style={{ margin: "20px", fontSize: "18px" }}>
          Logged in as: <b>{sessionStorage.getItem("username")}</b>
        </p>
      ) : null}
      <table className="table" style={{ margin: "20px", width: "95%" }} border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Dealer Name</th>
            <th>City</th>
            <th>Address</th>
            <th>Zip</th>
            <th>State</th>
            {isLoggedIn ? <th>Review Dealer</th> : null}
          </tr>
        </thead>
        <tbody>
          {dealersList.map((dealer) => (
            <tr key={dealer.id}>
              <td>{dealer.id}</td>
              <td><a href={"/dealer/" + dealer.id}>{dealer.full_name}</a></td>
              <td>{dealer.city}</td>
              <td>{dealer.address}</td>
              <td>{dealer.zip}</td>
              <td>{dealer.state}</td>
              {isLoggedIn ? (
                <td><a href={"/postreview/" + dealer.id}>Review Dealer</a></td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dealers;
