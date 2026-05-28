/* ============================================
   SHEETAL.NET - Dynamic Interactions Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // --- Sticky Navigation Scroll Effect ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  // --- Mobile Drawer Toggle ---
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
  }

  // --- Progressive Multi-Step Form Logic ---
  const form = document.getElementById('secured_lead_form');
  if (form) {
    const steps = form.querySelectorAll('.form-step');
    const pills = document.querySelectorAll('.step-pill');
    let currentStep = 0;

    const showStep = (stepIndex) => {
      steps.forEach((step, idx) => {
        if (idx === stepIndex) {
          step.classList.add('active');
        } else {
          step.classList.remove('active');
        }
      });

      pills.forEach((pill, idx) => {
        pill.classList.remove('active', 'done');
        if (idx === stepIndex) {
          pill.classList.add('active');
        } else if (idx < stepIndex) {
          pill.classList.add('done');
        }
      });
    };

    // Set up step pills clicks (only allow navigating to already validated/accessible steps)
    pills.forEach((pill, idx) => {
      pill.addEventListener('click', () => {
        if (idx < currentStep || validateStep(currentStep)) {
          currentStep = idx;
          showStep(currentStep);
        }
      });
    });

    const validateStep = (stepIdx) => {
      const activeStepEl = steps[stepIdx];
      const inputs = activeStepEl.querySelectorAll('input, select');
      let isValid = true;
      inputs.forEach(input => {
        if (!input.checkValidity()) {
          input.reportValidity();
          isValid = false;
        }
      });
      return isValid;
    };

    // Button actions
    form.querySelectorAll('.btn-next').forEach(btn => {
      btn.addEventListener('click', () => {
        if (validateStep(currentStep)) {
          currentStep++;
          showStep(currentStep);
        }
      });
    });

    form.querySelectorAll('.btn-back').forEach(btn => {
      btn.addEventListener('click', () => {
        currentStep--;
        showStep(currentStep);
      });
    });

    // Handle Form Submit
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateStep(currentStep)) return;

      const submitBtn = form.querySelector('.btn-submit');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Calculating Rates...';

      // Simulating network request
      setTimeout(() => {
        showToast('Success! Your instant quotes are being generated.', 'success');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        form.reset();
        currentStep = 0;
        showStep(currentStep);
      }, 1500);
    });
  }

  // --- Dynamic Relocation Estimator Logic ---
  const calcMoveSize = document.getElementById('calc_move_size');
  const calcDistance = document.getElementById('calc_distance');
  const calcDistanceVal = document.getElementById('calc_distance_val');
  const calcPackageTier = document.getElementById('calc_package_tier');
  const calcInsurance = document.getElementById('calc_insurance');

  const receiptPacking = document.getElementById('receipt_packing');
  const receiptTransport = document.getElementById('receipt_transport');
  const receiptInsurance = document.getElementById('receipt_insurance');
  const receiptGst = document.getElementById('receipt_gst');
  const receiptTotal = document.getElementById('receipt_total');

  if (calcMoveSize && calcDistance && calcPackageTier) {
    const calculateEstimate = () => {
      const moveSize = calcMoveSize.value;
      const distance = parseInt(calcDistance.value, 10);
      const packageTier = calcPackageTier.value;
      const needInsurance = calcInsurance ? calcInsurance.checked : false;

      // Update Slider Label
      if (calcDistanceVal) {
        calcDistanceVal.textContent = `${distance} KM`;
      }

      // Base Packing Calculation
      let basePacking = 1500;
      let declaredValue = 50000;
      let weightFactor = 1.0;

      if (moveSize === '2 BHK') {
        basePacking = 2500;
        declaredValue = 100000;
        weightFactor = 1.3;
      } else if (moveSize === '3 BHK') {
        basePacking = 4000;
        declaredValue = 180000;
        weightFactor = 1.6;
      } else if (moveSize === '4 BHK') {
        basePacking = 6000;
        declaredValue = 300000;
        weightFactor = 2.0;
      } else if (moveSize === 'Office') {
        basePacking = 8000;
        declaredValue = 400000;
        weightFactor = 2.4;
      }

      // Packaging Quality Multiplier
      let packingMultiplier = 1.0;
      if (packageTier === 'Economy') packingMultiplier = 0.8;
      if (packageTier === 'Premium') packingMultiplier = 1.5;

      const finalPacking = Math.round(basePacking * packingMultiplier);

      // Transportation Base Shifting Charges
      let baseTransport = 1000;
      if (moveSize === '2 BHK') baseTransport = 1800;
      if (moveSize === '3 BHK') baseTransport = 2800;
      if (moveSize === '4 BHK') baseTransport = 4000;
      if (moveSize === 'Office') baseTransport = 5000;

      // Distance Charges
      let distanceCharge = 0;
      if (distance < 10) {
        distanceCharge = distance * 50;
      } else if (distance >= 10 && distance <= 30) {
        distanceCharge = distance * 65;
      } else {
        distanceCharge = distance * 80;
      }

      const finalTransport = Math.round(baseTransport + (distanceCharge * weightFactor));

      // Insurance Calculation
      const finalInsurance = needInsurance ? Math.round(declaredValue * 0.005) : 0;

      // GST at 18%
      const subtotal = finalPacking + finalTransport + finalInsurance;
      const finalGst = Math.round(subtotal * 0.18);

      const total = subtotal + finalGst;

      // Update UI elements
      if (receiptPacking) receiptPacking.textContent = `₹${finalPacking.toLocaleString('en-IN')}`;
      if (receiptTransport) receiptTransport.textContent = `₹${finalTransport.toLocaleString('en-IN')}`;
      if (receiptInsurance) receiptInsurance.textContent = `₹${finalInsurance.toLocaleString('en-IN')}`;
      if (receiptGst) receiptGst.textContent = `₹${finalGst.toLocaleString('en-IN')}`;
      if (receiptTotal) receiptTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
    };

    // Attach Event Listeners
    calcMoveSize.addEventListener('change', calculateEstimate);
    calcDistance.addEventListener('input', calculateEstimate);
    calcPackageTier.addEventListener('change', calculateEstimate);
    if (calcInsurance) {
      calcInsurance.addEventListener('change', calculateEstimate);
    }

    // Initial Run
    calculateEstimate();

    // Link "Book At This Estimated Rate" click to prefill quote size selector
    const bookEstimatorLink = document.querySelector('a[href="#hero"]');
    if (bookEstimatorLink) {
      bookEstimatorLink.addEventListener('click', () => {
        const leadShiftingSize = document.getElementById('shifting_size');
        if (leadShiftingSize) {
          leadShiftingSize.value = calcMoveSize.value;
        }
      });
    }
  }

  // --- Dynamic Rate Calculator Tabs (for city-specific static pages) ---
  const calcTabs = document.querySelectorAll('.calc-tab');
  const calcPanes = document.querySelectorAll('.calc-pane');
  if (calcTabs.length && calcPanes.length) {
    calcTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        calcTabs.forEach(t => t.classList.remove('active'));
        calcPanes.forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        calcPanes[idx].classList.add('active');
      });
    });
  }

  // --- FAQs Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length) {
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    });
  }

  // --- Scroll to Top Button ---
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Testimonials Carousel ---
  const carousel = document.getElementById('testimonials-carousel');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (carousel && prevBtn && nextBtn) {
    const getScrollAmount = () => {
      const card = carousel.querySelector('.testimonial-card');
      return card ? card.clientWidth + 40 : 350; // card width + gap
    };

    prevBtn.addEventListener('click', () => {
      const scrollLeft = carousel.scrollLeft;
      const scrollAmount = getScrollAmount();
      if (scrollLeft <= 15) {
        carousel.scrollTo({
          left: carousel.scrollWidth - carousel.clientWidth,
          behavior: 'smooth'
        });
      } else {
        carousel.scrollTo({
          left: scrollLeft - scrollAmount,
          behavior: 'smooth'
        });
      }
    });

    nextBtn.addEventListener('click', () => {
      const scrollLeft = carousel.scrollLeft;
      const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;
      const scrollAmount = getScrollAmount();
      if (scrollLeft >= maxScrollLeft - 15) {
        carousel.scrollTo({
          left: 0,
          behavior: 'smooth'
        });
      } else {
        carousel.scrollTo({
          left: scrollLeft + scrollAmount,
          behavior: 'smooth'
        });
      }
    });
  }

  // --- Toast System ---
  function showToast(message, type = 'success') {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }
});
