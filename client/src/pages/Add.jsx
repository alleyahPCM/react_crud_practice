import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import axios from 'axios'
import * as Yup from 'yup'

const Add = () => {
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
  const handleChange = (e) =>{
    setBook(prev=>({...prev, [e.target.name]: e.target.value}))
  }

  const handleClick = async e =>{
    e.preventDefault()
    try {
        await validationSchema.validate(book, {abortEarly: false}) 
        await axios.post("http://localhost:8080/books", book)
        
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
        <h1>Add New Book</h1>
        <div>
          <input type="text" placeholder="title" onChange={handleChange} name="title" />
          {errors.title && <div className="error">{errors.title}</div>}
        </div>
        <div>
          <input type="text" placeholder="description" onChange={handleChange} name="description"/>
          {errors.description && <div className="error">{errors.description}</div>}
        </div>
        <div>
          <input type="number" placeholder="price" onChange={handleChange} name="price"/>
          {errors.price && <div className="error">{errors.price}</div>}
        </div>
        <input type="text" placeholder="cover" onChange={handleChange} name="cover"/>
        <button type="submit" className="formButton">Add</button>
    </form>
  )
}

export default Add