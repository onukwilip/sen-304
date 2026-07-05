const nigerianStatesAndLgas = [
  { state: "Abia", lga: ["Aba North", "Aba South", "Arochukwu", "Bende", "Ikwuano", "Isiala Ngwa North", "Isiala Ngwa South", "Isuikwuato", "Obi Ngwa", "Ohafia", "Osisioma Ngwa", "Ugwunagbo", "Ukwa East", "Ukwa West", "Umuahia North", "Umuahia South", "Umu Nneochi"] },
  { state: "Adamawa", lga: ["Demsa", "Fufore", "Ganye", "Girei", "Gombi", "Guyuk", "Hong", "Jada", "Lamurde", "Madagali", "Maiha", "Mayo-Belwa", "Michika", "Mubi North", "Mubi South", "Numan", "Shelleng", "Song", "Toungo", "Yola North", "Yola South"] },
  { state: "Akwa Ibom", lga: ["Abak", "Eastern Obolo", "Eket", "Esit Eket", "Essien Udim", "Etim Ekpo", "Etinan", "Ibeno", "Ibesikpo Asutan", "Ibiono Ibom", "Ika", "Ikono", "Ikot Abasi", "Ikot Ekpene", "Ini", "Itu", "Mbo", "Mkpat Enin", "Nsit Atai", "Nsit Ibom", "Nsit Ubium", "Obot Akara", "Okobo", "Onna", "Oron", "Oruk Anam", "Udung Uko", "Ukanafun", "Uruan", "Urue-Offong/Oruko", "Uyo"] },
  { state: "Anambra", lga: ["Aguata", "Anambra East", "Anambra West", "Anaocha", "Awka North", "Awka South", "Ayamelum", "Dunukofia", "Ekwusigo", "Idemili North", "Idemili South", "Ihiala", "Njikoka", "Nnewi North", "Nnewi South", "Ogbaru", "Onitsha North", "Onitsha South", "Orumba North", "Orumba South", "Oyi"] },
  { state: "Bauchi", lga: ["Alkaleri", "Bauchi", "Bogoro", "Damban", "Darazo", "Dass", "Gamawa", "Ganjuwa", "Giade", "Itas/Gadau", "Jama'are", "Katagum", "Kirfi", "Misau", "Ningi", "Shira", "Tafawa Balewa", "Toro", "Warji", "Zaki"] },
  { state: "Bayelsa", lga: ["Brass", "Ekeremor", "Kolokuma/Opokuma", "Nembe", "Ogbia", "Sagbama", "Southern Ijaw", "Yenagoa"] },
  { state: "Benue", lga: ["Ado", "Agatu", "Apa", "Buruku", "Gboko", "Guma", "Gwer East", "Gwer West", "Katsina-Ala", "Konshisha", "Kwande", "Logo", "Makurdi", "Obi", "Ogbadibo", "Ohimini", "Oju", "Okpokwu", "Oturkpo", "Tarka", "Ukum", "Ushongo", "Vandeikya"] },
  { state: "Borno", lga: ["Abadam", "Askira/Uba", "Bama", "Bayo", "Biu", "Chibok", "Damboa", "Dikwa", "Gubio", "Guzamala", "Gwoza", "Hawul", "Jere", "Kaga", "Kala/Balge", "Konduga", "Kukawa", "Kwaya Kusar", "Mafa", "Magumeri", "Maiduguri", "Marte", "Mobbar", "Monguno", "Ngala", "Nganzai", "Shani"] },
  { state: "Cross River", lga: ["Akpabuyo", "Odukpani", "Akamkpa", "Biase", "Abi", "Ikom", "Yakurr", "Obubra", "Boki", "Ogoja", "Yala", "Obanliku", "Obudu", "Calabar South", "Etung", "Bekwarra", "Bakassi", "Calabar Municipality"] },
  { state: "Delta", lga: ["Aniocha North", "Aniocha South", "Bomadi", "Burutu", "Ethiope East", "Ethiope West", "Ika North East", "Ika South", "Isoko North", "Isoko South", "Ndokwa East", "Ndokwa West", "Okpe", "Oshimili North", "Oshimili South", "Patani", "Sapele", "Udu", "Ughelli North", "Ughelli South", "Ukwuani", "Uvwie", "Warri North", "Warri South", "Warri South West"] },
  { state: "Ebonyi", lga: ["Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi", "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo", "Izzi", "Ohaukwu", "Ohaozara", "Onicha"] },
  { state: "Edo", lga: ["Akoko-Edo", "Egor", "Esan Central", "Esan North-East", "Esan South-East", "Esan West", "Etsako Central", "Etsako East", "Etsako West", "Igueben", "Ikpoba-Okha", "Orhionmwon", "Oredo", "Ovia North-East", "Ovia South-West", "Owan East", "Owan West", "Uhunmwonde"] },
  { state: "Ekiti", lga: ["Ado-Ekiti", "Efon", "Ekiti East", "Ekiti South-West", "Ekiti West", "Emure", "Gbonyin", "Ido-Osi", "Ijero", "Ikere", "Ikole", "Ilejemeje", "Irepodun/Ifelodun", "Ise/Orun", "Moba", "Oye"] },
  { state: "Enugu", lga: ["Aninri", "Awgu", "Enugu East", "Enugu North", "Enugu South", "Ezeagu", "Igbo-Etiti", "Igbo-Eze North", "Igbo-Eze South", "Isi-Uzo", "Nkanu East", "Nkanu West", "Nsukka", "Oji-River", "Udenu", "Udi", "Uzo-Uwani"] },
  { state: "FCT", lga: ["Abaji", "Abuja Municipal", "Bwari", "Gwagwalada", "Kuje", "Kwali"] },
  { state: "Gombe", lga: ["Akko", "Balanga", "Billiri", "Dukku", "Funakaye", "Gombe", "Kaltungo", "Kwami", "Nafada", "Shongom", "Yamaltu/Deba"] },
  { state: "Imo", lga: ["Aboh Mbaise", "Ahiazu Mbaise", "Ehime Mbano", "Ezinihitte", "Ideato North", "Ideato South", "Ihitte/Uboma", "Ikeduru", "Isiala Mbano", "Isu", "Mbaitoli", "Ngor Okpala", "Njaba", "Nkwerre", "Nwangele", "Obowo", "Oguta", "Ohaji/Egbema", "Okigwe", "Onuimo", "Orlu", "Orsu", "Oru East", "Oru West", "Owerri Municipal", "Owerri North", "Owerri West"] },
  { state: "Jigawa", lga: ["Auyo", "Babura", "Biriniwa", "Birnin Kudu", "Buji", "Dutse", "Gagarawa", "Garki", "Gumel", "Guri", "Gwaram", "Gwiwa", "Hadejia", "Jahun", "Kafin Hausa", "Kaugama", "Kazaure", "Kiri Kasama", "Kiyawa", "Maigatari", "Malam Madori", "Miga", "Ringim", "Roni", "Sule Tankarkar", "Taura", "Yankwashi"] },
  { state: "Kaduna", lga: ["Birnin Gwari", "Chikun", "Giwa", "Igabi", "Ikara", "Jaba", "Jema'a", "Kachia", "Kaduna North", "Kaduna South", "Kagarko", "Kajuru", "Kaura", "Kauru", "Kubau", "Kudan", "Lere", "Makarfi", "Sabon Gari", "Sanga", "Soba", "Zangon Kataf", "Zaria"] },
  { state: "Kano", lga: ["Ajingi", "Albasu", "Bagwai", "Bebeji", "Bichi", "Bunkure", "Dala", "Dambatta", "Dawakin Kudu", "Dawakin Tofa", "Doguwa", "Fagge", "Gabasawa", "Garko", "Garun Mallam", "Gaya", "Gezawa", "Gwale", "Gwarzo", "Kabo", "Kano Municipal", "Karaye", "Kibiya", "Kiru", "Kumbotso", "Kunchi", "Kura", "Madobi", "Makoda", "Minjibir", "Nasarawa", "Rano", "Rimin Gado", "Rogo", "Shanono", "Sumaila", "Takai", "Tarauni", "Tofa", "Tsanyawa", "Tudun Wada", "Ungogo", "Warawa", "Wudil"] },
  { state: "Katsina", lga: ["Bakori", "Batagarawa", "Batsari", "Baure", "Bindawa", "Charanchi", "Dan Musa", "Dandume", "Danja", "Daura", "Dutsi", "Dutsin-Ma", "Faskari", "Funtua", "Ingawa", "Jibia", "Kafur", "Kaita", "Kankara", "Kankia", "Katsina", "Kurfi", "Kusada", "Mai'Adua", "Malumfashi", "Mani", "Mashi", "Matazu", "Musawa", "Rimi", "Sabuwa", "Safana", "Sandamu", "Zango"] },
  { state: "Kebbi", lga: ["Aleiro", "Arewa Dandi", "Argungu", "Augie", "Bagudo", "Birnin Kebbi", "Bunza", "Dandi", "Fakai", "Gwandu", "Jega", "Kalgo", "Koko/Besse", "Maiyama", "Ngaski", "Sakaba", "Shanga", "Suru", "Wasagu/Danko", "Yauri", "Zuru"] },
  { state: "Kogi", lga: ["Adavi", "Ajaokuta", "Ankpa", "Bassa", "Dekina", "Ibaji", "Idah", "Igalamela-Odolu", "Ijumu", "Kabba/Bunu", "Kogi", "Lokoja", "Mopa-Muro", "Ofu", "Ogori/Magongo", "Okehi", "Okene", "Olamaboro", "Omala", "Yagba East", "Yagba West"] },
  { state: "Kwara", lga: ["Asa", "Baruten", "Edu", "Ekiti", "Ifelodun", "Ilorin East", "Ilorin South", "Ilorin West", "Irepodun", "Isin", "Kaiama", "Moro", "Offa", "Oke-Ero", "Oyun", "Pategi"] },
  { state: "Lagos", lga: ["Agege", "Ajeromi-Ifelodun", "Alimosho", "Amuwo-Odofin", "Apapa", "Badagry", "Epe", "Eti-Osa", "Ibeju-Lekki", "Ifako-Ijaiye", "Ikeja", "Ikorodu", "Kosofe", "Lagos Island", "Lagos Mainland", "Mushin", "Ojo", "Oshodi-Isolo", "Shomolu", "Surulere"] },
  { state: "Nasarawa", lga: ["Akwanga", "Awe", "Doma", "Karu", "Keana", "Keffi", "Kokona", "Lafia", "Nasarawa", "Nasarawa Egon", "Obi", "Toto", "Wamba"] },
  { state: "Niger", lga: ["Agaie", "Agwara", "Bida", "Borgu", "Bosso", "Chanchaga", "Edati", "Gbako", "Gurara", "Katcha", "Kontagora", "Lapai", "Lavun", "Magama", "Mariga", "Mashegu", "Mokwa", "Moya", "Paikoro", "Rafi", "Rijau", "Shiroro", "Suleja", "Tafa", "Wushishi"] },
  { state: "Ogun", lga: ["Abeokuta North", "Abeokuta South", "Ado-Odo/Ota", "Yewa North", "Yewa South", "Ewekoro", "Ifo", "Ijebu East", "Ijebu North", "Ijebu North East", "Ijebu Ode", "Ikenne", "Imeko-Afon", "Ipokia", "Obafemi-Owode", "Odeda", "Odogbolu", "Ogun Waterside", "Remo North", "Shagamu"] },
  { state: "Ondo", lga: ["Akoko North-East", "Akoko North-West", "Akoko South-West", "Akoko South-East", "Akure North", "Akure South", "Ese-Odo", "Idanre", "Ifedore", "Ilaje", "Ile Oluji/Okeigbo", "Irele", "Odigbo", "Okitipupa", "Ondo East", "Ondo West", "Ose", "Owo"] },
  { state: "Osun", lga: ["Aiyedaade", "Aiyedire", "Atakunmosa East", "Atakunmosa West", "Boluwaduro", "Boripe", "Ede North", "Ede South", "Egbedore", "Ejigbo", "Ife Central", "Ife East", "Ife North", "Ife South", "Ifedayo", "Ifelodun", "Ila", "Ilesa East", "Ilesa West", "Irepodun", "Irewole", "Isokan", "Iwo", "Obokun", "Odo Otin", "Ola Oluwa", "Olorunda", "Oriade", "Orolu", "Osogbo"] },
  { state: "Oyo", lga: ["Afijio", "Akinyele", "Atiba", "Atisbo", "Egbeda", "Ibadan North", "Ibadan North-East", "Ibadan North-West", "Ibadan South-East", "Ibadan South-West", "Ibarapa Central", "Ibarapa East", "Ibarapa North", "Ido", "Irepo", "Iseyin", "Itesiwaju", "Iwajowa", "Kajola", "Lagelu", "Ogbomosho North", "Ogbomosho South", "Ogo Oluwa", "Olorunsogo", "Oluyole", "Ona Ara", "Orelope", "Ori Ire", "Oyo East", "Oyo West", "Saki East", "Saki West", "Surulere"] },
  { state: "Plateau", lga: ["Barkin Ladi", "Bassa", "Bokkos", "Jos East", "Jos North", "Jos South", "Kanam", "Kanke", "Langtang North", "Langtang South", "Mangu", "Mikang", "Pankshin", "Qua'an Pan", "Riyom", "Shendam", "Wase"] },
  { state: "Rivers", lga: ["Abua/Odual", "Ahoada East", "Ahoada West", "Akuku-Toru", "Andoni", "Asari-Toru", "Bonny", "Degema", "Eleme", "Emohua", "Etche", "Gokana", "Ikwerre", "Khana", "Obio/Akpor", "Ogba/Egbema/Ndoni", "Ogu/Bolo", "Okrika", "Omuma", "Opobo/Nkoro", "Oyigbo", "Port Harcourt", "Tai"] },
  { state: "Sokoto", lga: ["Binji", "Bodinga", "Dange Shuni", "Gada", "Goronyo", "Gudu", "Gwadabawa", "Illela", "Isa", "Kebbe", "Kware", "Rabah", "Sabon Birni", "Shagari", "Silame", "Sokoto North", "Sokoto South", "Tambuwal", "Tangaza", "Tureta", "Wamako", "Wurno", "Yabo"] },
  { state: "Taraba", lga: ["Ardo Kola", "Bali", "Donga", "Gashaka", "Gassol", "Ibi", "Jalingo", "Karim Lamido", "Kurmi", "Lau", "Sardauna", "Takum", "Ussa", "Wukari", "Yorro", "Zing"] },
  { state: "Yobe", lga: ["Bade", "Bursari", "Damaturu", "Fika", "Fune", "Geidam", "Gujba", "Gulani", "Jakusko", "Karasuwa", "Machina", "Nangere", "Nguru", "Potiskum", "Tarmuwa", "Yunusari", "Yusufari"] },
  { state: "Zamfara", lga: ["Anka", "Bakura", "Birnin Magaji/Kiyaw", "Bukkuyum", "Bungudu", "Gummi", "Gusau", "Kaura Namoda", "Maradun", "Maru", "Shinkafi", "Talata Mafara", "Tsafe", "Zurmi"] }
];

function isEmptyValue(inputValue) {
  return inputValue.trim().length === 0;
}

function isValidEmailAddress(emailAddressValue) {
  const emailAddressPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailAddressPattern.test(emailAddressValue);
}

function isValidPhoneNumber(phoneNumberValue) {
  const phoneNumberPattern = /^[0-9]{10,15}$/;
  return phoneNumberPattern.test(phoneNumberValue);
}

function isProfilePictureSizeValid(selectedFile) {
  const maximumFileSizeInBytes = 500 * 1024;
  return selectedFile.size <= maximumFileSizeInBytes;
}

function displayErrorMessage(errorMessageElement, errorMessageText) {
  errorMessageElement.textContent = errorMessageText;
}

function clearErrorMessage(errorMessageElement) {
  errorMessageElement.textContent = "";
}

function handleProfilePictureChange(changeEvent) {
  const selectedFile = changeEvent.target.files[0];
  const profilePicturePreviewContainerElement = document.getElementById("profilePicturePreviewContainer");
  const profilePicturePreviewImageElement = document.getElementById("profilePicturePreviewImage");

  if (!selectedFile) {
    profilePicturePreviewContainerElement.style.display = "none";
    profilePicturePreviewImageElement.src = "";
    return;
  }

  const fileReader = new FileReader();

  fileReader.onload = function (loadEvent) {
    profilePicturePreviewImageElement.src = loadEvent.target.result;
    profilePicturePreviewContainerElement.style.display = "block";
  };

  fileReader.readAsDataURL(selectedFile);
}

function populateStateOfOriginDropdown() {
  const stateOfOriginDropdownElement = document.getElementById("stateOfOrigin");

  nigerianStatesAndLgas.forEach(function (stateAndLgaObject) {
    const stateOptionElement = document.createElement("option");
    stateOptionElement.value = stateAndLgaObject.state;
    stateOptionElement.textContent = stateAndLgaObject.state;
    stateOfOriginDropdownElement.appendChild(stateOptionElement);
  });
}

function populateLocalGovernmentAreaDropdown(selectedStateName) {
  const localGovernmentAreaDropdownElement = document.getElementById("localGovernmentArea");

  localGovernmentAreaDropdownElement.innerHTML = '<option value="">-- Select LGA --</option>';

  const matchingStateObject = nigerianStatesAndLgas.find(function (stateAndLgaObject) {
    return stateAndLgaObject.state === selectedStateName;
  });

  if (!matchingStateObject) {
    localGovernmentAreaDropdownElement.disabled = true;
    return;
  }

  matchingStateObject.lga.forEach(function (localGovernmentAreaName) {
    const lgaOptionElement = document.createElement("option");
    lgaOptionElement.value = localGovernmentAreaName;
    lgaOptionElement.textContent = localGovernmentAreaName;
    localGovernmentAreaDropdownElement.appendChild(lgaOptionElement);
  });

  localGovernmentAreaDropdownElement.disabled = false;
}

function handleStateOfOriginChange(changeEvent) {
  populateLocalGovernmentAreaDropdown(changeEvent.target.value);
}

function handleLoginFormSubmission(submitEvent) {
  submitEvent.preventDefault();

  const usernameInputElement = document.getElementById("username");
  const passwordInputElement = document.getElementById("password");
  const loginErrorMessageElement = document.getElementById("loginErrorMessage");

  clearErrorMessage(loginErrorMessageElement);

  if (isEmptyValue(usernameInputElement.value)) {
    displayErrorMessage(loginErrorMessageElement, "Username is required");
    return;
  }

  if (isEmptyValue(passwordInputElement.value)) {
    displayErrorMessage(loginErrorMessageElement, "Password is required");
    return;
  }

  alert("Login successful");
  submitEvent.target.reset();
}

function handleRegistrationFormSubmission(submitEvent) {
  submitEvent.preventDefault();

  const surnameInputElement = document.getElementById("surname");
  const othernamesInputElement = document.getElementById("othernames");
  const emailInputElement = document.getElementById("email");
  const maleSexRadioElement = document.getElementById("sexMale");
  const femaleSexRadioElement = document.getElementById("sexFemale");
  const phoneNumberInputElement = document.getElementById("phoneNumber");
  const registrationNumberInputElement = document.getElementById("registrationNumber");
  const dateOfBirthInputElement = document.getElementById("dateOfBirth");
  const stateOfOriginInputElement = document.getElementById("stateOfOrigin");
  const nationalityInputElement = document.getElementById("nationality");
  const localGovernmentAreaInputElement = document.getElementById("localGovernmentArea");
  const profilePictureInputElement = document.getElementById("profilePicture");
  const registrationErrorMessageElement = document.getElementById("registrationErrorMessage");

  clearErrorMessage(registrationErrorMessageElement);

  if (isEmptyValue(surnameInputElement.value)) {
    displayErrorMessage(registrationErrorMessageElement, "Surname is required");
    return;
  }

  if (isEmptyValue(othernamesInputElement.value)) {
    displayErrorMessage(registrationErrorMessageElement, "Other names are required");
    return;
  }

  if (isEmptyValue(emailInputElement.value) || !isValidEmailAddress(emailInputElement.value)) {
    displayErrorMessage(registrationErrorMessageElement, "A valid email address is required");
    return;
  }

  if (!maleSexRadioElement.checked && !femaleSexRadioElement.checked) {
    displayErrorMessage(registrationErrorMessageElement, "Sex is required");
    return;
  }

  if (isEmptyValue(phoneNumberInputElement.value) || !isValidPhoneNumber(phoneNumberInputElement.value)) {
    displayErrorMessage(registrationErrorMessageElement, "A valid phone number is required (ranging between 10 - 15 digits)");
    return;
  }

  if (isEmptyValue(registrationNumberInputElement.value)) {
    displayErrorMessage(registrationErrorMessageElement, "Registration number is required");
    return;
  }

  if (isEmptyValue(dateOfBirthInputElement.value)) {
    displayErrorMessage(registrationErrorMessageElement, "Date of birth is required");
    return;
  }

  if (isEmptyValue(stateOfOriginInputElement.value)) {
    displayErrorMessage(registrationErrorMessageElement, "State of origin is required");
    return;
  }

  if (isEmptyValue(nationalityInputElement.value)) {
    displayErrorMessage(registrationErrorMessageElement, "Nationality is required");
    return;
  }

  if (isEmptyValue(localGovernmentAreaInputElement.value)) {
    displayErrorMessage(registrationErrorMessageElement, "Local government area is required");
    return;
  }

  if (profilePictureInputElement.files.length === 0) {
    displayErrorMessage(registrationErrorMessageElement, "Profile picture is required");
    return;
  }

  const selectedProfilePictureFile = profilePictureInputElement.files[0];

  if (!isProfilePictureSizeValid(selectedProfilePictureFile)) {
    displayErrorMessage(registrationErrorMessageElement, "Profile picture must not exceed 500kb");
    return;
  }

  alert("Registration successful");
  submitEvent.target.reset();
  localGovernmentAreaInputElement.disabled = true;

  const profilePicturePreviewContainerElement = document.getElementById("profilePicturePreviewContainer");
  const profilePicturePreviewImageElement = document.getElementById("profilePicturePreviewImage");
  profilePicturePreviewContainerElement.style.display = "none";
  profilePicturePreviewImageElement.src = "";
}

const loginFormElement = document.getElementById("loginForm");
if (loginFormElement) {
  loginFormElement.addEventListener("submit", handleLoginFormSubmission);
}

const registrationFormElement = document.getElementById("registrationForm");
if (registrationFormElement) {
  registrationFormElement.addEventListener("submit", handleRegistrationFormSubmission);
}

const stateOfOriginDropdownElement = document.getElementById("stateOfOrigin");
if (stateOfOriginDropdownElement) {
  populateStateOfOriginDropdown();
  stateOfOriginDropdownElement.addEventListener("change", handleStateOfOriginChange);
}

const profilePictureInputElement = document.getElementById("profilePicture");
if (profilePictureInputElement) {
  profilePictureInputElement.addEventListener("change", handleProfilePictureChange);
}