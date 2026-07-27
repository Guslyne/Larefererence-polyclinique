document.addEventListener('DOMContentLoaded', function() {
    
   
   
    const reservationForm = document.getElementById('reservationForm');
    const successMessage = document.getElementById('successMessage');
    const successText = document.getElementById('successText');

    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
           
            e.preventDefault();

            
            const fullName = document.getElementById('fullName').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;

            const dateObj = new Date(date);
            const formattedDate = dateObj.toLocaleDateString('ht-HT', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });

           
            successText.innerHTML = `N ap tann ou, <strong>${fullName}</strong>.<br>
            Randevou ou pou sèvis <strong>${service}</strong> lan konfime pou dat <strong>${formattedDate}</strong> a <strong>${time}</strong>.<br>
            N ap kontakte w nan <strong>${phone}</strong> si gen nenpòt chanjman.`;

            
            successMessage.style.display = 'block';

            
            reservationForm.reset();

            
            successMessage.scrollIntoView({ behavior: 'smooth' });
        });
    }

    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
           
            e.preventDefault();

           
            contactSuccess.style.display = 'block';

            
            contactForm.reset();

          
            contactSuccess.scrollIntoView({ behavior: 'smooth' });
        });
    }

    
    const dateInput = document.getElementById('date');
    if (dateInput) {
       
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});