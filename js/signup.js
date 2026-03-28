document.addEventListener("DOMContentLoaded", function () {


            const registerForm = document.getElementById("registerForm");
                const passwordInput = document.getElementById("password");
                const confirmPasswordInput = document.getElementById("confirmPassword");
                // const errorMessage = document.getElementById("errorMessage");

                registerForm.addEventListener("submit", function(e) {
                    e.preventDefault(); // Prevent page reload

                    const passwordValue = passwordInput.value.trim();
                    const confirmPasswordValue = confirmPasswordInput.value.trim();

                    // Password pattern: 8-15 chars, upper, lower, number, symbol
                    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;

                    if (!passwordValue.match(passwordPattern)) {
                        errorMessage.textContent = "Password must be 8-15 chars, include uppercase, lowercase, number, and symbol.";
                        return;
                    }

                    if (passwordValue !== confirmPasswordValue) {
                        errorMessage.textContent = "Passwords do not match.";
                        return;
                    }

                    errorMessage.textContent = "";

                    alert("All validations passed! Registration simulated successfully.");
                });

            // });



    const sendCodeBtn = document.getElementById("sendCodeBtn");
    const verifyCodeBtn = document.getElementById("verifyCodeBtn");
    const emailInput = document.getElementById("email");
    const otherFields = document.getElementById("otherFields");
    const errorMessage = document.getElementById("errorMessage");
    const verificationBox = document.getElementById("verificationBox");
    const verificationInput = document.getElementById("verificationCode");

    let generatedCode = "";

    sendCodeBtn.addEventListener("click", function () {

        const emailValue = emailInput.value.trim();
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (emailValue === "") {
            errorMessage.textContent = "Email cannot be empty.";
            return;
        }

        if (!emailValue.match(emailPattern)) {
            errorMessage.textContent = "Enter a valid email address.";
            return;
        }

        errorMessage.textContent = "";

        generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
        console.log("Verification Code:", generatedCode);

        verificationBox.style.display = "block";
        sendCodeBtn.disabled = true;
    });

    verifyCodeBtn.addEventListener("click", function () {

        if (verificationInput.value === generatedCode) {

            errorMessage.textContent = "";
            otherFields.style.display = "block";

            verificationInput.disabled = true;
            verifyCodeBtn.disabled = true;
            verifyCodeBtn.textContent = "Verified ✔";

        } else {
            errorMessage.textContent = "Invalid verification code.";
        }

    });



                // ================= PHONE VERIFICATION (CLEAN VERSION)=================

        const sendPhoneCodeBtn = document.getElementById("sendPhoneCodeBtn");
        const verifyPhoneCodeBtn = document.getElementById("verifyPhoneCodeBtn");
        const phoneInput = document.getElementById("phone");
        const phoneVerificationBox = document.getElementById("phoneVerificationBox");
        const phoneVerificationInput = document.getElementById("phoneVerificationCode");
    

        let phoneVerified = false;
        let generatedPhoneCode = "";

        // SEND CODE
        sendPhoneCodeBtn.addEventListener("click", function () {

            const phoneValue = phoneInput.value.trim();

            if (phoneValue === "") {
                errorMessage.textContent = "Phone number cannot be empty.";
                return;
            }

            const phonePattern = /^[0-9]{10,15}$/;

            if (!phonePattern.test(phoneValue)) {
                errorMessage.textContent = "Enter a valid phone number (10–15 digits).";
                return;
            }

            errorMessage.textContent = "";

            // Generate 6-digit code
            generatedPhoneCode = Math.floor(100000 + Math.random() * 900000).toString();

            console.log("Phone Verification Code:", generatedPhoneCode);

            phoneVerificationBox.style.display = "block";
            sendPhoneCodeBtn.disabled = true;
        });


        // VERIFY CODE
        verifyPhoneCodeBtn.addEventListener("click", function () {

            if (phoneVerificationInput.value === generatedPhoneCode) {

                phoneVerified = true;

                errorMessage.textContent = "";
                phoneVerificationInput.disabled = true;
                verifyPhoneCodeBtn.disabled = true;
                verifyPhoneCodeBtn.textContent = "Phone Verified ✔";

            } else {
                phoneVerified = false;
                errorMessage.textContent = "Invalid phone verification code.";
            }

        });


        // BLOCK FORM SUBMISSION IF NOT VERIFIED
        registerForm.addEventListener("submit", function (e) {

            if (!phoneVerified) {
                e.preventDefault();
                errorMessage.textContent = "You must verify your phone number before signing up.";
                return;
            }

        });


        // ================= SHOW / HIDE PASSWORD =================

        const togglePasswordIcons = document.querySelectorAll(".togglePassword");

        togglePasswordIcons.forEach(icon => {
            icon.addEventListener("click", function () {
                const targetId = this.getAttribute("data-target");
                const input = document.getElementById(targetId);

                if (input.type === "password") {
                    input.type = "text";
                    this.textContent = "👁";
                } else {
                    input.type = "password";
                    this.textContent = "👁";
                }
            });
        });


});