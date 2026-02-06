import {  GETALLCONTACT, GETONECONTACT } from "./TypeAction"

const initialState = {
    contacts : [],
    oneContact : {}
}

const Reducer=(state = initialState, action)=>{
    switch (action.type) {
        case GETALLCONTACT : return {...state, contacts : action.payload}
        case GETONECONTACT : return {...state, oneContact: action.payload}
    default:return state

       
}
}
export default Reducer