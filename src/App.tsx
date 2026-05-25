/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { VenueExperience } from './components/sections/VenueExperience';
import { EventTypes } from './components/sections/EventTypes';
import { SocialProof } from './components/sections/SocialProof';
import { Gallery } from './components/sections/Gallery';
import { LocationMap } from './components/sections/LocationMap';
import { FAQ } from './components/sections/FAQ';
import { CTA } from './components/sections/CTA';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-warm-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <SocialProof />
        <VenueExperience />
        <EventTypes />
        <Gallery />
        <LocationMap />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
