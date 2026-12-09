import React from 'react';
import { MARQUEE_PHRASES } from '@/data/sections';

export default function MarqueeTicker() {
  return (
    <section className="wpbingo-section wpbingo-custom-section overflow-hidden marquee-section">
      <div className="container-full">
        <div className="wpbingo-block wpbingo-section--marquee">
          <div className="marquee_text_content">
            <ul>
              {[0, 1, 2, 3, 4].map((repeatIdx) => (
                <li key={repeatIdx}>
                  <div className="bwp-block-text">
                    <div>
                      {MARQUEE_PHRASES.map((phrase) => (
                        <React.Fragment key={`${repeatIdx}-${phrase}`}>
                          <span>{phrase}</span>
                          <i className="icon-star" aria-hidden="true" />
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
