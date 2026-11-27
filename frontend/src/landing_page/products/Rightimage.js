import React from 'react';

export default function Rightimage({
    image_url,
    product_name,
    product_description,
    try_demo,
    learnmore,
    googleplay,
    appstore
}) {
    return (
        <div className='container'>
            <div className='row'>
                <div className='col-6 p-5 mt-5'>
                    <h1>{product_name}</h1>
                    <p className='mt-3'>{product_description}</p>
                    <div className='mt-3'>
                        {try_demo && (
                            <a href='#' style={{ textDecoration: 'none', color: '#387ed1', fontWeight: '500', marginRight: '30px' }}>
                                {try_demo}&nbsp;<i className="fa-solid fa-arrow-right-long" style={{ fontSize: '0.85rem' }}></i>
                            </a>
                        )}
                        {learnmore && (
                            <a href='#' style={{ textDecoration: 'none', color: '#387ed1', fontWeight: '500' }}>
                                {learnmore}&nbsp;<i className="fa-solid fa-arrow-right-long" style={{ fontSize: '0.85rem' }}></i>
                            </a>
                        )}
                    </div>
                    <div className='mt-3'>
                        {googleplay && <img src={googleplay} alt='Google Play' style={{ height: '40px', marginRight: '20px' }} />}
                        {appstore && <img src={appstore} alt='App Store' style={{ height: '40px' }} />}
                    </div>
                </div>
                <div className='col-6'>
                    <img src={image_url} alt={product_name} height={350} width={450} />
                </div>
            </div>
        </div>
    );
}



