export function initCalculator() {
    const steps = document.querySelectorAll(".calculator__step");
    const instruction = document.querySelector(".calculator__instruction");

    document.addEventListener("change", (e) => {
        const input = e.target;

        if (!input.matches('input[type="checkbox"], input[type="radio"]')) return;

        const step = input.closest(".calculator__step");
        if (!step) return;

        const nextButton = step.querySelector(".calculator__step-button--next");
        if (!nextButton) return;

        const extraServicesInputs = step.querySelectorAll('input[name="extra_services"]');
        const noneInput = step.querySelector('input[name="extra_services"][value="none"]');

        if (input.name === "extra_services" && noneInput) {
            if (input.value === "none" && input.checked) {
                extraServicesInputs.forEach((checkbox) => {
                    if (checkbox !== input) {
                        checkbox.checked = false;
                    }
                });
            }

            if (input.value !== "none" && input.checked) {
                noneInput.checked = false;
            }
        }

        const checkedInput = step.querySelector("input:checked");
        nextButton.disabled = !checkedInput;
    });

    document.addEventListener("click", (e) => {
        if (e.target.closest(".calculator__step-button--next")) {
            const currentStep = e.target.closest(".calculator__step");
            const nextStep = currentStep.nextElementSibling;

            if (!nextStep) return;

            currentStep.classList.remove("calculator__step--active");
            nextStep.classList.add("calculator__step--active");

            if (nextStep === steps[steps.length - 1]) {
                instruction.classList.add("calculator__instruction--hidden");
            }
        }

        if (e.target.closest(".calculator__step-button--back")) {
            const currentStep = e.target.closest(".calculator__step");
            const prevStep = currentStep.previousElementSibling;

            if (!prevStep) return;

            currentStep.classList.remove("calculator__step--active");
            prevStep.classList.add("calculator__step--active");

            instruction.classList.remove("calculator__instruction--hidden");
        }
    });
}