# Weather Application

A beautiful, responsive weather application that provides real-time weather information for any city worldwide using the OpenWeatherMap API.

## Features

✅ **Real-time Weather Data** - Get current weather information for any city  
✅ **Responsive Design** - Works perfectly on mobile and desktop  
✅ **Temperature Toggle** - Switch between Celsius and Fahrenheit  
✅ **Dynamic Backgrounds** - Background changes based on weather conditions  
✅ **LocalStorage Support** - Remembers your last searched city  
✅ **Error Handling** - Clear error messages for invalid inputs  
✅ **Loading States** - Visual feedback during API calls  
✅ **Premium UI** - Glassmorphism design with smooth animations

## Setup Instructions

### 1. Get Your API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to "API keys" section
4. Copy your API key

### 2. Configure the Application

Open `script.js` and replace `YOUR_API_KEY_HERE` with your actual API key:

```javascript
const API_KEY = 'your_actual_api_key_here';
```

### 3. Run the Application

Simply open `index.html` in your web browser, or use a local server:

**Using Python:**
```bash
python -m http.server 8000
```

**Using Node.js (http-server):**
```bash
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## Usage

1. Enter a city name in the search box
2. Click "Search" or press Enter
3. View real-time weather information
4. Toggle between °C and °F using the unit toggle button
5. Watch the background change based on weather conditions

## Weather Data Displayed

- **City Name & Country**
- **Current Temperature**
- **Weather Condition** (Clear, Clouds, Rain, etc.)
- **Weather Icon**
- **Humidity Percentage**
- **Wind Speed**
- **Feels Like Temperature**

## Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with glassmorphism
- **Vanilla JavaScript** - No frameworks or libraries
- **OpenWeatherMap API** - Real-time weather data
- **LocalStorage API** - Data persistence

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

This application can be easily deployed to:

- **Vercel** - Simply drag and drop the folder
- **Netlify** - Connect your Git repository or drag and drop
- **GitHub Pages** - Push to a repository and enable GitHub Pages

## Error Handling

The application handles various error scenarios:

- Empty input validation
- Invalid city names (404 errors)
- Network errors
- API authentication errors
- General API failures

## License

Free to use for personal and commercial projects.

## Credits

Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
