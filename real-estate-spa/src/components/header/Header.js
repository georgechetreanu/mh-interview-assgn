import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectControls, setQuery } from '../../features/listings/listingsSlice';

export default function Header() {
    const dispatch = useDispatch();
    const { query } = useSelector(selectControls);
    const [inputValue, setInputValue] = useState(query);

    const handleChange = (e) => {
        setInputValue(e.target.value)
    }

    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            dispatch(setQuery(inputValue))
        }
    }

    return (
        <header>
            <h1>Opendoor</h1>
            <div class="relative">
                <input type="text"
                    className="text-black bg-gray-100 h-10 px-5 pr-10 rounded-full text-md focus:outline-none transition-all duration-100 ease-in-out w-12 focus:w-64"
                    placeholder="Search by address"
                    value={inputValue}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    onMouseEnter={(e) => { e.target.classList.remove('w-12'); e.target.classList.add('w-64'); }}
                    onMouseLeave={(e) => { e.target.classList.remove('w-64'); e.target.classList.add('w-12'); }}
                />
                <button type="submit" className="absolute right-0 top-0 mt-3 mr-4" onClick={e => dispatch(setQuery(inputValue))} >
                    <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M12.9 14.32a8 8 0 1 1 1.41-1.41l5.35 5.33-1.42 1.42-5.33-5.34zM8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12z">
                        </path>
                    </svg>
                </button>
            </div>
        </header>
    )
} 