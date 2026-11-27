import React from 'react';
import Hero from './Hero';
import Team from './Team';
export default function AboutPage() {
    return (
        <div className="container p-5 text-center">
            <Hero />
            <Team />
        </div>
    );
}