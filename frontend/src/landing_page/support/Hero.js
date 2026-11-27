import React from "react";

export default function Hero() {
    return (
        <section className="container-fluid" id="supportHero" style={{ backgroundColor: "#387ed1", color: "#fff" }}>
            <div className="p-5" id="supportWrapper" style={{ display: "flex", justifyContent: "space-between", margin: "0 150px" }}>
                <h4>Support Portal</h4>
                <a href="" style={{ color: "#fff" }}>Track tickets</a>
            </div>
            <div className="row p-5 m-5">
                <div className="col-6 p-3">
                    <h1 className="fs-3">
                        Search for an answer or browse help topics to create a ticket
                    </h1>
                    <input
                        placeholder="Eg: how do i activate F&O, why is my order rejected..."
                        style={{
                            width: "100%",
                            padding: "15px 20px",
                            borderRadius: "4px",
                            border: "none",
                            margin: "20px 0"
                        }}
                    />
                    <br />
                    <a href="" style={{ color: "#fff", marginRight: "15px" }}>Track account opening</a>
                    <a href="" style={{ color: "#fff", marginRight: "15px" }}>Track segment activation</a>
                    <a href="" style={{ color: "#fff", marginRight: "15px" }}>Intraday margins</a>
                    <a href="" style={{ color: "#fff" }}>Kite user manual</a>
                </div>
                <div className="col-6 p-3">
                    <h1 className="fs-3">Featured</h1>
                    <ol>
                        <li style={{ lineHeight: "2.5" }}>
                            <a href="" style={{ color: "#fff" }}>Current Takeovers and Delisting - January 2024</a>
                        </li>
                        <li style={{ lineHeight: "2.5" }}>
                            <a href="" style={{ color: "#fff" }}>Latest Intraday leverages - MIS & CO</a>
                        </li>
                    </ol>
                </div>
            </div>
        </section>
    );
}
