import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addContact } from '../Redux/Action';

const AddContact = () => {
  const[name,setName]=useState('')
  const[age,setAge]=useState(0)
  const[email,setEmail]=useState('')
  const dispatch= useDispatch()
  const navigate = useNavigate()
 const handleAdd=(e)=>{
  e.preventDefault()
        dispatch(addContact({name,age,email},navigate))
    }
  return (
    
     <Form>
      <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
        <Form.Label column sm={2}>
          name
        </Form.Label>
        <Col sm={10}>
          <Form.Control onChange={(e)=>setName(e.target.value)} type="text" placeholder="name" />
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
        <Form.Label column sm={2}>
          age
        </Form.Label>
        <Col sm={10}>
          <Form.Control onChange={(e)=>setAge(e.target.value)} type="number" placeholder="Age" />
        </Col>
      </Form.Group>
   <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
        <Form.Label column sm={2}>
          Email
        </Form.Label>
        <Col sm={10}>
          <Form.Control onChange={(e)=> setEmail(e.target.value)}type="email" placeholder="Email" />
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3">
        <Col sm={{ span: 10, offset: 2 }}>
          <Button type="submit" onClick={(e)=>handleAdd(e)}>Sign in</Button>
        </Col>
      </Form.Group>
    </Form>
  );
}


export default AddContact
