# 🐄 BPA Cattle Breed Identifier - Rashtriya Gokul Mission

**Government of India | Ministry of Fisheries, Animal Husbandry and Dairying**

An AI-powered decision support system for Field Level Workers (FLWs) under the Bharat Pashudhan App (BPA) to accurately identify cattle and buffalo breeds, reducing manual classification errors and improving data integrity for the Rashtriya Gokul Mission.

## Project Overview

This system addresses the critical challenge of breed misclassification in the Bharat Pashudhan App, where incorrect identification by Field Level Workers significantly affects data integrity for research, policy planning, and genetic improvement programs.

### Problem Statement

- **Manual Errors**: FLWs struggle with accurate breed identification despite training
- **Data Integrity**: Misclassification compromises research and policy effectiveness
- **Diversity Challenge**: India's vast array of indigenous and crossbred cattle/buffalo varieties
- **Field Conditions**: Varying environmental backgrounds, lighting, and animal poses

### Solution Impact

- **Standardized Classification**: AI-driven breed identification reduces human error
- **BPA Integration**: Seamless integration with existing government systems
- **Decision Support**: Real-time validation and correction of breed entries
- **Data Quality**: Improved reliability for genetic improvement and nutrition planning

## Features

- **AI-Powered Recognition**: Uses advanced AI for accurate Indian breed identification
- **Indigenous Breed Focus**: Specialized database of Indian cattle and buffalo breeds including:
  - **Cattle**: Gir, Sahiwal, Red Sindhi, Tharparkar, Hariana, Ongole, and crossbreds
  - **Buffalo**: Murrah, Mehsana, Jaffarabadi, Surti, Nagpuri, and regional varieties
- **BPA Integration Ready**: Designed for seamless integration with Bharat Pashudhan App
- **Field-Optimized**: Handles diverse environmental conditions and lighting
- **Decision Support**: Provides confidence scoring and alternative breed suggestions
- **FLW-Friendly**: Simple interface designed for field personnel with minimal training
- **Comprehensive Analysis**: 
  - Physical characteristics (coat, body size, hump presence)
  - Breed classification (Indigenous/Crossbred/Non-descript)
  - Climate adaptation indicators
  - Breeding recommendations
  - BPA registration guidance
- **Government Compliant**: Follows official classification standards
- **Mobile Responsive**: Works on smartphones and tablets for field use

## Setup Instructions

### 1. System Requirements

- **Web Browser**: Chrome, Firefox, Safari, or Edge
- **Internet Connection**: Required for AI processing
- **Device**: Desktop, tablet, or smartphone
- **Image Capture**: Camera or file upload capability

### 2. API Configuration

The system is pre-configured with AI capabilities. For government deployment:
- API keys are securely managed in the deployment environment
- No manual configuration required for field personnel

### 3. Running the Application

**For Development/Testing:**
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx live-server

# Using PHP
php -S localhost:8000
```

**For Government Deployment:**
- Deploy on secure government infrastructure
- Integrate with BPA backend systems
- Configure for offline capability in remote areas

### 4. Using the Application

**For Field Level Workers:**
1. Open the application on your mobile device or tablet
2. Capture or upload a clear image of the cattle/buffalo
3. Ensure good lighting and side view of the animal
4. Click "Identify Breed" to analyze the image
5. Review the classification results and confidence score
6. Use the BPA classification information for registration
7. Record any field notes or observations

**Best Practices for Image Capture:**
- **Lighting**: Natural daylight is preferred
- **Angle**: Side profile showing full body
- **Distance**: 3-5 meters from the animal
- **Background**: Minimize distractions
- **Focus**: Ensure animal is clearly visible and in focus

## Indian Cattle and Buffalo Breeds

### Indigenous Cattle Breeds Supported
- **Bos indicus**: Gir, Sahiwal, Red Sindhi, Tharparkar, Rathi, Hariana
- **Draught Breeds**: Hallikar, Amritmahal, Khillari, Malvi, Nagori
- **Regional Varieties**: Ongole, Krishna Valley, Dangi, Deoni, Bargur
- **Small Breeds**: Vechur, Punganur, Kasaragod

### Indigenous Buffalo Breeds Supported
- **River Buffalo**: Murrah, Mehsana, Jaffarabadi, Surti
- **Regional Types**: Nagpuri, Bhadawari, Marathwadi, Pandharpuri
- **Hill Breeds**: Toda

### Crossbred Classifications
- Holstein Friesian crosses
- Jersey crosses
- Brown Swiss crosses
- Indigenous × Exotic combinations

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Technical Details

### Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **AI Model**: Google Gemini 2.5 Flash
- **Fonts**: Space Mono (Google Fonts)
- **Features**: Service Worker for offline support

### File Structure

```
cattle-breed-identifier/
├── index.html          # Main HTML file
├── styles.css          # CSS styles with Space Mono font
├── script.js           # JavaScript application logic
├── sw.js               # Service worker for offline support
└── README.md           # This file
```

### API Integration

The application uses the Gemini API with the following endpoint:
```
https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent
```

## Privacy & Security

- **API Key Storage**: Your API key is stored locally in your browser's localStorage
- **Image Processing**: Images are processed client-side and sent directly to Google's API
- **No Server Required**: The application runs entirely in the browser
- **Data Privacy**: No images or data are stored on external servers

## Troubleshooting

### Common Issues

1. **"API request failed"**
   - Check if your API key is correct
   - Ensure you have internet connectivity
   - Verify the API key has the necessary permissions

2. **"Unable to identify cattle in the image"**
   - Use a clear, high-quality image
   - Ensure the cattle are clearly visible in the image
   - Try a different angle or lighting

3. **Application not loading**
   - Use a local server instead of opening the HTML file directly
   - Check browser console for any error messages
   - Ensure JavaScript is enabled in your browser

### Browser Console

Open the browser's developer tools (F12) and check the console for any error messages that might help diagnose issues.

## Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Improving the breed identification prompts
- Enhancing the user interface

## License

This project is open source and available under the MIT License.

## Disclaimer

This application is for educational and informational purposes. While the AI model strives for accuracy, breed identification results should be verified by livestock experts for important decisions.

---

**Powered by Google Gemini 2.5 Flash** 🚀