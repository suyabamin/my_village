import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound = () => (
  <main style={{ padding: '4rem 1.25rem', textAlign: 'center' }} className="container">
    <h1 style={{ fontSize: 'clamp(1.6rem, 4.5vw, 2.2rem)', fontWeight: '800', marginBottom: '0.75rem' }}>
      পৃষ্ঠাটি পাওয়া যায়নি
    </h1>
    <p style={{ marginBottom: '1.5rem' }}>
      আপনি যে পৃষ্ঠাটি খুঁজছেন তা আলমদীপাড়া ডিজিটাল গ্রামে নেই, অথবা ঠিকানাটি ভুল হয়েছে।
    </p>
    <Link to="/">হোম পৃষ্ঠায় ফিরে যান</Link>
  </main>
);
