import React from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
import { useState } from 'react';
import { useEffect } from 'react';
import axios from "axios";
import { toast } from 'react-toastify';

const Add = ({url}) => {
    // const url="http://localhost:4000";
    const [image,setImage]=useState(false);
    const [data,setData]=useState({
        name:"",
        description:"",
        price:"",
        category:"salad",
    })

    const onChangeHandeler = (event) => {
        const name = event.target.name;
        const value= event.target.value;
        setData(data =>({...data,[name]:value})) // ...data = "purana data copy karo",
    }

    // useEffect(()=>{          to check data is entered. or not.
    //   console.log(data);  
    // },[data])

    const onSubmitHandeler = async(event) => { //async tell that this function will take time and with this await(means wait for the result) is used.
        event.preventDefault();
        const formData=new FormData();   //FormData()  is buid in method.  “Packet ban raha hai backend ko bhejne ke liye”
        formData.append("name",data.name);
        formData.append("description",data.description);
        formData.append("price",Number(data.price));
        formData.append("category",data.category);
        formData.append("image",image);

    const response= await axios.post(`${url}/api/food/add`,formData);
    console.log(response.data);

    if(response.data.success){
        setData({
        name:"",
        description:"",
        price:"",
        category:"Salad",
        })
        setImage(false)
        console.log(data);
        toast.success(response.data.message);
    }
    else{
        toast.error(response.data.message)
    }

        }
    return (
        <div className='add'>

            <form className="flex-col" onSubmit={onSubmitHandeler}>

                <div className="add-imgae-upload flex-col">
                    <p>Upload Image</p>
                    <label htmlFor="image">
                        <img src={image?URL.createObjectURL(image):assets.upload_area} alt="" />
                    </label>
                    <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden required />
                </div>

                <div className="add-product-name flex-col">
                    <p>Product name</p>
                    <input onChange={onChangeHandeler} value={data.name} type="text" name="name" placeholder='Type here' />
                </div>

                <div className="add-product-description flex-col">
                    <p>Product description</p>
                    <textarea onChange={onChangeHandeler} value={data.description} name="description" rows="6" placeholder="Write content here"></textarea>
                </div>


                <div className='add-category-price'>
                    <div className="add-category flex-col">
                        <p>Select category</p>
                        <select onChange={onChangeHandeler} name='category'>
                            <option value="Salad">Salad</option>
                            <option value="Rools">Rools</option>
                            <option value="Desert">Desert</option>
                            <option value="Sandwich">Sandwich</option>
                            <option value="Cake">Cake</option>
                            <option value="Pure Veg">Pure Veg</option>
                            <option value="Pasta">Pasta</option>
                            <option value="Noodles">Noodles</option>
                        </select>
                    </div>

                    <div className="add-price flex-col">
                        <p>Product price</p>
                        <input onChange={onChangeHandeler} value={data.price} type='number' name="price" placeholder='$20' />
                    </div>
                </div>

                <button type="submit" className='add-btn'>ADD</button>
            </form>
        </div>
    )
}

export default Add