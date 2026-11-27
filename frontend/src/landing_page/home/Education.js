import React from 'react';

export default function Education() {
    return (
        <div className='conatiner mt-6'>
            <div className='row'>
                <div className='col-6 ml-5 mt-4 p-5'>
                    <img src='/media/images/education.svg' alt='' height={350} width={450} />
                </div>
                <div className='col-6 p-5' >
                    <h3 className='fs-4 p-4 '>Free and open Market Education</h3>
                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href='' style={{ textDecoration: 'none', color: '#387ed1', fontWeight: '500' }}>
                        Varsity<i className="fa-solid fa-arrow-right-long ms-1" style={{ fontSize: '0.9rem' }}></i>
                    </a>
                    <br></br>
                    <br></br>
                    <p>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href='' style={{ textDecoration: 'none', color: '#387ed1', fontWeight: '500' }}>
                        TradingQ&A<i className="fa-solid fa-arrow-right-long ms-1" style={{ fontSize: '0.9rem' }}></i>
                    </a>
                </div>
            </div>
        </div>
    );
}
