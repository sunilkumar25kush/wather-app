// ===== Configuration =====
const API_KEY = '1af5424be20bbea7eaa8b459a9bb6a91'; // Replace with your OpenWeatherMap API key
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// ===== Indian Cities Data =====
const indianCities = [
    // Major Metropolitan Cities
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Pune', 'Jaipur', 'Surat',
    'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara',
    
    // State Capitals and Major Cities
    'Agra', 'Ludhiana', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivali', 'Vasai-Virar', 'Varanasi', 'Srinagar',
    'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai', 'Allahabad', 'Ranchi', 'Howrah', 'Coimbatore', 'Jabalpur', 'Gwalior',
    'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur', 'Kota', 'Guwahati', 'Chandigarh', 'Solapur', 'Hubli-Dharwad', 'Mysore',
    'Tiruchirappalli', 'Bareilly', 'Aligarh', 'Tiruppur', 'Moradabad', 'Jalandhar', 'Bhubaneswar', 'Salem', 'Warangal', 'Mira-Bhayandar',
    'Thiruvananthapuram', 'Bhiwandi', 'Saharanpur', 'Guntur', 'Amravati', 'Bikaner', 'Noida', 'Jamshedpur', 'Bhilai', 'Cuttack',
    'Firozabad', 'Kochi', 'Bhavnagar', 'Dehradun', 'Durgapur', 'Asansol', 'Nanded', 'Kolhapur', 'Ajmer', 'Gulbarga',
    'Jamnagar', 'Ujjain', 'Loni', 'Siliguri', 'Jhansi', 'Ulhasnagar', 'Nellore', 'Jammu', 'Sangli-Miraj', 'Belgaum',
    'Mangalore', 'Ambattur', 'Tirunelveli', 'Malegaon', 'Gaya', 'Jalgaon', 'Udaipur', 'Maheshtala', 'Davanagere', 'Kozhikode',
    
    // Tier 2 and Tier 3 Cities
    'Akola', 'Kurnool', 'Rajahmundry', 'Bokaro', 'South Dumdum', 'Bellary', 'Patiala', 'Gopalpur', 'Agartala', 'Bhagalpur',
    'Muzaffarnagar', 'Bhatpara', 'Panihati', 'Latur', 'Dhule', 'Rohtak', 'Korba', 'Bhilwara', 'Berhampur', 'Muzaffarpur',
    'Ahmednagar', 'Mathura', 'Kollam', 'Avadi', 'Kadapa', 'Kamarhati', 'Sambalpur', 'Bilaspur', 'Shahjahanpur', 'Satara',
    'Bijapur', 'Rampur', 'Shivamogga', 'Chandrapur', 'Junagadh', 'Thrissur', 'Alwar', 'Bardhaman', 'Kulti', 'Kakinada',
    'Nizamabad', 'Parbhani', 'Tumkur', 'Khammam', 'Ozhukarai', 'Bihar Sharif', 'Panipat', 'Darbhanga', 'Bally', 'Aizawl',
    'Dewas', 'Ichalkaranji', 'Karnal', 'Bathinda', 'Jalna', 'Eluru', 'Kirari Suleman Nagar', 'Barasat', 'Purnia', 'Satna',
    'Mau', 'Sonipat', 'Farrukhabad', 'Sagar', 'Rourkela', 'Durg', 'Imphal', 'Ratlam', 'Hapur', 'Arrah',
    'Karimnagar', 'Anantapur', 'Etawah', 'Ambernath', 'North Dumdum', 'Bharatpur', 'Begusarai', 'New Delhi', 'Gandhidham', 'Baranagar',
    'Tiruvottiyur', 'Puducherry', 'Sikar', 'Thoothukudi', 'Raurkela Industrial Township', 'Nagercoil', 'Thanjavur', 'Murwara', 'Naihati', 'Sambhal',
    'Nadiad', 'Yamunanagar', 'English Bazar', 'Eluru', 'Munger', 'Panchkula', 'Raayachuru', 'Panvel', 'Deoghar', 'Ongole',
    
    // Small Cities and Towns - North India
    'Haldwani', 'Katni', 'Mahbubnagar', 'Raiganj', 'Sitapur', 'Hindupur', 'Santipur', 'Ballia', 'Unnao', 'Rae Bareli',
    'Hathras', 'Banda', 'Pilibhit', 'Barabanki', 'Khurja', 'Gonda', 'Mainpuri', 'Lalitpur', 'Bijnor', 'Orai',
    'Bahraich', 'Physulabada', 'Khora', 'Bhusawal', 'Serampore', 'Ahmadpur', 'Habra', 'Bhadrak', 'Kharagpur', 'Sonipat',
    'Proddatur', 'Hindupur', 'Bhimavaram', 'Kumbakonam', 'Dehri', 'Madanapalle', 'Siwan', 'Bettiah', 'Guntakal', 'Srikakulam',
    'Motihari', 'Dharmavaram', 'Gudivada', 'Narasaraopet', 'Bagaha', 'Miryalaguda', 'Tadipatri', 'Kishanganj', 'Karaikudi', 'Suryapet',
    
    // Small Cities and Towns - South India
    'Tirupati', 'Moradabad', 'Tiruppur', 'Vellore', 'Erode', 'Dindigul', 'Cuddalore', 'Kancheepuram', 'Tiruvannamalai', 'Pollachi',
    'Rajapalayam', 'Sivakasi', 'Pudukkottai', 'Neyveli', 'Nagapattinam', 'Viluppuram', 'Tiruchengode', 'Vaniyambadi', 'Theni', 'Arakkonam',
    'Kumarapalayam', 'Virudhunagar', 'Aruppukkottai', 'Coonoor', 'Udhagamandalam', 'Kanyakumari', 'Palani', 'Tenkasi', 'Tirukalukundram', 'Srivilliputhur',
    'Hosur', 'Udupi', 'Chitradurga', 'Hassan', 'Mandya', 'Chikmagalur', 'Bagalkot', 'Gadag', 'Raichur', 'Koppal',
    'Bidar', 'Karwar', 'Bhadravati', 'Ranibennur', 'Sirsi', 'Puttur', 'Kundapura', 'Sullia', 'Madikeri', 'Kushalnagar',
    'Kannur', 'Palakkad', 'Alappuzha', 'Malappuram', 'Thrissur', 'Kottayam', 'Kasaragod', 'Thalassery', 'Vatakara', 'Ponnani',
    'Tirur', 'Manjeri', 'Changanassery', 'Muvattupuzha', 'Perinthalmanna', 'Cherthala', 'Kanhangad', 'Nilambur', 'Thrippunithura', 'Kayamkulam',
    'Kalamassery', 'Attingal', 'Nedumangad', 'Adoor', 'Pandalam', 'Pathanamthitta', 'Perumbavoor', 'Ottappalam', 'Koyilandy', 'Paravur',
    
    // Small Cities and Towns - West India
    'Gandhidham', 'Anand', 'Morbi', 'Mahesana', 'Bharuch', 'Vapi', 'Navsari', 'Veraval', 'Porbandar', 'Godhra',
    'Botad', 'Amreli', 'Deesa', 'Jetpur', 'Junagadh', 'Gondal', 'Bhuj', 'Dahod', 'Palanpur', 'Patan',
    'Surendranagar', 'Khambhat', 'Wadhwan', 'Vyara', 'Modasa', 'Visnagar', 'Himatnagar', 'Kadi', 'Viramgam', 'Dholka',
    'Wardha', 'Yavatmal', 'Achalpur', 'Osmanabad', 'Nandurbar', 'Beed', 'Satara', 'Ratnagiri', 'Sindhudurg', 'Palghar',
    'Ambajogai', 'Washim', 'Hingoli', 'Jalgaon', 'Amalner', 'Bhusawal', 'Chalisgaon', 'Raver', 'Shirpur', 'Kopargaon',
    'Sangamner', 'Ahmednagar', 'Shrirampur', 'Parli', 'Dhule', 'Sindkheda', 'Shirdi', 'Manmad', 'Shahada', 'Nandgaon',
    
    // Small Cities and Towns - East India
    'Asansol', 'Durgapur', 'Siliguri', 'Bardhaman', 'Malda', 'Baharampur', 'Raiganj', 'Balurghat', 'Jalpaiguri', 'Cooch Behar',
    'Alipurduar', 'Darjeeling', 'Haldia', 'Medinipur', 'Bankura', 'Purulia', 'Krishnanagar', 'Ranaghat', 'Nabadwip', 'Tamluk',
    'Contai', 'Ghatal', 'Kharagpur', 'Jhargram', 'Bishnupur', 'Bangaon', 'Basirhat', 'Diamond Harbour', 'Kulti', 'Barjora',
    'Bolpur', 'Santiniketan', 'Suri', 'Rampurhat', 'Mayapur', 'Tehatta', 'Kalyani', 'Chakdaha', 'Haringhata', 'Bongaon',
    'Jamshedpur', 'Dhanbad', 'Ranchi', 'Bokaro', 'Deoghar', 'Phusro', 'Hazaribagh', 'Giridih', 'Ramgarh', 'Medininagar',
    'Chirkunda', 'Jhumri Telaiya', 'Chaibasa', 'Dumka', 'Godda', 'Sahibganj', 'Pakur', 'Jamtara', 'Koderma', 'Latehar',
    
    // Small Cities and Towns - Central India
    'Raipur', 'Bilaspur', 'Korba', 'Durg', 'Bhilai', 'Rajnandgaon', 'Raigarh', 'Jagdalpur', 'Ambikapur', 'Dhamtari',
    'Mahasamund', 'Kanker', 'Bemetara', 'Balod', 'Mungeli', 'Gariaband', 'Janjgir', 'Champa', 'Bhatapara', 'Kawardha',
    'Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Satna', 'Dewas', 'Ratlam', 'Rewa',
    'Murwara', 'Singrauli', 'Burhanpur', 'Khandwa', 'Bhind', 'Morena', 'Chhindwara', 'Guna', 'Shivpuri', 'Vidisha',
    'Chhatarpur', 'Damoh', 'Mandsaur', 'Khargone', 'Neemuch', 'Pithampur', 'Narmadapuram', 'Itarsi', 'Sehore', 'Betul',
    'Seoni', 'Datia', 'Nagda', 'Dhar', 'Tikamgarh', 'Hoshangabad', 'Narsinghpur', 'Sendhwa', 'Barwani', 'Maihar',
    
    // Small Cities and Towns - Northeast India
    'Shillong', 'Imphal', 'Aizawl', 'Agartala', 'Kohima', 'Itanagar', 'Gangtok', 'Dimapur', 'Silchar', 'Tinsukia',
    'Jorhat', 'Dibrugarh', 'Nagaon', 'Tezpur', 'Bongaigaon', 'Dhubri', 'Diphu', 'Goalpara', 'Golaghat', 'Haflong',
    'Hailakandi', 'Hojai', 'Kokrajhar', 'Lakhimpur', 'Mangaldoi', 'Mariani', 'Morigaon', 'Nalbari', 'Namrup', 'North Lakhimpur',
    'Rangia', 'Sibsagar', 'Sivasagar', 'Sonitpur', 'Udalguri', 'Barpeta', 'Biswanath Chariali', 'Churachandpur', 'Senapati', 'Ukhrul',
    'Bishnupur', 'Thoubal', 'Jiribam', 'Kakching', 'Moreh', 'Champhai', 'Kolasib', 'Lawngtlai', 'Lunglei', 'Mamit',
    'Saiha', 'Serchhip', 'Dharmanagar', 'Kailasahar', 'Kamalpur', 'Khowai', 'Kumarghat', 'Sabroom', 'Udaipur', 'Belonia',
    
    // Small Cities and Towns - Rajasthan
    'Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Ajmer', 'Udaipur', 'Bhilwara', 'Alwar', 'Bharatpur', 'Pali',
    'Barmer', 'Sikar', 'Tonk', 'Hanumangarh', 'Kishangarh', 'Beawar', 'Chittorgarh', 'Jhunjhunu', 'Ganganagar', 'Sawai Madhopur',
    'Churu', 'Jhalawar', 'Baran', 'Bundi', 'Dungarpur', 'Banswara', 'Pratapgarh', 'Rajsamand', 'Sirohi', 'Jalore',
    'Nagaur', 'Dausa', 'Dholpur', 'Karauli', 'Mount Abu', 'Pushkar', 'Nathdwara', 'Makrana', 'Merta', 'Nokha',
    'Sujangarh', 'Sardarshahar', 'Taranagar', 'Fatehpur', 'Lachhmangarh', 'Shahpura', 'Nimbahera', 'Mangrol', 'Begun', 'Kekri',
    
    // Small Cities and Towns - Punjab & Haryana
    'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali', 'Pathankot', 'Hoshiarpur', 'Batala', 'Moga',
    'Abohar', 'Malerkotla', 'Khanna', 'Phagwara', 'Muktsar', 'Barnala', 'Rajpura', 'Firozpur', 'Kapurthala', 'Faridkot',
    'Sunam', 'Morinda', 'Gurdaspur', 'Kharar', 'Gobindgarh', 'Mansa', 'Malout', 'Nabha', 'Tarn Taran', 'Jagraon',
    'Fazilka', 'Zira', 'Rampura Phul', 'Samana', 'Dharamkot', 'Faridkot', 'Garhshankar', 'Fatehgarh Sahib', 'Rupnagar', 'Sangrur',
    'Chandigarh', 'Faridabad', 'Gurgaon', 'Panipat', 'Ambala', 'Yamunanagar', 'Rohtak', 'Hisar', 'Karnal', 'Sonipat',
    'Panchkula', 'Bhiwani', 'Sirsa', 'Bahadurgarh', 'Jind', 'Thanesar', 'Kaithal', 'Rewari', 'Palwal', 'Hansi',
    'Narnaul', 'Fatehabad', 'Gohana', 'Tohana', 'Narwana', 'Mandi Dabwali', 'Charkhi Dadri', 'Shahabad', 'Pehowa', 'Samalkha',
    'Pinjore', 'Jagadhri', 'Assandh', 'Ratia', 'Kalanaur', 'Kosli', 'Mahendragarh', 'Ateli', 'Nuh', 'Hodal',
    
    // Small Cities and Towns - Uttar Pradesh
    'Noida', 'Ghaziabad', 'Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Meerut', 'Allahabad', 'Bareilly', 'Aligarh',
    'Moradabad', 'Saharanpur', 'Gorakhpur', 'Faizabad', 'Firozabad', 'Jhansi', 'Muzaffarnagar', 'Mathura', 'Rampur', 'Shahjahanpur',
    'Farrukhabad', 'Maunath Bhanjan', 'Hapur', 'Etawah', 'Mirzapur', 'Bulandshahr', 'Sambhal', 'Amroha', 'Hardoi', 'Fatehpur',
    'Raebareli', 'Orai', 'Sitapur', 'Bahraich', 'Modinagar', 'Unnao', 'Jaunpur', 'Lakhimpur', 'Hathras', 'Banda',
    'Pilibhit', 'Barabanki', 'Khurja', 'Gonda', 'Mainpuri', 'Lalitpur', 'Etah', 'Deoria', 'Ujhani', 'Ghazipur',
    'Sultanpur', 'Azamgarh', 'Bijnor', 'Sahaswan', 'Basti', 'Chandausi', 'Akbarpur', 'Ballia', 'Tanda', 'Greater Noida',
    'Shikohabad', 'Shamli', 'Awagarh', 'Kasganj', 'Budaun', 'Hapur', 'Khurja', 'Vrindavan', 'Loni', 'Pilkhuwa',
    
    // Small Cities and Towns - Himachal Pradesh & Uttarakhand
    'Shimla', 'Manali', 'Dharamshala', 'Dharamsala', 'Solan', 'Mandi', 'Palampur', 'Kullu', 'Hamirpur', 'Una', 'Kangra',
    'Nahan', 'Chamba', 'Bilaspur', 'Sundarnagar', 'Baddi', 'Parwanoo', 'Nalagarh', 'Kasauli', 'Dalhousie', 'Khajjiar',
    'McLeod Ganj', 'Baijnath', 'Jogindernagar', 'Rohru', 'Rampur', 'Kinnaur', 'Keylong', 'Tabo', 'Sarahan', 'Kalpa',
    'Dehradun', 'Haridwar', 'Rishikesh', 'Roorkee', 'Haldwani', 'Rudrapur', 'Kashipur', 'Nainital', 'Mussoorie', 'Almora',
    'Pithoragarh', 'Pauri', 'Tehri', 'Chamoli', 'Uttarkashi', 'Bageshwar', 'Champawat', 'Rudraprayag', 'Kotdwar', 'Tanakpur',
    'Jaspur', 'Kichha', 'Sitarganj', 'Ramnagar', 'Ranikhet', 'Mukteshwar', 'Bhimtal', 'Kausani', 'Lansdowne', 'Auli',
    
    // Small Cities and Towns - Odisha
    'Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur', 'Puri', 'Balasore', 'Bhadrak', 'Baripada', 'Jharsuguda',
    'Jeypore', 'Rayagada', 'Bargarh', 'Bhawanipatna', 'Angul', 'Dhenkanal', 'Kendrapara', 'Jajpur', 'Jagatsinghpur', 'Paradip',
    'Balangir', 'Nabarangpur', 'Sundargarh', 'Koraput', 'Phulbani', 'Boudh', 'Sonepur', 'Konark', 'Gopalpur', 'Chandipur',
    'Talcher', 'Barbil', 'Rajgangpur', 'Panposh', 'Titlagarh', 'Banki', 'Athagarh', 'Banpur', 'Nayagarh', 'Soro',
    
    // Small Cities and Towns - Andhra Pradesh & Telangana
    'Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Tirupati', 'Kakinada', 'Rajahmundry', 'Kadapa', 'Anantapur', 'Kurnool',
    'Eluru', 'Ongole', 'Nandyal', 'Machilipatnam', 'Adoni', 'Tenali', 'Proddatur', 'Chittoor', 'Hindupur', 'Bhimavaram',
    'Srikakulam', 'Vizianagaram', 'Tadepalligudem', 'Kavali', 'Chirala', 'Amaravati', 'Narasaraopet', 'Sattenapalle', 'Gudivada', 'Gudur',
    'Dharmavaram', 'Guntakal', 'Madanapalle', 'Samalkot', 'Pithapuram', 'Palakollu', 'Bapatla', 'Vinukonda', 'Markapur', 'Repalle',
    'Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Ramagundam', 'Mahbubnagar', 'Nalgonda', 'Adilabad', 'Suryapet',
    'Miryalaguda', 'Jagtial', 'Mancherial', 'Nirmal', 'Kamareddy', 'Nagarkurnool', 'Siddipet', 'Sangareddy', 'Vikarabad', 'Gadwal',
    'Wanaparthy', 'Narayanpet', 'Medak', 'Sircilla', 'Peddapalli', 'Jangaon', 'Bhupalpally', 'Mulugu', 'Bhadradri', 'Kothagudem',
    
    // Small Cities and Towns - Karnataka
    'Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum', 'Gulbarga', 'Davanagere', 'Bellary', 'Bijapur', 'Shimoga',
    'Tumkur', 'Raichur', 'Bidar', 'Hospet', 'Hassan', 'Gadag', 'Udupi', 'Chikmagalur', 'Karwar', 'Mandya',
    'Bagalkot', 'Chitradurga', 'Koppal', 'Haveri', 'Bhadravati', 'Kolar', 'Ranibennur', 'Sirsi', 'Puttur', 'Kundapura',
    'Madhugiri', 'Channapatna', 'Sira', 'Srinivaspur', 'Pavagada', 'Mulbagal', 'Ramanagara', 'Sidlaghatta', 'Gauribidanur', 'Doddaballapur',
    'Bhatkal', 'Sullia', 'Puttur', 'Manipal', 'Anekal', 'Madikeri', 'Kushalnagar', 'Honavar', 'Sirsi', 'Kumta',
    
    // Kashmir Valley and Union Territories
    'Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Sopore', 'Kupwara', 'Pulwama', 'Bandipore', 'Ganderbal', 'Budgam',
    'Awantipora', 'Pampore', 'Bijbehara', 'Pahalgam', 'Gulmarg', 'Kargil', 'Leh', 'Udhampur', 'Kathua', 'Rajouri',
    'Poonch', 'Doda', 'Kishtwar', 'Ramban', 'Reasi', 'Samba', 'Akhnoor', 'Hiranagar', 'Billawar', 'Basholi',
    'Lakshadweep', 'Kavaratti', 'Agatti', 'Amini', 'Andrott', 'Port Blair', 'Diglipur', 'Rangat', 'Car Nicobar', 'Mayabunder',
    'Puducherry', 'Karaikal', 'Mahe', 'Yanam', 'Silvassa', 'Daman', 'Diu', 'Dadra', 'Nagar Haveli'
];

// ===== DOM Elements =====
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const unitToggle = document.getElementById('unit-toggle');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');
const weatherCard = document.getElementById('weather-card');

// Weather data elements
const cityName = document.getElementById('city-name');
const dateTime = document.getElementById('date-time');
const weatherIcon = document.getElementById('weather-icon');
const tempValue = document.getElementById('temp-value');
const tempUnit = document.getElementById('temp-unit');
const weatherDescription = document.getElementById('weather-description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const feelsLike = document.getElementById('feels-like');

// ===== State =====
let currentWeatherData = null;
let isCelsius = true;

// ===== Event Listeners =====
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});
unitToggle.addEventListener('click', toggleTemperatureUnit);

// ===== Initialize App =====
window.addEventListener('DOMContentLoaded', () => {
    // Populate Indian cities datalist
    populateIndianCitiesDatalist();
    
    const lastCity = loadFromLocalStorage();
    if (lastCity) {
        cityInput.value = lastCity;
        fetchWeatherData(lastCity);
    }
    updateDateTime();
    setInterval(updateDateTime, 60000); // Update every minute
});

// ===== Populate Indian Cities =====
/**
 * Populate datalist with Indian cities for autocomplete
 */
function populateIndianCitiesDatalist() {
    const datalist = document.getElementById('indian-cities');
    
    // Sort cities alphabetically
    const sortedCities = [...indianCities].sort();
    
    // Add each city as an option
    sortedCities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        datalist.appendChild(option);
    });
}

// ===== Main Functions =====

/**
 * Handle search button click
 */
function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    fetchWeatherData(city);
}

/**
 * Fetch weather data from OpenWeatherMap API
 * @param {string} city - City name to search
 */
async function fetchWeatherData(city) {
    try {
        showLoading();
        hideError();
        hideWeatherCard();
        
        const url = `${API_BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your configuration.');
            } else {
                throw new Error('Unable to fetch weather data. Please try again later.');
            }
        }
        
        const data = await response.json();
        currentWeatherData = data;
        
        displayWeatherData(data);
        saveToLocalStorage(city);
        updateBackground(data.weather[0].main.toLowerCase());
        
    } catch (error) {
        console.error('Error fetching weather data:', error);
        showError(error.message || 'An error occurred while fetching weather data');
    } finally {
        hideLoading();
    }
}

/**
 * Display weather data on the page
 * @param {Object} data - Weather data from API
 */
function displayWeatherData(data) {
    // City name and country
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    
    // Temperature
    const temp = isCelsius ? data.main.temp : celsiusToFahrenheit(data.main.temp);
    tempValue.textContent = Math.round(temp);
    tempUnit.textContent = isCelsius ? '°C' : '°F';
    
    // Weather description and icon
    weatherDescription.textContent = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    
    // Humidity
    humidity.textContent = `${data.main.humidity}%`;
    
    // Wind speed
    windSpeed.textContent = `${data.wind.speed} m/s`;
    
    // Feels like
    const feelsLikeTemp = isCelsius ? data.main.feels_like : celsiusToFahrenheit(data.main.feels_like);
    feelsLike.textContent = `${Math.round(feelsLikeTemp)}${isCelsius ? '°C' : '°F'}`;
    
    // Update date/time
    updateDateTime();
    
    // Show weather card
    showWeatherCard();
}

/**
 * Toggle between Celsius and Fahrenheit
 */
function toggleTemperatureUnit() {
    if (!currentWeatherData) return;
    
    isCelsius = !isCelsius;
    displayWeatherData(currentWeatherData);
}

/**
 * Convert Celsius to Fahrenheit
 * @param {number} celsius - Temperature in Celsius
 * @returns {number} Temperature in Fahrenheit
 */
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

/**
 * Update background based on weather condition
 * @param {string} condition - Weather condition (clear, clouds, rain, etc.)
 */
function updateBackground(condition) {
    const body = document.body;
    
    // Remove all weather classes
    body.classList.remove('clear', 'clouds', 'rain', 'drizzle', 'snow', 'thunderstorm', 'mist', 'fog', 'haze');
    
    // Add appropriate class
    body.classList.add(condition);
}

/**
 * Update current date and time
 */
function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    dateTime.textContent = now.toLocaleDateString('en-US', options);
}

// ===== UI State Functions =====

/**
 * Show loading state
 */
function showLoading() {
    loading.classList.remove('hidden');
}

/**
 * Hide loading state
 */
function hideLoading() {
    loading.classList.add('hidden');
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideError();
    }, 5000);
}

/**
 * Hide error message
 */
function hideError() {
    errorMessage.classList.add('hidden');
}

/**
 * Show weather card
 */
function showWeatherCard() {
    weatherCard.classList.remove('hidden');
}

/**
 * Hide weather card
 */
function hideWeatherCard() {
    weatherCard.classList.add('hidden');
}

// ===== LocalStorage Functions =====

/**
 * Save city to localStorage
 * @param {string} city - City name to save
 */
function saveToLocalStorage(city) {
    try {
        localStorage.setItem('lastSearchedCity', city);
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

/**
 * Load last searched city from localStorage
 * @returns {string|null} Last searched city or null
 */
function loadFromLocalStorage() {
    try {
        return localStorage.getItem('lastSearchedCity');
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return null;
    }
}
