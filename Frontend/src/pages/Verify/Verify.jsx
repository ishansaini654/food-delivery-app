import React from 'react'
import "./Verify.css"
import { useSearchParams } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
// 👉 useSearchParams ka use hota hai URL ke query parameters (link ke data) nikalne ke liye.
const Verify = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const success = searchParams.get("success");
    const orderId = searchParams.get("orderId");
    const navigate = useNavigate();

    console.log("payment:",success);
    console.log("OrderId",orderId);
    

    const {url} = useContext(StoreContext)

    const verifyPayment = async() =>{
    const response = await axios.post(url+"api/order/verify",{success,orderId});
    if(response.data.success){
        navigate("/myorder");
    }
    else{
        navigate("/")
    }
    }
    useEffect(()=>{
        verifyPayment();
    },[])

        return (
        <div className="verify">
            <div className="spinner">

            </div>
        </div>
    )
}

export default Verify
