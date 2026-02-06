import React from 'react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getallcontact } from '../Redux/Action'
import CardContact from './CardContact'

const ListContact = () => {

      const dispatch = useDispatch()

       useEffect(()=>{
        dispatch(getallcontact())
    },[])

      const contacts = useSelector(state=>state.contacts)
  return (
  
    <div>
          {
            contacts.map((el,i,t)=><CardContact el={el}/>)
          }
    </div>
  )
}

export default ListContact
