// Complete list of countries with ISO codes and dial codes
export const countries = [
    { name: "Afghanistan", code: "af", dial: "+93" },
    { name: "Albania", code: "al", dial: "+355" },
    { name: "Algeria", code: "dz", dial: "+213" },
    { name: "Argentina", code: "ar", dial: "+54" },
    { name: "Australia", code: "au", dial: "+61" },
    { name: "Austria", code: "at", dial: "+43" },
    { name: "Bangladesh", code: "bd", dial: "+880" },
    { name: "Belgium", code: "be", dial: "+32" },
    { name: "Brazil", code: "br", dial: "+55" },
    { name: "Canada", code: "ca", dial: "+1" },
    { name: "China", code: "cn", dial: "+86" },
    { name: "Colombia", code: "co", dial: "+57" },
    { name: "Denmark", code: "dk", dial: "+45" },
    { name: "Egypt", code: "eg", dial: "+20" },
    { name: "Finland", code: "fi", dial: "+358" },
    { name: "France", code: "fr", dial: "+33" },
    { name: "Germany", code: "de", dial: "+49" },
    { name: "Greece", code: "gr", dial: "+30" },
    { name: "Hong Kong", code: "hk", dial: "+852" },
    { name: "India", code: "in", dial: "+91" },
    { name: "Indonesia", code: "id", dial: "+62" },
    { name: "Iran", code: "ir", dial: "+98" },
    { name: "Iraq", code: "iq", dial: "+964" },
    { name: "Ireland", code: "ie", dial: "+353" },
    { name: "Israel", code: "il", dial: "+972" },
    { name: "Italy", code: "it", dial: "+39" },
    { name: "Japan", code: "jp", dial: "+81" },
    { name: "Kenya", code: "ke", dial: "+254" },
    { name: "Malaysia", code: "my", dial: "+60" },
    { name: "Mexico", code: "mx", dial: "+52" },
    { name: "Netherlands", code: "nl", dial: "+31" },
    { name: "New Zealand", code: "nz", dial: "+64" },
    { name: "Nigeria", code: "ng", dial: "+234" },
    { name: "Norway", code: "no", dial: "+47" },
    { name: "Pakistan", code: "pk", dial: "+92" },
    { name: "Philippines", code: "ph", dial: "+63" },
    { name: "Poland", code: "pl", dial: "+48" },
    { name: "Portugal", code: "pt", dial: "+351" },
    { name: "Qatar", code: "qa", dial: "+974" },
    { name: "Russia", code: "ru", dial: "+7" },
    { name: "Saudi Arabia", code: "sa", dial: "+966" },
    { name: "Singapore", code: "sg", dial: "+65" },
    { name: "South Africa", code: "za", dial: "+27" },
    { name: "South Korea", code: "kr", dial: "+82" },
    { name: "Spain", code: "es", dial: "+34" },
    { name: "Sri Lanka", code: "lk", dial: "+94" },
    { name: "Sweden", code: "se", dial: "+46" },
    { name: "Switzerland", code: "ch", dial: "+41" },
    { name: "Taiwan", code: "tw", dial: "+886" },
    { name: "Thailand", code: "th", dial: "+66" },
    { name: "Turkey", code: "tr", dial: "+90" },
    { name: "Ukraine", code: "ua", dial: "+380" },
    { name: "United Arab Emirates", code: "ae", dial: "+971" },
    { name: "United Kingdom", code: "gb", dial: "+44" },
    { name: "United States", code: "us", dial: "+1" },
    { name: "Vietnam", code: "vn", dial: "+84" },
];

// Get saved country from localStorage or default to India
export const getSavedCountry = () => {
    const saved = localStorage.getItem('preferredCountry');
    if (saved) {
        const country = countries.find(c => c.code === saved);
        if (country) return country;
    }
    return countries.find(c => c.code === 'in') || countries[0];
};

// Save country preference
export const saveCountryPreference = (countryCode) => {
    localStorage.setItem('preferredCountry', countryCode);
};
