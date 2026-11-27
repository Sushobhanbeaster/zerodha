import React from 'react';

export default function Universe() {
    return (
        <div className='container mt-5 text-center'>
            <div className='row'>
                <h1 className='mt-5'>The Zerodha Universe</h1>
                <p className='mt-3 mb-5'>Extend your trading and investment experience even further with our partner platforms</p>
                
                <div className='col-4 p-3 mt-5'>
                    <img src='/media/images/zerodhaFundhouse.png' style={{ width: '50%' }} alt='Zerodha Fundhouse' />
                    <p className='text-small text-muted mt-3' style={{ fontSize: '0.85rem' }}>Our asset management venture<br/>that is creating simple and transparent index<br/>funds to help you save for your goals.</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='/media/images/sensibullLogo.svg' style={{ width: '60%' }} alt='Sensibull' />
                    <p className='text-small text-muted mt-3' style={{ fontSize: '0.85rem' }}>Options trading platform that lets you<br/>create strategies, analyze positions, and examine<br/>data points like open interest, FII/DII, and more.</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='/media/images/tijoriLogo.png' style={{ width: '45%' }} alt='Tijori' onError={(e) => { e.target.src = '/media/images/goldenpiLogo.png'; e.target.alt='GoldenPi'; }} />
                    <p className='text-small text-muted mt-3' style={{ fontSize: '0.85rem' }}>Investment research platform<br/>that offers detailed insights on stocks,<br/>sectors, supply chains, and more.</p>
                </div>
                
                <div className='col-4 p-3 mt-5'>
                    <img src='/media/images/streakLogo.png' style={{ width: '45%' }} alt='Streak' />
                    <p className='text-small text-muted mt-3' style={{ fontSize: '0.85rem' }}>Systematic trading platform<br/>that allows you to create and backtest<br/>strategies without coding.</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='/media/images/smallcaseLogo.png' style={{ width: '50%' }} alt='smallcase' />
                    <p className='text-small text-muted mt-3' style={{ fontSize: '0.85rem' }}>Thematic investing platform<br/>that helps you invest in diversified<br/>baskets of stocks on ETFs.</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='/media/images/dittoLogo.png' style={{ width: '35%' }} alt='Ditto' />
                    <p className='text-small text-muted mt-3' style={{ fontSize: '0.85rem' }}>Personalized advice on life<br/>and health insurance. No spam<br/>and no mis-selling.</p>
                </div>

                <div className='mt-5 mb-5'>
                    <button className='p-2 btn btn-primary fs-5 mb-5' style={{ width: '20%', margin: '0 auto' }}>Sign up for free</button>
                </div>
            </div>
        </div>
    );
}
