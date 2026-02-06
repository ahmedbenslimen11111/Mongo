import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { editcontact, getonecontact } from '../Redux/Action'
import { useDispatch, useSelector } from 'react-redux'
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
const EditContact = () => {
  const {id}=useParams()
  
  const dispatch= useDispatch()
  
  useEffect(()=>{
dispatch(getonecontact(id))

  },[])

     const oneContact = useSelector(state => state.oneContact)

   const[name,setName]=useState(oneContact.name)

  const[age,setAge]=useState(oneContact.age)

  const[email,setEmail]=useState(oneContact.email)

  useEffect(()=>{
setName(oneContact.name)
setAge(oneContact.age)
setEmail(oneContact.email)
  },[oneContact])

   const navigate = useNavigate()
const handleEdit=(e)=>{
e.preventDefault()
  dispatch(editcontact(id,{name,age,email},navigate))
}
 
  return (
    <Form>
      <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
        <Form.Label column sm={2}>
          name
        </Form.Label>
        <Col sm={10}>
          <Form.Control value={name} onChange={(e)=>setName(e.target.value)} type="text" placeholder="name" />
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
        <Form.Label column sm={2}>
          age
        </Form.Label>
        <Col sm={10}>
          <Form.Control value={age}  onChange={(e)=>setAge(e.target.value)} type="number" placeholder="Age" />
        </Col>
      </Form.Group>
   <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
        <Form.Label column sm={2}>
          Email
        </Form.Label>
        <Col sm={10}>
          <Form.Control value={email}  onChange={(e)=> setEmail(e.target.value)}type="email" placeholder="Email" />
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3">
        <Col sm={{ span: 10, offset: 2 }}>
          <Button type="submit" onClick={(e)=>handleEdit(e)}>Sign in</Button>
        </Col>
      </Form.Group>
    </Form>
  )
}

export default EditContact
