import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
import { CoinContext } from '../../Context/CoinContext'
import { Link } from 'react-router-dom';

const Home = () => {

    const {allCoin, currency} = useContext(CoinContext);
    const [displayCoin, setDispalyCoin] = useState([]);
    const [input, setInput] = useState('');

    useEffect(() => {
        setDispalyCoin(allCoin)
    },[allCoin])

    const inputHandler = (event) => {
        setInput(event.target.value);
        if(event.target.value === '') {
            setDispalyCoin(allCoin);

        }
    }

    const searchHandler = async (event) => {
        event.preventDefault();
        const coins = await allCoin.filter((item) => {
            return item.name.toLowerCase().includes(input.toLowerCase())
        })
        setDispalyCoin(coins);

    }

  return (
    <div className='home'>
        <div className="hero">
            <h1>Largest <br /> Crypto Marketplace</h1>
            <p>Welcome to the world's largest cryptocurrency marketplace. Sign up to explore more about cryptos.</p>
            <form onSubmit={searchHandler}>
                <input type="text" list='coinlist' onChange={inputHandler} value={input} placeholder='Search crypto...' required/>
                

                <datalist id='coinlist'>
                    {allCoin.map((item, index) => <option key={index} value={item.name}/>
                    )}
                </datalist>
                
                
                <button type="submit">Search</button>
            </form>
        </div>
        <div className="crypto-table">
            <div className="table-layout">
                <p>#</p>
                <p>Coins</p>
                <p>Price</p>
                <p style={{textAlign: 'center'}}>24H Change</p>
                <p className='market-cap'>Market Cap</p>
            </div>
            {displayCoin.map((item, index) => {
                return <Link to={`/coin/${item.id}`} className='table-layout' key={index}>
                    <p>{item.market_cap_rank + '.'}</p>
                    <div>
                        <img src={item.image} alt="" />
                        <p>{item.name + ' - ' + item.symbol}</p>
                    </div>
                    <p>{currency.symbol} {(item.current_price).toFixed(2).toLocaleString()}</p>
                    <p className={`${(item.price_change_percentage_24h < 0) ? 'red' : 'green'}`} style={{textAlign: 'center'}}
                   
                   >{(item.price_change_percentage_24h).toFixed(3)}</p>
                    <p className='market-cap'>{currency.symbol} {(item.market_cap).toFixed(2).toLocaleString()}</p>
                </Link>
            })}
        </div>
    </div>
  )
}

export default Home