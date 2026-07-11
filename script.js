/* ==========================================================================
   Mattathil Farm House - Frontend JavaScript Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // WhatsApp Contact Number (prefixed with country code, without spaces or symbols)
    const WHATSAPP_PHONE = "919847618036";

    /* ==========================================================================
       1. Sticky Header & Active Nav Link Highlight on Scroll
       ========================================================================== */
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky header class trigger
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active link scroll highlight
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });


    /* ==========================================================================
       2. Mobile Navigation Drawer Toggle
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuLinks = document.querySelectorAll('.nav-menu .nav-link, .nav-menu .btn');

    const toggleMenu = () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open on mobile
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    };

    mobileToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking links
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });


    /* ==========================================================================
       3. Spices Shop - Dynamic Price & WhatsApp Buy Links
       ========================================================================== */
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        const basePrice = parseFloat(card.getAttribute('data-base-price'));
        const productName = card.getAttribute('data-name');
        const weightSelect = card.querySelector('.product-weight');
        const qtyInput = card.querySelector('.product-qty');
        const minusBtn = card.querySelector('.qty-btn.minus');
        const plusBtn = card.querySelector('.qty-btn.plus');
        const totalValElement = card.querySelector('.price-val');
        const buyBtn = card.querySelector('.whatsapp-buy-btn');

        const calculateTotal = () => {
            const selectedOption = weightSelect.options[weightSelect.selectedIndex];
            const factor = parseFloat(selectedOption.getAttribute('data-factor'));
            const qty = parseInt(qtyInput.value);
            
            // Calculate final price rounded to nearest integer
            const total = Math.round(basePrice * factor * qty);
            totalValElement.textContent = `₹${total}`;
            return {
                total,
                weightText: selectedOption.textContent.split(' — ')[0],
                qty
            };
        };

        // Quantity controls
        minusBtn.addEventListener('click', () => {
            let currentQty = parseInt(qtyInput.value);
            if (currentQty > 1) {
                qtyInput.value = currentQty - 1;
                calculateTotal();
            }
        });

        plusBtn.addEventListener('click', () => {
            let currentQty = parseInt(qtyInput.value);
            if (currentQty < 10) {
                qtyInput.value = currentQty + 1;
                calculateTotal();
            }
        });

        // Dropdown controls
        weightSelect.addEventListener('change', calculateTotal);

        // Buy button action (directs to WhatsApp with custom pre-filled product details)
        buyBtn.addEventListener('click', () => {
            const data = calculateTotal();
            const message = `Hi Mattathil Farm House! I would like to order the following organic spice from your farm:\n\n` +
                            `• Spice: *${productName}*\n` +
                            `• Package size: *${data.weightText}*\n` +
                            `• Quantity: *${data.qty}*\n` +
                            `• Total Price: *₹${data.total}*\n\n` +
                            `Please confirm the availability, shipping cost, and payment methods. Thank you!`;
            
            const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });

        // Init totals
        calculateTotal();
    });


    /* ==========================================================================
       4. Image Gallery Lightbox Modal
       ========================================================================== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close-btn');
    const lightboxPrev = document.getElementById('lightbox-prev-btn');
    const lightboxNext = document.getElementById('lightbox-next-btn');
    let currentImageIndex = 0;

    const imagesList = [];
    galleryItems.forEach(item => {
        const img = item.querySelector('img');
        const caption = item.querySelector('.gallery-caption').textContent;
        imagesList.push({ src: img.src, alt: img.alt, caption: caption });
    });

    const openLightbox = (index) => {
        currentImageIndex = index;
        const currentImg = imagesList[currentImageIndex];
        
        lightboxImg.src = currentImg.src;
        lightboxImg.alt = currentImg.alt;
        lightboxCaption.textContent = currentImg.caption;
        
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    };

    const showPrevImage = () => {
        let index = currentImageIndex - 1;
        if (index < 0) index = imagesList.length - 1;
        openLightbox(index);
    };

    const showNextImage = () => {
        let index = currentImageIndex + 1;
        if (index >= imagesList.length) index = 0;
        openLightbox(index);
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);

    // Keyboard navigation in lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    });

    // Close on background click
    document.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);


    /* ==========================================================================
       5. Booking Inquiry Modal (Adapts dynamically to Stay or Tour type)
       ========================================================================== */
    const bookingModal = document.getElementById('booking-modal');
    const bookingForm = document.getElementById('booking-form');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const openBookingBtns = document.querySelectorAll('.open-booking-btn');
    
    // Form section containers
    const modalFieldsStay = document.getElementById('modal-fields-stay');
    const modalFieldsTour = document.getElementById('modal-fields-tour');
    const modalTitleText = document.getElementById('modal-title-text');
    
    // Form fields
    const stayTypeSelect = document.getElementById('booking-stay-type');
    const tourTypeSelect = document.getElementById('booking-tour-type');
    const checkinInput = document.getElementById('booking-checkin');
    const checkoutInput = document.getElementById('booking-checkout');
    const tourDateInput = document.getElementById('booking-tour-date');
    const tourPeopleInput = document.getElementById('booking-people');
    const guestNameInput = document.getElementById('booking-name');
    const guestEmailInput = document.getElementById('booking-email');
    const guestPhoneInput = document.getElementById('booking-phone');

    // Success Modal elements
    const successModal = document.getElementById('success-modal');
    const successMessage = document.getElementById('success-message');
    const successWhatsappBtn = document.getElementById('success-whatsapp-btn');
    const successCloseBtn = document.getElementById('success-close-btn');

    // Set today's date as minimum check-in date
    const today = new Date().toISOString().split('T')[0];
    if(checkinInput) checkinInput.min = today;
    if(tourDateInput) tourDateInput.min = today;

    const openBookingModal = (type, name) => {
        bookingModal.classList.add('active');
        bookingModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        if (type === 'stay') {
            modalTitleText.textContent = "Book Your Farm Stay";
            modalFieldsStay.style.display = "block";
            modalFieldsTour.style.display = "none";
            
            // Set required attributes
            checkinInput.required = true;
            checkoutInput.required = true;
            tourDateInput.required = false;
            
            // Select the clicked stay
            if (name) stayTypeSelect.value = name;
        } else {
            modalTitleText.textContent = "Book Your Farm Activity";
            modalFieldsStay.style.display = "none";
            modalFieldsTour.style.display = "block";
            
            // Set required attributes
            checkinInput.required = false;
            checkoutInput.required = false;
            tourDateInput.required = true;
            
            // Select the clicked tour
            if (name) tourTypeSelect.value = name;
        }
    };

    const closeBookingModal = () => {
        bookingModal.classList.remove('active');
        bookingModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
        bookingForm.reset();
    };

    openBookingBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-type');
            const name = btn.getAttribute('data-name');
            openBookingModal(type, name);
        });
    });

    modalCloseBtn.addEventListener('click', closeBookingModal);
    document.querySelector('#booking-modal .modal-backdrop').addEventListener('click', closeBookingModal);

    // Auto-update checkout min date when checkin is selected
    checkinInput.addEventListener('change', () => {
        checkoutInput.min = checkinInput.value;
    });


    /* ==========================================================================
       6. Form Submission & Success Popup (WhatsApp payload generation)
       ========================================================================== */
    
    // Booking Form Submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const isStay = modalFieldsStay.style.display !== 'none';
        let waMessage = '';
        let displayMsg = '';

        const name = guestNameInput.value;
        const phone = guestPhoneInput.value;
        const email = guestEmailInput.value;

        if (isStay) {
            const stayType = stayTypeSelect.value;
            const checkin = checkinInput.value;
            const checkout = checkoutInput.value;
            
            displayMsg = `Thank you, ${name}! Your booking inquiry for the *${stayType}* has been received. We will get back to you shortly to finalize details.`;
            waMessage = `Hi Mattathil Farm House! I'd like to book a stay:\n\n` +
                        `• Guest Name: *${name}*\n` +
                        `• Accommodation: *${stayType}*\n` +
                        `• Check-in Date: *${checkin}*\n` +
                        `• Check-out Date: *${checkout}*\n` +
                        `• Phone: *${phone}*\n` +
                        `• Email: *${email}*\n\n` +
                        `Please verify availability and confirm my stay. Thank you!`;
        } else {
            const tourType = tourTypeSelect.value;
            const tourDate = tourDateInput.value;
            const count = tourPeopleInput.value;

            displayMsg = `Thank you, ${name}! Your farm tour inquiry for the *${tourType}* for ${count} guest(s) has been logged.`;
            waMessage = `Hi Mattathil Farm House! I would like to book a farm activity:\n\n` +
                        `• Guest Name: *${name}*\n` +
                        `• Activity/Tour: *${tourType}*\n` +
                        `• Preferred Date: *${tourDate}*\n` +
                        `• Number of People: *${count}*\n` +
                        `• Phone: *${phone}*\n` +
                        `• Email: *${email}*\n\n` +
                        `Please confirm availability. Thank you!`;
        }

        // Close the booking input modal
        closeBookingModal();

        // Display Success Modal and prefill WhatsApp Link
        successMessage.textContent = displayMsg;
        const successWaUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waMessage)}`;
        successWhatsappBtn.setAttribute('href', successWaUrl);
        
        successModal.classList.add('active');
        successModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    });

    // General Enquiry Form Submission
    const enquiryForm = document.getElementById('enquiry-form');
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('enquiry-name').value;
            const email = document.getElementById('enquiry-email').value;
            const phone = document.getElementById('enquiry-phone').value;
            const type = document.getElementById('enquiry-type').value;
            const message = document.getElementById('enquiry-message').value;

            const waMessage = `Hi Mattathil Farm House! I have a general enquiry:\n\n` +
                              `• Name: *${name}*\n` +
                              `• Category: *${type.toUpperCase()}*\n` +
                              `• Message: *${message}*\n\n` +
                              `Contact details:\n` +
                              `• Phone: *${phone}*\n` +
                              `• Email: *${email}*\n`;

            const displayMsg = `Thank you, ${name}! Your message has been sent to our team. Click below to continue on WhatsApp.`;
            
            // Open Success Modal
            successMessage.textContent = displayMsg;
            const successWaUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waMessage)}`;
            successWhatsappBtn.setAttribute('href', successWaUrl);
            
            successModal.classList.add('active');
            successModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            
            enquiryForm.reset();
        });
    }

    // Close success modal controls
    const closeSuccessModal = () => {
        successModal.classList.remove('active');
        successModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    };

    successCloseBtn.addEventListener('click', (e) => {
        e.preventDefault();
        closeSuccessModal();
    });
    
    document.querySelector('#success-modal .modal-backdrop').addEventListener('click', closeSuccessModal);
});
