document.getElementById("predictButton").addEventListener("click", predictYield);

// Translations for different languages
const translations = {
    en: {
        about: "ABOUT",
        features: "FEATURES",
        howItWorks: "HOW IT WORKS",
        contact: "CONTACT",
        heroHeading: "Revolutionizing Aquafarm Management with AI Technology",
        heroDescription: "Transforming aquaculture through AI-driven water quality monitoring and predictive analytics.",
        getStarted: "Get Started",
        prediction: "Prediction",
        aboutHeading: "About Blue Vista AI",
        featuresHeading: "Features",
        contactHeading: "Contact Us",
        aboutDescription1: "Blue Vista AI is an advanced AI-powered interface designed to assist farmers in optimizing aquaculture yield. By leveraging deep learning, it analyzes key water quality parameters such as pH, Temperature, Salinity, and Dissolved Oxygen (DO) to deliver precise suitability predictions. The system categorizes water conditions as Suitable, Moderately Suitable, or Not Suitable, empowering farmers with data-driven insights for sustainable aquaculture. With real-time processing and an intuitive user interface, it ensures effortless data input.",
        aboutDescription2: "Its AI-driven precision enhances resource management, minimizes risks, and promotes eco-friendly farming practices. By detecting complex patterns in water quality, Blue Vista AI revolutionizes aquaculture by maximizing yield, reducing losses, and ensuring long-term sustainability.",
        howItWorksHeading: "How It Works",
        waterQualityAssessmentTitle: "Water Quality Assessment",
        waterQualityAssessmentDescription: "Farmers use a specialized toolkit to measure key water quality parameters: pH, Temperature, Salinity, and Dissolved Oxygen (DO).",
        userInputTitle: "User Input",
        userInputDescription: "The collected data is entered into the Blue Vista AI interface, which is designed for easy and intuitive use.",
        deepLearningAnalysisTitle: "Deep Learning Analysis",
        deepLearningAnalysisDescription: "Our AI-powered deep learning model processes the input, identifying complex patterns in water quality data.",
        instantPredictionTitle: "Instant Prediction",
        instantPredictionDescription: "The system classifies water conditions into Suitable, Moderately Suitable, or Not Suitable.",
        extraInfoDescription: "It integrates seamlessly with your existing aquafarm systems to track, predict, and optimize water conditions for better health and productivity.",
        welcome: "Welcome",
        modalTitle: "BlueVista AI",
        temperatureLabel: "Temperature (°C)",
        salinityLabel: "Salinity (ppt)",
        pHLabel: "pH Level",
        doLabel: "Dissolved Oxygen (DO)",
        predictButton: "Predict",
        closeButton: "Close",
        predictionResultTitle: "Prediction Result",
        realTimeMonitoringTitle: "Real-time Monitoring",
        realTimeMonitoringDescription: "Monitor vital water quality parameters 24/7 and receive timely alerts.",
        predictiveAnalyticsTitle: "Predictive Analytics",
        predictiveAnalyticsDescription: "Anticipate shifts in water quality with AI-powered predictions, helping prevent issues before they arise.",
        easyToUseInterfaceTitle: "Easy-to-use Interface",
        easyToUseInterfaceDescription: "Intuitive user interface designed for easy data entry and real-time management.",
        nameLabel: "Name:",
        emailLabel: "Email:",
        messagePlaceholder: "Your Message",
        submitButton: "Submit",
        footerAbout: "Blue Vista AI is a deep learning-powered interface that analyzes key water parameters to determine aquaculture suitability. It provides instant insights, helping farmers optimize yield and ensure sustainable farming.",
        siteLinks: "Site Links",
        ourServices: "Our Services",
        predictions: "Predictions",
        languageSupport: "Language Support",
        address: "Address:",
        city: "Bhimavaram",
        phone: "Phone:",
        email: "Email:",
        emailAddress: "darahasiniteketi@gmail.com",
        footerEnd: "&copy; 2025 Blue Vista AI | All Rights Reserved | Designed by Darahashini",
        languageButton: "Language",
        englishOption: "English",
        hindiOption: "Hindi",
        teluguOption: "Telugu",
        logoutButton: "Logout"
    },
    hi: {
        about: "के बारे में",
        features: "विशेषताएँ",
        howItWorks: "यह कैसे काम करता है",
        contact: "संपर्क करें",
        heroHeading: "एआई तकनीक के साथ एक्वाफार्म प्रबंधन में क्रांति",
        heroDescription: "एआई-संचालित जल गुणवत्ता निगरानी और भविष्यवाणी विश्लेषण के माध्यम से जलीय कृषि को बदलना।",
        getStarted: "शुरू करें",
        prediction: "भविष्यवाणी",
        aboutHeading: "ब्लू विस्टा एआई के बारे में",
        featuresHeading: "विशेषताएँ",
        contactHeading: "हमसे संपर्क करें",
        aboutDescription1: "ब्लू विस्टा एआई एक उन्नत एआई-संचालित इंटरफ़ेस है जो किसानों को जलीय कृषि उपज को अनुकूलित करने में मदद करता है। यह गहन शिक्षण का लाभ उठाकर पीएच, तापमान, लवणता और घुलित ऑक्सीजन (डीओ) जैसे प्रमुख जल गुणवत्ता मापदंडों का विश्लेषण करता है। यह प्रणाली जल की स्थिति को उपयुक्त, मध्यम रूप से उपयुक्त या अनुपयुक्त के रूप में वर्गीकृत करती है, जिससे किसानों को स्थायी जलीय कृषि के लिए डेटा-संचालित अंतर्दृष्टि मिलती है।",
        aboutDescription2: "इसकी एआई-संचालित सटीकता संसाधन प्रबंधन को बढ़ाती है, जोखिमों को कम करती है और पर्यावरण के अनुकूल खेती प्रथाओं को बढ़ावा देती है। जल गुणवत्ता में जटिल पैटर्न का पता लगाकर, ब्लू विस्टा एआई जलीय कृषि में क्रांति लाता है, उपज को अधिकतम करता है, नुकसान को कम करता है और दीर्घकालिक स्थिरता सुनिश्चित करता है।",
        howItWorksHeading: "यह कैसे काम करता है",
        waterQualityAssessmentTitle: "जल गुणवत्ता मूल्यांकन",
        waterQualityAssessmentDescription: "किसान पीएच, तापमान, लवणता और घुलित ऑक्सीजन (डीओ) जैसे प्रमुख जल गुणवत्ता मापदंडों को मापने के लिए एक विशेष टूलकिट का उपयोग करते हैं।",
        userInputTitle: "उपयोगकर्ता इनपुट",
        userInputDescription: "संग्रहित डेटा को ब्लू विस्टा एआई इंटरफ़ेस में दर्ज किया जाता है, जिसे आसान और सहज उपयोग के लिए डिज़ाइन किया गया है।",
        deepLearningAnalysisTitle: "डीप लर्निंग विश्लेषण",
        deepLearningAnalysisDescription: "हमारा एआई-संचालित डीप लर्निंग मॉडल इनपुट को संसाधित करता है, जल गुणवत्ता डेटा में जटिल पैटर्न की पहचान करता है।",
        instantPredictionTitle: "तत्काल भविष्यवाणी",
        instantPredictionDescription: "सिस्टम जल की स्थिति को उपयुक्त, मध्यम रूप से उपयुक्त, या अनुपयुक्त के रूप में वर्गीकृत करता है।",
        extraInfoDescription: "यह आपके मौजूदा जलीय कृषि प्रणालियों के साथ सहजता से एकीकृत होता है ताकि बेहतर स्वास्थ्य और उत्पादकता के लिए जल की स्थिति को ट्रैक, भविष्यवाणी और अनुकूलित किया जा सके।",
        welcome: "स्वागत है",
        modalTitle: "ब्लूविस्टा एआई",
        temperatureLabel: "तापमान (°C)",
        salinityLabel: "लवणता (ppt)",
        pHLabel: "पीएच स्तर",
        doLabel: "घुलित ऑक्सीजन (DO)",
        predictButton: "भविष्यवाणी करें",
        closeButton: "बंद करें",
        predictionResultTitle: "भविष्यवाणी परिणाम",
        realTimeMonitoringTitle: "रीयल-टाइम मॉनिटरिंग",
        realTimeMonitoringDescription: "24/7 महत्वपूर्ण जल गुणवत्ता मापदंडों की निगरानी करें और समय पर अलर्ट प्राप्त करें।",
        predictiveAnalyticsTitle: "पूर्वानुमान विश्लेषण",
        predictiveAnalyticsDescription: "एआई-संचालित पूर्वानुमानों के साथ जल गुणवत्ता में बदलाव की भविष्यवाणी करें, जिससे समस्याओं को पहले ही रोका जा सके।",
        easyToUseInterfaceTitle: "आसान उपयोग इंटरफ़ेस",
        easyToUseInterfaceDescription: "आसान डेटा प्रविष्टि और रीयल-टाइम प्रबंधन के लिए डिज़ाइन किया गया सहज उपयोगकर्ता इंटरफ़ेस।",
        nameLabel: "नाम:",
        emailLabel: "ईमेल:",
        messagePlaceholder: "आपका संदेश",
        submitButton: "जमा करें",
        footerAbout: "ब्लू विस्टा एआई एक डीप लर्निंग-संचालित इंटरफ़ेस है जो प्रमुख जल मापदंडों का विश्लेषण करता है ताकि जलीय कृषि की उपयुक्तता निर्धारित की जा सके। यह त्वरित अंतर्दृष्टि प्रदान करता है, जिससे किसानों को उपज को अनुकूलित करने और स्थायी खेती सुनिश्चित करने में मदद मिलती है।",
        siteLinks: "साइट लिंक",
        ourServices: "हमारी सेवाएं",
        predictions: "भविष्यवाणियां",
        languageSupport: "भाषा समर्थन",
        address: "पता:",
        city: "भिमावरम",
        phone: "फ़ोन:",
        email: "ईमेल:",
        emailAddress: "दरहाशिनिटेकेटी@gmail.com",
        footerEnd: "&copy; 2025 ब्लू विस्टा एआई | सर्वाधिकार सुरक्षित | द्वारा डिज़ाइन किया गया दरहाशिनी",
        languageButton: "भाषा",
        englishOption: "अंग्रेज़ी",
        hindiOption: "हिंदी",
        teluguOption: "तेलुगु",
        logoutButton: "लॉग आउट"
    },
    te: {
        about: "గురించి",
        features: "ఫీచర్లు",
        howItWorks: "ఇది ఎలా పనిచేస్తుంది",
        contact: "సంప్రదించండి",
        heroHeading: "ఏఐ టెక్నాలజీతో ఆక్వాఫార్మ్ మేనేజ్‌మెంట్‌లో విప్లవం",
        heroDescription: "ఏఐ ఆధారిత నీటి నాణ్యత మానిటరింగ్ మరియు ప్రిడిక్టివ్ అనలిటిక్స్ ద్వారా జలకృషిని మార్చడం.",
        getStarted: "ప్రారంభించండి",
        prediction: "అంచనా",
        aboutHeading: "బ్లూ విస్టా ఏఐ గురించి",
        featuresHeading: "ఫీచర్లు",
        contactHeading: "మమ్మల్ని సంప్రదించండి",
        aboutDescription1: "బ్లూ విస్టా AI అనేది రైతులకు ఆక్వాకల్చర్ దిగుబడిని ఆప్టిమైజ్ చేయడంలో సహాయపడటానికి రూపొందించబడిన అధునాతన AI-ఆధారిత ఇంటర్‌ఫేస్. లోతైన అభ్యాసాన్ని ఉపయోగించడం ద్వారా, ఇది ఖచ్చితమైన అనుకూలత అంచనాలను అందించడానికి pH, ఉష్ణోగ్రత, లవణీయత మరియు కరిగిన ఆక్సిజన్ (DO) వంటి కీలకమైన నీటి నాణ్యత పారామితులను విశ్లేషిస్తుంది. ఈ వ్యవస్థ నీటి పరిస్థితులను అనుకూలమైనది, మధ్యస్తంగా అనుకూలమైనది లేదా సరిపోనిది అని వర్గీకరిస్తుంది, స్థిరమైన ఆక్వాకల్చర్ కోసం డేటా-ఆధారిత అంతర్దృష్టులతో రైతులకు సాధికారత కల్పిస్తుంది. రియల్-టైమ్ ప్రాసెసింగ్ మరియు సహజమైన వినియోగదారు ఇంటర్‌ఫేస్‌తో, ఇది అప్రయత్నంగా డేటా ఇన్‌పుట్‌ను నిర్ధారిస్తుంది.",
        aboutDescription2: "దీని AI-ఆధారిత ఖచ్చితత్వం వనరుల నిర్వహణను పెంచుతుంది, నష్టాలను తగ్గిస్తుంది మరియు పర్యావరణ అనుకూల వ్యవసాయ పద్ధతులను ప్రోత్సహిస్తుంది. నీటి నాణ్యతలో సంక్లిష్ట నమూనాలను గుర్తించడం ద్వారా, బ్లూ విస్టా AI దిగుబడిని పెంచడం, నష్టాలను తగ్గించడం మరియు దీర్ఘకాలిక స్థిరత్వాన్ని నిర్ధారించడం ద్వారా ఆక్వాకల్చర్‌ను విప్లవాత్మకంగా మారుస్తుంది.",
        howItWorksHeading: "ఇది ఎలా పనిచేస్తుంది",
        waterQualityAssessmentTitle: "నీటి నాణ్యత అంచనా",
        waterQualityAssessmentDescription: "రైతులు pH, ఉష్ణోగ్రత, ఉప్పుతనం మరియు కరిగిన ఆక్సిజన్ (DO) వంటి కీలక నీటి నాణ్యత పారామితులను కొలవడానికి ప్రత్యేక టూల్‌కిట్‌ను ఉపయోగిస్తారు.",
        userInputTitle: "వినియోగదారు ఇన్‌పుట్",
        userInputDescription: "సేకరించిన డేటాను బ్లూ విస్టా AI ఇంటర్‌ఫేస్‌లో నమోదు చేస్తారు, ఇది సులభమైన మరియు సహజమైన వినియోగానికి రూపొందించబడింది.",
        deepLearningAnalysisTitle: "డీప్ లెర్నింగ్ విశ్లేషణ",
        deepLearningAnalysisDescription: "మా AI-చోదిత డీప్ లెర్నింగ్ మోడల్ ఇన్‌పుట్‌ను ప్రాసెస్ చేస్తుంది, నీటి నాణ్యత డేటాలో సంక్లిష్ట నమూనాలను గుర్తిస్తుంది.",
        instantPredictionTitle: "తక్షణ అంచనా",
        instantPredictionDescription: "సిస్టమ్ నీటి పరిస్థితులను అనుకూలమైన, మితంగా అనుకూలమైన లేదా అననుకూలమైనవిగా వర్గీకరిస్తుంది.",
        extraInfoDescription: "ఇది మీ ప్రస్తుత జల వ్యవసాయ వ్యవస్థలతో సజావుగా సమీకృతమవుతుంది, నీటి పరిస్థితులను ట్రాక్ చేయడానికి, అంచనా వేయడానికి మరియు మెరుగుపరచడానికి, మంచి ఆరోగ్యం మరియు ఉత్పాదకత కోసం.",
        welcome: "స్వాగతం",
        modalTitle: "బ్లూవిస్టా ఏఐ",
        temperatureLabel: "ఉష్ణోగ్రత (°C)",
        salinityLabel: "లవణత (ppt)",
        pHLabel: "పిహెచ్ స్థాయి",
        doLabel: "కరిగిన ఆక్సిజన్ (DO)",
        predictButton: "అంచనా",
        closeButton: "మూసివేయి",
        predictionResultTitle: "అంచనా ఫలితం",
        realTimeMonitoringTitle: "రియల్-టైమ్ మానిటరింగ్",
        realTimeMonitoringDescription: "24/7 కీలకమైన నీటి నాణ్యత పారామితులను పర్యవేక్షించండి మరియు సమయానుకూల అలర్ట్‌లను పొందండి.",
        predictiveAnalyticsTitle: "ప్రిడిక్టివ్ అనలిటిక్స్",
        predictiveAnalyticsDescription: "AI ఆధారిత అంచనాలతో నీటి నాణ్యత మార్పులను ముందుగా అంచనా వేయండి, సమస్యలను ముందుగానే నివారించండి.",
        easyToUseInterfaceTitle: "సులభమైన ఇంటర్‌ఫేస్",
        easyToUseInterfaceDescription: "సులభమైన డేటా ఎంట్రీ మరియు రియల్-టైమ్ నిర్వహణ కోసం రూపొందించబడిన సహజమైన వినియోగదారు ఇంటర్‌ఫేస్.",
        nameLabel: "పేరు:",
        emailLabel: "ఇమెయిల్:",
        messagePlaceholder: "మీ సందేశం",
        submitButton: "సమర్పించండి",
        footerAbout: "బ్లూ విస్టా ఏఐ అనేది ముఖ్యమైన నీటి పారామితులను విశ్లేషించే డీప్ లెర్నింగ్-ఆధారిత ఇంటర్‌ఫేస్, ఇది ఆక్వాకల్చర్ అనుకూలతను నిర్ణయిస్తుంది. ఇది తక్షణ అంతర్దృష్టులను అందిస్తుంది, రైతులు దిగుబడిని ఆప్టిమైజ్ చేయడానికి మరియు స్థిరమైన వ్యవసాయాన్ని నిర్ధారించడానికి సహాయపడుతుంది.",
        siteLinks: "సైట్ లింకులు",
        ourServices: "మా సేవలు",
        predictions: "అంచనాలు",
        languageSupport: "భాష మద్దతు",
        address: "చిరునామా:",
        city: "భీమవరం",
        phone: "ఫోన్:",
        email: "ఇమెయిల్:",
        emailAddress: "దరహాసినిటెకెటి@gmail.com",
        footerEnd: "&copy; 2025 బ్లూ విస్టా ఏఐ | అన్ని హక్కులు రిజర్వ్ | రూపొందించిన వారు దరహాసిని",
        languageButton: "భాష",
        englishOption: "ఆంగ్లం",
        hindiOption: "హిందీ",
        teluguOption: "తెలుగు",
        logoutButton: "లాగ్ అవుట్"
    }
};

// Function to change the language
function changeLanguage(lang) {
    document.querySelectorAll("[data-translate]").forEach(element => {
        const key = element.getAttribute("data-translate");
        if (translations[lang][key]) {
            if (element.tagName === "TEXTAREA" || element.tagName === "INPUT") {
                element.placeholder = translations[lang][key];
            } else if (element.tagName === "A" && key === "emailAddress") {
                element.href = `mailto:${translations[lang][key]}`; // Update email link
                element.textContent = translations[lang][key]; // Update email text
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Update the username dynamically if needed
    const usernameDisplay = document.getElementById("username-display");
    if (usernameDisplay) {
        const originalName = usernameDisplay.getAttribute("data-original-name") || usernameDisplay.textContent.trim();
        usernameDisplay.setAttribute("data-original-name", originalName); // Store the original name
        usernameDisplay.textContent = originalName; // Keep the username unchanged
    }
}

// Example usage: Add event listeners to language dropdown items
document.getElementById("languageDropdown").addEventListener("click", (event) => {
    const selectedLang = event.target.getAttribute("onclick").match(/'(\w+)'/)[1]; // Extract the language code
    changeLanguage(selectedLang); // Call the changeLanguage function
});

// Smooth scroll to the language dropdown button
document.querySelector('a[href="#lang"]').addEventListener("click", (event) => {
    event.preventDefault(); // Prevent default anchor behavior
    const langButton = document.getElementById("lang");
    langButton.scrollIntoView({ behavior: "smooth", block: "center" });
    langButton.focus(); // Optionally focus on the dropdown button
});

// Smooth scroll to the language dropdown button and open the dropdown
document.querySelector('a[href="#lang"]').addEventListener("click", (event) => {
    event.preventDefault(); // Prevent default anchor behavior

    const langButton = document.getElementById("lang");

    // Scroll to the language dropdown button
    langButton.scrollIntoView({ behavior: "smooth", block: "center" });

    // Add a temporary highlight effect
    langButton.classList.add("highlight");
    setTimeout(() => langButton.classList.remove("highlight"), 2000);

    // Open the dropdown menu
    const dropdown = new bootstrap.Dropdown(langButton);
    dropdown.show();
});


// Append the language dropdown to the desired container
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("languageDropdownContainer");
    if (container) {
        container.innerHTML = languageDropdownHTML;
    }
});

async function predictYield(event) {
    event.preventDefault(); // Prevent form submission and page reload

    console.log("Predict button pressed."); // Log when the button is pressed

    // Get input values from the form
    const temperature = document.getElementById("temp").value;
    const salinity = document.getElementById("salinity").value;
    const pH = document.getElementById("pH").value;
    const DO = document.getElementById("do").value;

    console.log(`Input values - Temperature: ${temperature}, Salinity: ${salinity}, pH: ${pH}, DO: ${DO}`); // Log input values

    try {
        // Send POST request to the Flask backend
        const response = await fetch("/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                Temperature: parseFloat(temperature),
                Salinity: parseFloat(salinity),
                pH: parseFloat(pH),
                DO: parseFloat(DO),
            }),
        });

        const result = await response.json();

        if (response.ok) {
            console.log("Prediction successful:", result); // Log the prediction result

            // Update the modal content with the prediction result
            const modalContent = document.getElementById("predictionResultContent");
            modalContent.textContent = `The predicted suitability is: ${result["Predicted Suitability"]}`;

            // Show the modal
            const predictionModal = new bootstrap.Modal(document.getElementById("predictionResultModal"));
            predictionModal.show();
        } else {
            console.error("Error in prediction:", result.error); // Log the error
            alert(`Error: ${result.error}`);
        }
    } catch (error) {
        console.error("Error:", error); // Log any unexpected errors
        alert("An error occurred while making the prediction.");
    }
}