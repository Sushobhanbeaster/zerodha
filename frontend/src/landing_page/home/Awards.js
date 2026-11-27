import React from 'react';

export default function Awards() {
    return (
        <div className="container mt-5">
            <div className="row align-items-center">

                {/* Left Side */}
                <div className="col-md-6">
                    <img
                        src="/media/images/largestBroker.svg"
                        alt="Largest Broker"
                        className="img-fluid"
                    />
                </div>

                {/* Right Side */}
                <div className="col-md-6">
                    <h1 className="mb-4">Largest stock broker in India</h1>

                    <p>
                        2.5+ million active clients across 2,000+ cities.
                    </p>

                    <p>NSE member since 2008.</p>

                    <div className="row mt-4">

                        <div className="col-6">
                            <ul>
                                <li>Futures and Options</li>
                                <li>Commodity derivatives</li>
                                <li>Currency derivatives</li>
                            </ul>
                        </div>

                        <div className="col-6">
                            <ul>
                                <li>Stocks & IPOs</li>
                                <li>Direct mutual funds</li>
                                <li>Bonds & Govt. securities</li>
                            </ul>
                        </div>

                    </div>
                    <br></br>
                    <img src='/media/images/pressLogos.png'></img>
                </div>

            </div>
        </div>
    );
}




