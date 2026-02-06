
import { GETALLCONTACT, GETONECONTACT } from "./TypeAction"
import axios from 'axios'
export const getallcontact=()=>async(dispatch)=>{
    try {
        const res= await axios.get('/contact/getcontact')
        dispatch({
            type:GETALLCONTACT,
            payload: res.data.contacts
        })
    } catch (error) {
        console.log(error)
    }
}
export const addContact=(newContact,navigate)=>async(dispatch)=>{
    try {
        await axios.post('/Contact/addContact',newContact)

        dispatch(getallcontact())

        navigate('/ListContact')
    } catch (error) {
        console.log(error)
    }
}
export const getonecontact=(id)=>async(dispatch)=>{
    try {
        const res = await axios.get(`/Contact/getonecontact/${id}`)

        dispatch(
            {
                type : GETONECONTACT,
                payload : res.data.oneContact
            }
        )
    } catch (error) {
        console.log(error)
    }
}
export const editcontact=(id, upContact, navigate)=>async(dispatch)=>{
    try {

        console.log(id)
        await axios.put(`/Contact/updatecontact/${id}`,upContact)
        dispatch(getallcontact())
        navigate('/ListContact')
    } catch (error) {
        console.log(error)
    }
}

export const deleteContact=(id)=>async(dispatch)=>{
    try {
        await axios.delete(`/Contact/deleteContact/${id}`)

        dispatch(getallcontact())
    } catch (error) {
        console.log(error)
    }
}