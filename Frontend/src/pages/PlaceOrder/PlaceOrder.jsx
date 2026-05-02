import React, { useContext } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';


const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url } = useContext(StoreContext);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    state: "",
    city:"",
    zipcode: "",
    country: "",
    phone: ""
  })

  const onChangeHandeler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }))
  }

  // useEffect(() => {
  //   console.log(data);
  // }, [data])

const placeOrder = async (event) => {
  event.preventDefault();

  let orderItems = [];

  food_list.forEach((item) => {
    if (cartItems[item._id] > 0) {
      let itemInfo = { ...item }; //destructuring ki ha local obj banayi and usma data copy kia ha.
      itemInfo["quantity"] = cartItems[item._id]; //Add (or update) a property "quantity" inside object or write ,itemInfo.quantity = cartItems[item._id]
      orderItems.push(itemInfo);
    }
  });

  let orderData = {
    address: data,
    amount: getTotalCartAmount() + 2,
    items: orderItems
  };
  // console.log("Order data",{orderData});


  try {
    let response = await axios.post(
      url + "/api/order/place",
      orderData,
      { headers: { token } }
    );
      // console.log(token);

    if (response.data.success) {
      const session_url =response.data.session_url;
       console.log("SESSION URL:", session_url);
      window.location.replace(session_url);
    } else {
      console.log("response",response.data);
      alert("Error");
    }

  } catch (error) {
    console.log(error);
    alert("Something went wrong");
    res.json({ success: false, message: error.message });
  }

    const navigate = useNavigate();

   useEffect(()=>{
      if(!token){
        navigate('/cart')
      }
      else if(getTotalCartAmount===0){
        navigate('/cart')
      }
    })
};

  return (
    <form onSubmit={placeOrder} className="place-order">

      <div className="place-order-left">
        <p className="title">Delivery Information</p>

        <div className="multi-fields">
          <input required  name="firstName" onChange={onChangeHandeler} value={data.firstName} type="text" placeholder="First name" />
          <input required  name="lastName" onChange={onChangeHandeler} value={data.lastName} type="text" placeholder="Last name" />
        </div>

        <input required  name="email" onChange={onChangeHandeler} value={data.email} type="email" placeholder="Email address" />
        <input required  name="street" onChange={onChangeHandeler} value={data.street} type="text" placeholder="Street" />

        <div className="multi-fields">
          <input required name="city" onChange={onChangeHandeler} value={data.city} type="text" placeholder="City" />
          <input required name="state" onChange={onChangeHandeler} value={data.state} type="text" placeholder="State" />
        </div>

        <div className="multi-fields">
          <input required  name="zipcode" onChange={onChangeHandeler} value={data.zipcode} type="text" placeholder="Zip code" />
          <input required  name="country" onChange={onChangeHandeler} value={data.country} type="text" placeholder="Country" />
        </div>

        <input required  name="phone" onChange={onChangeHandeler} value={data.phone} type="text" placeholder="Phone" />
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Delivery fees</p>
            <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Total</p>
            <p>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</p>
          </div>
          <button type="submit" className="cart-total-button">Proceed to payment</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder

