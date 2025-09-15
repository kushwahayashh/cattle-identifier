// Cattle Breed Identifier - JavaScript Implementation
class CattleBreedIdentifier {
    constructor() {
        this.apiKey = 'AIzaSyB86hvoBgROdEordOIxTYjt7YlQECc-xOo';
        this.uploadedImage = null;
        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        // Get DOM elements
        this.uploadArea = document.getElementById('uploadArea');
        this.imageInput = document.getElementById('imageInput');
        this.uploadBtn = document.getElementById('uploadBtn');
        this.imagePreview = document.getElementById('imagePreview');
        this.previewImg = document.getElementById('previewImg');
        this.removeBtn = document.getElementById('removeBtn');
        this.analyzeBtn = document.getElementById('analyzeBtn');
        this.resultsSection = document.getElementById('resultsSection');
        this.resultsContent = document.getElementById('resultsContent');
        this.errorSection = document.getElementById('errorSection');
        this.errorMessage = document.getElementById('errorMessage');
    }

    bindEvents() {
        // File input events
        this.uploadBtn.addEventListener('click', () => this.imageInput.click());
        this.imageInput.addEventListener('change', (e) => this.handleFileSelect(e));
        this.removeBtn.addEventListener('click', () => this.removeImage());

        // Drag and drop events
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));

        // Paste event for Ctrl+V
        document.addEventListener('paste', (e) => this.handlePaste(e));

        // Analyze button
        this.analyzeBtn.addEventListener('click', () => this.analyzeImage());

        // Upload area click
        this.uploadArea.addEventListener('click', () => this.imageInput.click());
    }



    handleDragOver(e) {
        e.preventDefault();
        this.uploadArea.classList.add('drag-over');
    }

    handleDragLeave(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('drag-over');
    }

    handleDrop(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('drag-over');
        
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type.startsWith('image/')) {
            this.processImage(files[0]);
        } else {
            this.showError('Please drop a valid image file (JPEG, PNG, WebP, GIF)');
        }
    }

    handlePaste(e) {
        const items = e.clipboardData.items;
        
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            
            if (item.type.startsWith('image/')) {
                e.preventDefault();
                const file = item.getAsFile();
                if (file) {
                    this.processImage(file);
                    return;
                }
            }
        }
    }

    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            this.processImage(file);
        } else if (file) {
            this.showError('Please select a valid image file (JPEG, PNG, WebP, GIF)');
        }
    }

    processImage(file) {
        this.uploadedImage = file;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            this.previewImg.src = e.target.result;
            this.uploadArea.style.display = 'none';
            this.imagePreview.style.display = 'block';
            this.updateAnalyzeButton();
        };
        reader.readAsDataURL(file);
        
        this.hideError();
        this.hideResults();
    }

    removeImage() {
        this.uploadedImage = null;
        this.previewImg.src = '';
        this.uploadArea.style.display = 'block';
        this.imagePreview.style.display = 'none';
        this.imageInput.value = '';
        this.updateAnalyzeButton();
        this.hideResults();
    }

    updateAnalyzeButton() {
        const hasImage = this.uploadedImage !== null;
        
        this.analyzeBtn.disabled = !hasImage;
    }

    async analyzeImage() {
        if (!this.uploadedImage) {
            this.showError('Please upload an image.');
            return;
        }

        this.setLoadingState(true);
        this.hideError();
        this.hideResults();

        try {
            // Convert image to base64
            const base64Image = await this.fileToBase64(this.uploadedImage);
            
            // Prepare the prompt for cattle breed identification
            const prompt = this.createBreedIdentificationPrompt();
            
            // Call Gemini API
            const result = await this.callGeminiAPI(prompt, base64Image);
            
            // Parse and display results
            this.displayResults(result);
            
        } catch (error) {
            console.error('Analysis error:', error);
            this.showError(`Analysis failed: ${error.message}`);
        } finally {
            this.setLoadingState(false);
        }
    }

    createBreedIdentificationPrompt() {
        return `You are an expert veterinarian and animal geneticist working with the Government of India's Rashtriya Gokul Mission. Analyze this image of cattle (cow or buffalo) and provide detailed breed identification focusing on Indian indigenous and crossbred varieties.

IMPORTANT: Focus specifically on these Indian cattle and buffalo breeds:

INDIGENOUS CATTLE BREEDS:
- Gir, Sahiwal, Red Sindhi, Tharparkar, Rathi, Hariana, Ongole, Krishna Valley, Dangi, Deoni, Khillari, Malvi, Nimari, Nagori, Hallikar, Amritmahal, Bargur, Pulikulam, Umbalachery, Vechur, Punganur, Kasaragod

INDIGENOUS BUFFALO BREEDS:
- Murrah, Mehsana, Jaffarabadi, Surti, Nagpuri, Toda, Pandharpuri, Bhadawari, Marathwadi

CROSSBRED VARIETIES:
- Holstein Friesian crosses, Jersey crosses, Brown Swiss crosses

Analyze physical characteristics relevant to Indian conditions:
- Body conformation suitable for tropical climate
- Heat tolerance indicators
- Distinctive breed markers (hump size, ear shape, horn pattern, coat color)
- Udder characteristics (for dairy breeds)
- Body size relative to nutrition availability

Provide response in JSON format:
{
    "animal_type": "cattle" or "buffalo",
    "breed_category": "Indigenous" or "Crossbred" or "Non-descript",
    "primary_breed": "Most likely breed name",
    "confidence_score": "Percentage (0-100)",
    "alternative_breeds": ["List of 2-3 possible alternative breeds"],
    "physical_characteristics": {
        "coat_color_pattern": "Detailed color description",
        "body_size": "Small/Medium/Large with weight estimation",
        "hump_presence": "Absent/Small/Prominent (for cattle)",
        "ear_shape": "Small/Medium/Large and drooping level",
        "horn_pattern": "Shape, size, and orientation",
        "facial_features": "Distinctive facial characteristics"
    },
    "breed_characteristics": {
        "origin_region": "Indian state/region of origin",
        "primary_purpose": "Dairy/Draught/Dual-purpose",
        "climate_adaptation": "Heat tolerance and regional suitability",
        "milk_yield_potential": "Daily milk production range if dairy",
        "adult_weight_range": "Typical weight range for breed",
        "distinguishing_features": "Unique breed identifiers"
    },
    "bpa_classification": {
        "registration_category": "How this should be classified in BPA",
        "genetic_group": "Indigenous/Crossbred/Exotic classification",
        "breeding_recommendations": "Suitable breeding programs"
    },
    "field_notes": "Practical observations for FLW verification",
    "validation_confidence": "HIGH/MEDIUM/LOW - Overall identification confidence"
}

If the image quality is poor or animal is not clearly visible, respond with:
{
    "error": "Image quality insufficient for accurate breed identification",
    "recommendations": "Specific guidance for better image capture"
}

Ensure accuracy for BPA integration and focus on breeds commonly found in Indian livestock systems.`;
    }

    async fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const base64 = reader.result.split(',')[1];
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    async callGeminiAPI(prompt, imageBase64) {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${this.apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        {
                            text: prompt
                        },
                        {
                            inline_data: {
                                mime_type: this.uploadedImage.type,
                                data: imageBase64
                            }
                        }
                    ]
                }],
                generationConfig: {
                    temperature: 0.2,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 8192,
                }
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
        }

        const data = await response.json();
        
        if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
            throw new Error('Invalid response format from Gemini API');
        }

        const responseText = data.candidates[0].content.parts[0].text;
        
        try {
            // Extract JSON from the response (in case it's wrapped in markdown)
            const jsonMatch = responseText.match(/```json\n([\s\S]*?)\n```/) || responseText.match(/```\n([\s\S]*?)\n```/);
            const jsonText = jsonMatch ? jsonMatch[1] : responseText;
            
            return JSON.parse(jsonText);
        } catch (parseError) {
            // If JSON parsing fails, try to extract meaningful information
            return this.parseNonJsonResponse(responseText);
        }
    }

    parseNonJsonResponse(text) {
        // Fallback parser for non-JSON responses
        return {
            animal_type: "Unknown",
            breed_name: "Analysis provided",
            confidence: "Uncertain",
            raw_analysis: text,
            physical_characteristics: {
                coat_color: "See detailed analysis",
                body_size: "See detailed analysis",
                distinctive_features: "See detailed analysis"
            },
            breed_information: {
                origin: "See detailed analysis",
                primary_purpose: "See detailed analysis",
                milk_production: "See detailed analysis",
                weight_range: "See detailed analysis",
                temperament: "See detailed analysis"
            },
            additional_notes: "The AI provided a detailed analysis but not in the expected format. Please refer to the raw analysis below."
        };
    }

    displayResults(result) {
        if (result.error) {
            this.showError(result.error + (result.suggestion ? '. ' + result.suggestion : ''));
            return;
        }

        this.resultsContent.innerHTML = this.createResultsHTML(result);
        this.resultsSection.style.display = 'block';
        
        // Re-initialize Lucide icons for the new content
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    createResultsHTML(result) {
        const confidence = typeof result.confidence_score === 'string' ? result.confidence_score : `${result.confidence_score}%`;
        
        return `
            <div class="breed-info">
                <div class="breed-header">
                    <div class="breed-name">
                        <i data-lucide="${result.animal_type === 'buffalo' ? 'beef' : 'cow'}"></i> 
                        ${result.primary_breed || result.breed_name || 'Unknown Breed'}
                    </div>
                    <div class="breed-category">
                        <span class="category-badge ${(result.breed_category || '').toLowerCase()}">
                            ${result.breed_category || 'Classification Pending'}
                        </span>
                    </div>
                </div>
                
                <div class="breed-details">
                    <div class="detail-row">
                        <div class="detail-item">
                            <div class="detail-label"><i data-lucide="eye"></i> Physical Characteristics</div>
                            <div class="detail-value">
                                <strong>Coat Color:</strong> ${result.physical_characteristics?.coat_color_pattern || result.physical_characteristics?.coat_color || 'Not specified'}<br>
                                <strong>Body Size:</strong> ${result.physical_characteristics?.body_size || 'Not specified'}<br>
                                <strong>Hump:</strong> ${result.physical_characteristics?.hump_presence || 'Not specified'}<br>
                                <strong>Distinctive Features:</strong> ${result.physical_characteristics?.distinguishing_features || result.physical_characteristics?.distinctive_features || 'Not specified'}
                            </div>
                        </div>
                        
                        <div class="detail-item">
                            <div class="detail-label"><i data-lucide="map-pin"></i> Breed Information</div>
                            <div class="detail-value">
                                <strong>Origin:</strong> ${result.breed_characteristics?.origin_region || result.breed_information?.origin || 'Not specified'}<br>
                                <strong>Purpose:</strong> ${result.breed_characteristics?.primary_purpose || result.breed_information?.primary_purpose || 'Not specified'}<br>
                                <strong>Weight Range:</strong> ${result.breed_characteristics?.adult_weight_range || result.breed_information?.weight_range || 'Not specified'}<br>
                                <strong>Climate Adaptation:</strong> ${result.breed_characteristics?.climate_adaptation || 'Not specified'}
                            </div>
                        </div>
                    </div>
                    
                    ${result.breed_characteristics?.milk_yield_potential || result.breed_information?.milk_production ? `
                    <div class="detail-item">
                        <div class="detail-label"><i data-lucide="milk"></i> Milk Production</div>
                        <div class="detail-value">${result.breed_characteristics?.milk_yield_potential || result.breed_information?.milk_production}</div>
                    </div>
                    ` : ''}
                    
                    ${result.alternative_breeds?.length ? `
                    <div class="detail-item">
                        <div class="detail-label"><i data-lucide="list"></i> Alternative Breeds</div>
                        <div class="detail-value">${result.alternative_breeds.join(', ')}</div>
                    </div>
                    ` : ''}
                    
                    ${result.bpa_classification ? `
                    <div class="detail-item bpa-section">
                        <div class="detail-label"><i data-lucide="database"></i> BPA Classification</div>
                        <div class="detail-value">
                            <strong>Registration Category:</strong> ${result.bpa_classification.registration_category}<br>
                            <strong>Genetic Group:</strong> ${result.bpa_classification.genetic_group}<br>
                            <strong>Breeding Recommendations:</strong> ${result.bpa_classification.breeding_recommendations}
                        </div>
                    </div>
                    ` : ''}
                    
                    ${result.field_notes ? `
                    <div class="detail-item">
                        <div class="detail-label"><i data-lucide="clipboard"></i> Field Notes for FLW</div>
                        <div class="detail-value">${result.field_notes}</div>
                    </div>
                    ` : ''}
                    
                    ${result.additional_notes || result.raw_analysis ? `
                    <div class="detail-item">
                        <div class="detail-label"><i data-lucide="file-text"></i> Additional Information</div>
                        <div class="detail-value">${result.additional_notes || result.raw_analysis}</div>
                    </div>
                    ` : ''}
                </div>
                
                <div class="confidence-score">
                    <div class="confidence-header">
                        <h4><i data-lucide="target"></i> Identification Confidence</h4>
                        <span class="validation-level ${(result.validation_confidence || '').toLowerCase()}">
                            ${result.validation_confidence || 'MEDIUM'}
                        </span>
                    </div>
                    <div class="confidence-percentage">${confidence}</div>
                </div>
            </div>
        `;
    }

    setLoadingState(isLoading) {
        const btnText = this.analyzeBtn.querySelector('.btn-text');
        const spinner = this.analyzeBtn.querySelector('.loading-spinner');
        
        if (isLoading) {
            btnText.innerHTML = '<i data-lucide="scan"></i> Analyzing...';
            spinner.style.display = 'inline-block';
            this.analyzeBtn.disabled = true;
        } else {
            btnText.innerHTML = '<i data-lucide="scan"></i> Identify Breed';
            spinner.style.display = 'none';
            this.updateAnalyzeButton();
        }
        
        // Re-initialize Lucide icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorSection.style.display = 'block';
    }

    hideError() {
        this.errorSection.style.display = 'none';
    }

    hideResults() {
        this.resultsSection.style.display = 'none';
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CattleBreedIdentifier();
});

// Add some utility functions for enhanced user experience
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scrolling to results
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
                const target = mutation.target;
                if (target.id === 'resultsSection' && target.style.display === 'block') {
                    setTimeout(() => {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                }
            }
        });
    });
    
    const resultsSection = document.getElementById('resultsSection');
    if (resultsSection) {
        observer.observe(resultsSection, { attributes: true });
    }
});

// Service Worker for offline functionality (optional enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}