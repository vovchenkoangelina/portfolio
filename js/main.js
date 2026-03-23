import { initCertificatesModal } from "./modals.js";
import { initDemonstrationMenu } from "./demonstration.js";
import { certificatesSlider, examplesSlider } from "./slider.js";
import { initBeforeAfterSlider } from "./befor-after-slider.js";
import { initCalculator } from "./calculator.js";
import { initBurgerMenu } from "./burger.js";

try {
    certificatesSlider();
    examplesSlider();
    initCertificatesModal();
    initDemonstrationMenu();
    initBeforeAfterSlider();
    initCalculator();
    initBurgerMenu(); 
}
catch (error) {
    console.error(error);
}