import React from 'react';
import ProductHero from './Hero';
import Leftimage from './Leftimage';
import Rightimage from './Rightimage';
import Universe from './Universe';

export default function ProductPage() {
    return (
        <div>
            <ProductHero />

            <Leftimage
                image_url='/media/images/kite.png'
                product_name='Kite'
                product_description='Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.'
                try_demo='Try demo'
                learnmore='Learn more'
                googleplay='/media/images/googlePlayBadge.svg'
                appstore='/media/images/appstoreBadge.svg'

            />

            <Rightimage
                image_url='/media/images/console.png'
                product_name='Console'
                product_description='The central dashboard for your Zerodha account. Gain insights on your trades and investments with in-depth reports and visualisations.'
                learnmore='Learn more'
            />

            <Leftimage
                image_url='/media/images/coin.png'
                product_name='Coin'
                product_description='Buy direct mutual funds online, free of cost, in a completely paperless, secure, and convenient manner.'
                try_demo='Coin Web'
                googleplay='/media/images/googlePlayBadge.svg'
                appstore='/media/images/appstoreBadge.svg'
            />

            <Rightimage
                image_url='/media/images/landing.svg'
                product_name='Kite Connect API'
                product_description='Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase.'
                learnmore='Kite Connect'
            />

            <Leftimage
                image_url='/media/images/varsity-products.svg'
                product_name='Varsity mobile'
                product_description='An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.'
                googleplay='/media/images/googlePlayBadge.svg'
                appstore='/media/images/appstoreBadge.svg'
            />
            <p className='text-center text-muted mt-5 mb-5'>Want to know more about our technology stack? Check out the <a href='' style={{ textDecoration: 'none' }}>Zerodha.tech</a> blog.</p>

            <Universe />
        </div>
    );
}
