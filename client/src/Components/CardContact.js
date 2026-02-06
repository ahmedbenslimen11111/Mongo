import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../Redux/Action';

const CardContact = ({el}) => {

  const dispatch = useDispatch()
  return (
       <Card border="info" style={{ width: '18rem' }}>
        <Card.Header>contacts</Card.Header>
        <Card.Body>
          <Card.Title>{el.name}</Card.Title>
          <Card.Text>
            {el.age}
          </Card.Text>
           <Card.Text>
            {el.email}
          </Card.Text>
          <Card.Link as={Link}to={`/editcontact/${el._id}`}>Edit</Card.Link>
          <Button onClick={()=>dispatch (deleteContact(el._id)) } variant="outline-info">Delete</Button>
        </Card.Body>
      </Card>
  )
}

export default CardContact
