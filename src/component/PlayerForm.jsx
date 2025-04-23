import { useReducer } from 'react';

const reducer = (state, action) => {
  switch(action.type) {
    case 'UPDATE_FIRST_NAME': {
      return {
        ...state,
        firstName: action.data
      }
    }
    case 'UPDATE_LAST_NAME': {
      return {
        ...state,
        lastName: action.data
      }
    }
    case 'UPDATE_POSITION': {
      return {
        ...state,
        position: action.data
      }
    }
    case 'UPDATE_CLUB': {
      return {
        ...state,
        club: action.data
      }
    }
    case 'CLEAR_INPUTS': {
      return {
        firstName: "",
        lastName: "",
        position: "",
        club: ""
      }
    }
    default: return state
  }
};
const playerFormInit = {
  firstName: "",
  lastName: "",
  position: "",
  club: ""
}

const PlayerForm = ({ handleOnSubmitForm }) => {
  const [formState, dispatchForm] = useReducer(reducer, playerFormInit);
  const handleOnSubmit = async () => {
    await handleOnSubmitForm(formState);
    dispatchForm({ type: 'CLEAR_INPUTS' });
  }
  return (
    <div className='text-center flex flex-col items-center pt-5'>
      <input type='text' placeholder='First Name' value={formState.firstName} onChange={e => dispatchForm({ type: 'UPDATE_FIRST_NAME', data: e.target.value })}/>
      <input type='text' placeholder='Last Name' value={formState.lastName} onChange={e => dispatchForm({ type: 'UPDATE_LAST_NAME', data: e.target.value })}/>
      <input type='text' placeholder='Position' value={formState.position} onChange={e => dispatchForm({ type: 'UPDATE_POSITION', data: e.target.value })}/>
      <input type='text' placeholder='Club' value={formState.club} onChange={e => dispatchForm({ type: 'UPDATE_CLUB', data: e.target.value })}/>
      <button onClick={handleOnSubmit}>Submit</button>
    </div>
  )
};

export default PlayerForm;