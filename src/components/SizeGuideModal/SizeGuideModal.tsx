// components/SizeGuideModal/SizeGuideModal.tsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './SizeGuideModal.module.css';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const sizeChart = [
    { size: 'XXS', uk: '4', us: '0', bust: '31"', waist: '24"', hips: '34"' },
    { size: 'XS', uk: '6', us: '2', bust: '32"', waist: '25"', hips: '35"' },
    { size: 'S', uk: '8-10', us: '4-6', bust: '34-35"', waist: '26-27"', hips: '36-37"' },
    { size: 'M', uk: '12', us: '8', bust: '36"', waist: '28"', hips: '38"' },
    { size: 'L', uk: '14-16', us: '10-12', bust: '38-39"', waist: '30-31"', hips: '40-41"' },
    { size: 'XL', uk: '18', us: '14', bust: '41"', waist: '33"', hips: '43"' },
    { size: 'XXL', uk: '20', us: '16', bust: '43"', waist: '35"', hips: '45"' },
  ];

  const internationalSizes = [
    { size: 'XXS', uk: '4', eu: '32', it: '36', fr: '32' },
    { size: 'XS', uk: '6', eu: '34', it: '38', fr: '34' },
    { size: 'S', uk: '8-10', eu: '36-38', it: '40-42', fr: '36-38' },
    { size: 'M', uk: '12', eu: '40', it: '44', fr: '40' },
    { size: 'L', uk: '14-16', eu: '42-44', it: '46-48', fr: '42-44' },
    { size: 'XL', uk: '18', eu: '46', it: '50', fr: '46' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div 
            className={styles.modal}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
          >
            <div className={styles.header}>
              <h2>
                <i className="bi bi-rulers"></i>
                Size Guide
              </h2>
              <button className={styles.closeBtn} onClick={onClose}>
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className={styles.content}>
              {/* Introduction */}
              <div className={styles.sizeIntro}>
                <h3>Find Your Perfect Fit</h3>
                <p>
                  Our pieces are designed to celebrate your unique silhouette. 
                  Use this guide to find your ideal size.
                </p>
              </div>

              {/* Measurement Tips */}
              <div className={styles.measurementTips}>
                <div className={styles.tipTitle}>
                  <i className="bi bi-lightbulb"></i>
                  <span>Quick Tips</span>
                </div>
                <div className={styles.tipsGrid}>
                  <div className={styles.tip}>
                    <i className="bi bi-tape"></i>
                    <span>Use a soft measuring tape</span>
                  </div>
                  <div className={styles.tip}>
                    <i className="bi bi-person-standing"></i>
                    <span>Stand straight, relax</span>
                  </div>
                  <div className={styles.tip}>
                    <i className="bi bi-arrow-left-right"></i>
                    <span>Measure over undergarments</span>
                  </div>
                </div>
              </div>

              {/* Size Chart */}
              <div className={styles.sizeChart}>
                <h4 className={styles.chartTitle}>Body Measurements</h4>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>UK</th>
                      <th>US</th>
                      <th>Bust</th>
                      <th>Waist</th>
                      <th>Hips</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sizeChart.map((row) => (
                      <tr key={row.size}>
                        <td>{row.size}</td>
                        <td>{row.uk}</td>
                        <td>{row.us}</td>
                        <td>{row.bust}</td>
                        <td>{row.waist}</td>
                        <td>{row.hips}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Fit Guide */}
              <div className={styles.fitGuide}>
                <h4>
                  <i className="bi bi-heart"></i>
                  Fit Guide
                </h4>
                <div className={styles.fitTypes}>
                  <div className={styles.fitType}>
                    <span>True to Size</span>
                    <div className={styles.fitBar}>
                      <div className={styles.fitFill} style={{ width: '70%' }}></div>
                    </div>
                    <small>70% of our pieces</small>
                  </div>
                  <div className={styles.fitType}>
                    <span>Runs Small</span>
                    <div className={styles.fitBar}>
                      <div className={styles.fitFill} style={{ width: '20%' }}></div>
                    </div>
                    <small>Size up recommended</small>
                  </div>
                  <div className={styles.fitType}>
                    <span>Runs Large</span>
                    <div className={styles.fitBar}>
                      <div className={styles.fitFill} style={{ width: '10%' }}></div>
                    </div>
                    <small>Size down recommended</small>
                  </div>
                </div>
              </div>

              {/* International Conversion */}
              <div className={styles.intSizes}>
                <h4>
                  <i className="bi bi-globe"></i>
                  International Conversion
                </h4>
                <div className={styles.intGrid}>
                  {internationalSizes.map((row) => (
                    <div key={row.size} className={styles.intCard}>
                      <span className={styles.size}>{row.size}</span>
                      <span className={styles.label}>UK {row.uk}</span>
                      <span className={styles.label}>EU {row.eu}</span>
                      <span className={styles.label}>IT {row.it}</span>
                      <span className={styles.label}>FR {row.fr}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* How to Measure */}
              <div className={styles.howToMeasure}>
                <h4>
                  <i className="bi bi-question-circle"></i>
                  How to Measure
                </h4>
                <div className={styles.measureSteps}>
                  <div className={styles.step}>
                    <div className={styles.stepIcon}>
                      <i className="bi bi-activity"></i>
                    </div>
                    <h5>Bust</h5>
                    <p>Measure around the fullest part of your bust, keeping tape parallel to ground</p>
                  </div>
                  <div className={styles.step}>
                    <div className={styles.stepIcon}>
                      <i className="bi bi-hourglass"></i>
                    </div>
                    <h5>Waist</h5>
                    <p>Measure around your natural waistline, just above belly button</p>
                  </div>
                  <div className={styles.step}>
                    <div className={styles.stepIcon}>
                      <i className="bi bi-arrow-90deg-down"></i>
                    </div>
                    <h5>Hips</h5>
                    <p>Measure around the fullest part of your hips, about 7-9" below waist</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SizeGuideModal;