import react from 'react';

export default function Team() {
    return (
        <div className='container'>
            <h2 className='fs-4 mt-4 mb-4'>People</h2>
            <br></br>
            <div className='row'>
                <div className='col-6'>
                    <img src='../../media/images/nithinKamath.jpg' alt="" className="img-fluid" style={{ borderRadius: '100px', width: '250px' }} />
                    <br></br><br></br>
                    <h5 style={{ fontWeight: '400' }}>Nithin Kamath</h5>
                    <p>CEO of Zerodha</p>
                </div>
                <div className='col-6'>
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

                    <p>Playing basketball is his zen.</p>

                    <p>
                        Connect on <a href="" style={{ textDecoration: 'none' }}>Homepage</a> / <a href="" style={{ textDecoration: 'none' }}>TradingQnA</a> / <a href="" style={{ textDecoration: 'none' }}>Twitter</a>
                    </p>
                </div>
            </div>
            <div class='row'>
                <div class='col-4'>
                    <img src='../../media/images/nithinKamath.jpg' alt="" className="img-fluid" style={{ borderRadius: '100px', width: '250px' }} />
                </div>
                <div class='col-4'>
                    <img src='../../media/images/nithinKamath.jpg' alt="" className="img-fluid" style={{ borderRadius: '100px', width: '250px' }} />
                </div>
                <div class='col-4'>
                    <img src='../../media/images/nithinKamath.jpg' alt="" className="img-fluid" style={{ borderRadius: '100px', width: '250px' }} />
                </div>
            </div>
        </div>
    );
}