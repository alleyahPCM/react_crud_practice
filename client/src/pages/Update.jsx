import React from 'react'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import axios from 'axios'
import * as Yup from 'yup'



const Update = () => {
  const [book,setBook] = useState({
    title: "",
    description: "",
    price: null,
    cover: "",
  })

  const [errors,setErrors] = useState({})

  const validationSchema = Yup.object({
    title: Yup.string().required("Title is Required."),
    description: Yup.string().required("Description is Required."),
    price: Yup.number().required("Price is Required."),
    cover: Yup.string().nullable().transform((value, original) => (original === "" ? null : value))
  })


  const navigate = useNavigate()
  const location = useLocation()
  const bookId = location.pathname.split("/")[2]

  useEffect(()=>{
    const fetchBook = async ()=>{
        try{
            const res = await axios.get("http://localhost:8080/books/"+ bookId)

            setBook({ ...book, 
                title: res.data[0].title,
                description: res.data[0].description,
                price: res.data[0].price,
                cover: res.data[0].cover,
            });
        }catch(err){
            console.log(err);
        }
    }
    fetchBook();
  },[])
  
  const handleChange = (e) =>{
    setBook(prev=>({...prev, [e.target.name]: e.target.value}))
  }

  const handleClick = async e =>{
    e.preventDefault()
    try {
        await validationSchema.validate(book, {abortEarly: false})
        await axios.put("http://localhost:8080/books/"+ bookId, book)
        // console.log(book)
        navigate("/")
    } catch (error) {
        const newErrors = {}

        error.inner.forEach((err) => {
          newErrors[err.path] = err.message
        })

        setErrors(newErrors)
    }
  }

  return (
      <form className="form" onSubmit={handleClick}>
          <h1>Update the Book</h1>
          <div>
            <input type="text" placeholder="title" defaultValue={book.title} onChange={handleChange} name="title"/>
            {errors.title && <div className="error">{errors.title}</div>}
          </div>
          <div>
            <input type="text" placeholder="description" defaultValue={book.description} onChange={handleChange} name="description"/>
            {errors.description && <div className="error">{errors.description}</div>}
          </div>
          <div>
            <input type="number" placeholder="price" defaultValue={book.price} onChange={handleChange} name="price"/>
            {errors.price && <div className="error">{errors.price}</div>}
          </div>
          <input type="text" placeholder="cover" defaultValue={book.cover} onChange={handleChange} name="cover"/>
          <button type="submit" className="formButton">Update</button>
      </form>

  )
}

export default Update