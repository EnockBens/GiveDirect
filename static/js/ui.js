// Minimal JavaScript for UI/UX only - NO business logic or validation

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Highlight required fields on blur (visual feedback only)
    const requiredFields = document.querySelectorAll('input[required], select[required], textarea[required]');
    requiredFields.forEach(field => {
        field.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.classList.add('border-red-500');
            } else {
                this.classList.remove('border-red-500');
            }
        });
    });

    // Basic form interaction - remove error styling on input
    const formInputs = document.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.classList.contains('border-red-500') && this.value.trim()) {
                this.classList.remove('border-red-500');
            }
        });
    });

    // Loan Repayment Calculator (UI/UX only - basic calculation)
    const calcButton = document.getElementById('calc_button');
    const calcLoanAmount = document.getElementById('calc_loan_amount');
    const calcRepaymentPeriod = document.getElementById('calc_repayment_period');
    const calcResult = document.getElementById('calc_result');
    const calcResultAmount = document.getElementById('calc_result_amount');

    if (calcButton && calcLoanAmount && calcRepaymentPeriod && calcResult && calcResultAmount) {
        calcButton.addEventListener('click', function() {
            const loanAmount = parseFloat(calcLoanAmount.value);
            const repaymentPeriod = parseInt(calcRepaymentPeriod.value);

            if (loanAmount && repaymentPeriod && loanAmount > 0 && repaymentPeriod > 0) {
                // Simple interest calculation: 2% monthly interest rate (24% annual)
                const monthlyInterestRate = 0.02;
                const totalInterest = loanAmount * monthlyInterestRate * repaymentPeriod;
                const repaymentAmount = loanAmount + totalInterest;
                
                // Display result
                calcResultAmount.textContent = repaymentAmount.toFixed(2);
                calcResult.classList.remove('hidden');
            } else {
                calcResult.classList.add('hidden');
            }
        });

        // Also calculate on Enter key in inputs
        [calcLoanAmount, calcRepaymentPeriod].forEach(input => {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    calcButton.click();
                }
            });
        });
    }

    // PIN auto-focus for Airtel payment page (if on that page)
    const pinInputs = document.querySelectorAll('.pin-input');
    if (pinInputs.length === 4) {
        pinInputs.forEach((input, index) => {
            // Focus first input on load
            if (index === 0) {
                setTimeout(() => input.focus(), 100);
            }
            
            // Handle input - move to next
            input.addEventListener('input', function(e) {
                // Only allow numbers
                this.value = this.value.replace(/[^0-9]/g, '');
                
                // Move to next input if value entered
                if (this.value && index < pinInputs.length - 1) {
                    pinInputs[index + 1].focus();
                }
            });
            
            // Handle backspace - move to previous
            input.addEventListener('keydown', function(e) {
                if (e.key === 'Backspace' && !this.value && index > 0) {
                    pinInputs[index - 1].focus();
                }
            });
        });
    }
});
