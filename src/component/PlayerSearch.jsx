import {useReducer, useState} from "react";

const PlayerSearch = ({ getPlayerByName }) => {
    const [player, setPlayer] = useState('');

    const handleOnSubmit = formInputs => {
        const { firstName } = formInputs;
        getPlayerByName({
            variables: { firstName },
            onCompleted: res => setPlayer(res.getPlayerByName)
        });
    };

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

    // this is used to update the form state as the user types in the input field, otherwise what's being typed doesn't appear
    const [formState, dispatchForm] = useReducer(reducer, playerFormInit);
    return (
        <div>
            <h2 className='text-center pt-5'>Search for a player by first name</h2>
            <div className='text-center flex flex-col items-center pt-5'>
                <input type='text' placeholder='First Name' value={formState.firstName}
                       onChange={e => dispatchForm({type: 'UPDATE_FIRST_NAME', data: e.target.value})}/>
                <button onClick={() => handleOnSubmit(formState)}>Submit</button>
                {player && (
                    <div key={`${player?.firstName}-${player?.lastName}`} className="py-[15px] px-0 ml-5 mb-5 bg-white w-64 mt-5">
                        <p><span>First Name:</span> {player?.firstName}</p>
                        <p><span>Last Name:</span> {player?.lastName}</p>
                        <p><span>Position:</span> {player?.position}</p>
                        <p><span>Club:</span> {player?.club}</p>
                        <p><span>Known as:</span> {player?.knownAs}</p>
                    </div>
                )}
            </div>
        </div>
    )
}
export default PlayerSearch;
