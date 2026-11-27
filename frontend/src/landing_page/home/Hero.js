import React from 'react';
import './Hero.css';

function Hero() {
    return (
        <div className='container p-5 mb-5 hero-container'>
            <div className='row text-center'>
                <img 
                    src='media/images/homeHero.png' 
                    alt='Hero Image' 
                    className='mb-5 hero-image' 
                />
                <h1 className='mt-5'>Invest in everything</h1>
                <p>Online platform to invest in stocks, derivatives, mutual funds, and more</p>
                <button className='p-2 btn btn-primary fs-5 mb-5 hero-btn' style={{ width: "20%", margin: "0 auto" }}>
                    Signup Now
                </button>
            </div>
        </div>
    );
}

export default Hero;
