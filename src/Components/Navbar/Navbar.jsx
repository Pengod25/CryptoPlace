import React, { useContext } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import arrow_icon from '../../assets/arrow_icon.png'
import { CoinContext } from '../../Context/CoinContext'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

  const {setCurrency} = useContext(CoinContext)

  const navigate = useNavigate()

  const currencyHandler = (event) => {
      if(event.target.value === 'usd') {
        setCurrency({
          name: 'usd',
          symbol: '$'
        })
      }
      else if(event.target.value === 'eur') {
        setCurrency({
          name: 'eur',
          symbol: '€'
        })
      }
      else if(event.target.value === 'inr') {
        setCurrency({
          name: 'inr',
          symbol: '₹'
        })
      }
      else {
        setCurrency({
          name: 'usd',
          symbol: '$'
        })
      }
  }

  return (
    <div className='navbar'>
        <img src={logo} alt=""  className='logo' onClick={() => navigate('/')}/>
        <ul>
            <li onClick={() => navigate('/')}>Home</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Blog</li>
        </ul>
        <div className="nav-right">
          <select onChange={currencyHandler}>
            <option value="usd">USD</option>
            <option value="eur">EUR</option>
            <option value="inr">INR</option>
          </select>

          <button>Sign Up <img src={arrow_icon} alt="" /></button>
        </div>
    </div>
  )
}

export default Navbar