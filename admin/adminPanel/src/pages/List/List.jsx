import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './List.css'
import { toast } from "react-toastify"

const List = ({url}) => {

  // const url = "http://localhost:4000"
  const [list, setList] = useState([])

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/food/list`)
    console.log(response.data);

    if (response.data.success) {
      setList(response.data.data);
    }
    else {
      toast.error("Error")
    }
  }

  useEffect(() => {
    fetchList();
  }, [])

  const removeFood = async (id) => {
    const response = await axios.post(`${url}/api/food/delete`, { id })

    if (response.data.success) {
      fetchList();  //refresh the list after deleteing.
    }
  }

  return (
    <div className='list-add flex-col'>
      <h2>All food items.</h2>
      <div className="list-table">
        <div className="list-table-format title">
          <p>Image</p>
          <p>Name</p>
          <p>Category</p>
          <p>Price</p>
          <p>Action</p>
        </div>
        {
          list.map((item, index) => (
            <div className="list-table-format" key={item._id}>
              <img src={`${url}/images/${item.image}`} alt="food" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{item.price}</p>
              <p onClick={() => removeFood(item._id)}>X</p>
            </div>
          ))}

      </div>
    </div>
  )
}

export default List
