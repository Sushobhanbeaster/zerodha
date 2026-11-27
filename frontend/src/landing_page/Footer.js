import React from 'react';

export default function Footer() {
    return (
        <footer style={{ backgroundColor: '#fbfbfb', borderTop: '1px solid #eee', padding: '60px 0 30px' }}>
            <div className='container'>
                {/* Upper Footer Links */}
                <div className='row mb-5' style={{ fontSize: '0.9rem', color: '#4a4a4a' }}>

                    {/* Logo & Social Column */}
                    <div className='col-12 col-lg-3 mb-4 mb-lg-0'>
                        <a href="#" className="d-block mb-3">
                            <img
                                src='/media/images/logo.svg'
                                alt='Zerodha Logo'
                                style={{ width: '130px', height: 'auto' }}
                            />
                        </a>
                        <p className='text-muted mb-2' style={{ fontSize: '0.8rem' }}>
                            © 2010 - 2026, Zerodha Broking Ltd.<br />All rights reserved.
                        </p>

                        {/* Social Icons */}
                        <div className='d-flex gap-3 mt-3' style={{ fontSize: '1.2rem', color: '#666' }}>
                            <a href='https://x.com/zerodha' target='_blank' rel='noreferrer' style={{ color: 'inherit', textDecoration: 'none' }}>
                                <i className="fa-brands fa-x-twitter"></i>
                            </a>
                            <a href='https://facebook.com/zerodha.social' target='_blank' rel='noreferrer' style={{ color: 'inherit', textDecoration: 'none' }}>
                                <i className="fa-brands fa-facebook"></i>
                            </a>
                            <a href='https://instagram.com/zerodhaonline/' target='_blank' rel='noreferrer' style={{ color: 'inherit', textDecoration: 'none' }}>
                                <i className="fa-brands fa-instagram"></i>
                            </a>
                            <a href='https://linkedin.com/company/zerodha' target='_blank' rel='noreferrer' style={{ color: 'inherit', textDecoration: 'none' }}>
                                <i className="fa-brands fa-linkedin-in"></i>
                            </a>
                        </div>
                        <div className='d-flex gap-3 mt-2' style={{ fontSize: '1.2rem', color: '#666' }}>
                            <a href='https://youtube.com/@zerodhaonline' target='_blank' rel='noreferrer' style={{ color: 'inherit', textDecoration: 'none' }}>
                                <i className="fa-brands fa-youtube"></i>
                            </a>
                            <a href='https://whatsapp.com' target='_blank' rel='noreferrer' style={{ color: 'inherit', textDecoration: 'none' }}>
                                <i className="fa-brands fa-whatsapp"></i>
                            </a>
                            <a href='https://t.me/zerodhain' target='_blank' rel='noreferrer' style={{ color: 'inherit', textDecoration: 'none' }}>
                                <i className="fa-brands fa-telegram"></i>
                            </a>
                        </div>
                    </div>

                    {/* Company Column */}
                    <div className='col-6 col-sm-3 col-lg-3 mb-4'>
                        <p className='fw-semibold text-dark mb-3' style={{ fontSize: '1rem' }}>Company</p>
                        <ul className='list-unstyled d-flex flex-column gap-2'>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>About</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Products</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Pricing</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Referral programme</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Careers</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Zerodha.tech</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Press & media</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Zerodha Cares (CSR)</a></li>
                        </ul>
                    </div>

                    {/* Support Column */}
                    <div className='col-6 col-sm-3 col-lg-3 mb-4'>
                        <p className='fw-semibold text-dark mb-3' style={{ fontSize: '1rem' }}>Support</p>
                        <ul className='list-unstyled d-flex flex-column gap-2'>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Contact us</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Support portal</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Z-Connect blog</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>List of charges</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Downloads & resources</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Videos</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Market overview</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>How to file a complaint?</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Status of your complaints</a></li>
                        </ul>
                    </div>

                    {/* Account Column */}
                    <div className='col-6 col-sm-3 col-lg-3 mb-4'>
                        <p className='fw-semibold text-dark mb-3' style={{ fontSize: '1rem' }}>Account</p>
                        <ul className='list-unstyled d-flex flex-column gap-2'>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Open an account</a></li>
                            <li><a href='#' style={{ textDecoration: 'none', color: '#666' }}>Fund transfer</a></li>
                        </ul>
                    </div>
                </div>

                {/* Legal Small Print (Disclaimers) */}
                <div className='border-top pt-4 text-muted' style={{ fontSize: '0.72rem', lineHeight: '1.6' }}>
                    <p>
                        Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dpcomplaints@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF.
                    </p>
                    <p>
                        Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances.
                    </p>
                    <p>
                        <a href="#" style={{ color: '#387ed1', textDecoration: 'none' }}>Smart Online Dispute Resolution</a> | <a href="#" style={{ color: '#387ed1', textDecoration: 'none' }}>Grievances Redressal Mechanism</a>
                    </p>
                    <p>
                        Investments in securities market are subject to market risks; read all the related documents carefully before investing.
                    </p>
                    <p>
                        Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.
                    </p>
                    <p>
                        "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary."
                    </p>
                    <p>
                        Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please report here.
                    </p>
                </div>

                {/* Footer Bottom Links */}
                <div className='d-flex justify-content-center flex-wrap gap-3 mt-4 border-top pt-3' style={{ fontSize: '0.75rem', fontWeight: '500' }}>
                    <a href='#' style={{ textDecoration: 'none', color: '#9b9b9b' }}>NSE</a>
                    <a href='#' style={{ textDecoration: 'none', color: '#9b9b9b' }}>BSE</a>
                    <a href='#' style={{ textDecoration: 'none', color: '#9b9b9b' }}>MCX</a>
                    <a href='#' style={{ textDecoration: 'none', color: '#9b9b9b' }}>Terms & conditions</a>
                    <a href='#' style={{ textDecoration: 'none', color: '#9b9b9b' }}>Policies & procedures</a>
                    <a href='#' style={{ textDecoration: 'none', color: '#9b9b9b' }}>Privacy policy</a>
                    <a href='#' style={{ textDecoration: 'none', color: '#9b9b9b' }}>Disclosure</a>
                    <a href='#' style={{ textDecoration: 'none', color: '#9b9b9b' }}>For investor's attention</a>
                    <a href='#' style={{ textDecoration: 'none', color: '#9b9b9b' }}>Investor charter</a>
                </div>
            </div>
        </footer>
    );
}