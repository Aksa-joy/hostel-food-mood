// Hostel Food Mood Tracker Pro - AI-POWERED ULTIMATE EDITION JavaScript

class HostelFoodMoodTrackerPro {
    constructor() {
        this.foodData = this.loadData();
        this.selectedMood = null;
        this.selectedAesthetic = null;
        this.memeModal = null;
        this.chefApologyModal = null;
        this.stream = null;
        
        this.initializeEventListeners();
        this.updateUI();
        this.createCharts();
        this.loadWeather();
        this.generateChefPrediction();
        this.generateFoodSwapSuggestion();
        this.updateChefLeaderboard();
        this.updateNostalgiaMode();
    }

    // Load data from localStorage
    loadData() {
        const savedData = localStorage.getItem('hostelFoodMoodDataUltimate');
        return savedData ? JSON.parse(savedData) : [];
    }

    // Save data to localStorage
    saveData() {
        localStorage.setItem('hostelFoodMoodDataUltimate', JSON.stringify(this.foodData));
    }

    // Initialize event listeners
    initializeEventListeners() {
        // Mood button selection
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectMood(e.target.closest('.mood-btn'));
            });
        });

        // Aesthetics button selection
        document.querySelectorAll('.aesthetic-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectAesthetic(e.target.closest('.aesthetic-btn'));
            });
        });

        // Form submission
        document.getElementById('foodForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.logFoodExperience();
        });

        // Add new food button
        document.getElementById('addNewFoodBtn').addEventListener('click', () => {
            this.toggleNewFoodInput();
        });

        // Chef prediction refresh
        document.getElementById('refreshPrediction').addEventListener('click', () => {
            this.generateChefPrediction();
        });

        // Export PDF
        document.getElementById('exportPDF').addEventListener('click', () => {
            this.generatePDFReport();
        });

        // Share button
        document.getElementById('shareBtn').addEventListener('click', () => {
            this.shareOnSocialMedia();
        });

        // Add sample data
        document.getElementById('addSampleData').addEventListener('click', () => {
            this.addSampleData();
        });

        // Refresh swap suggestion
        document.getElementById('refreshSwapSuggestion').addEventListener('click', () => {
            this.generateFoodSwapSuggestion();
        });

        // Trigger nostalgia
        document.getElementById('triggerNostalgia').addEventListener('click', () => {
            this.triggerNostalgia();
        });

        // Face attendance features
        document.getElementById('startCamera').addEventListener('click', () => {
            this.startCamera();
        });

        document.getElementById('captureFace').addEventListener('click', () => {
            this.captureFace();
        });

        document.getElementById('stopCamera').addEventListener('click', () => {
            this.stopCamera();
        });

        document.getElementById('generateRoast').addEventListener('click', () => {
            this.generateFaceRoast();
        });

        // Initialize Bootstrap modals
        this.initializeModals();
    }

    // Initialize modals with error handling
    initializeModals() {
        try {
            if (typeof bootstrap !== 'undefined') {
                this.memeModal = new bootstrap.Modal(document.getElementById('memeModal'));
                this.chefApologyModal = new bootstrap.Modal(document.getElementById('chefApologyModal'));
                this.faceRoastModal = new bootstrap.Modal(document.getElementById('faceRoastModal'));
            } else {
                console.log('Bootstrap not loaded, using fallback modals');
                this.memeModal = {
                    show: () => {
                        document.getElementById('memeModal').style.display = 'block';
                        document.getElementById('memeModal').classList.add('show');
                    },
                    hide: () => {
                        document.getElementById('memeModal').style.display = 'none';
                        document.getElementById('memeModal').classList.remove('show');
                    }
                };
                this.chefApologyModal = {
                    show: () => {
                        document.getElementById('chefApologyModal').style.display = 'block';
                        document.getElementById('chefApologyModal').classList.add('show');
                    },
                    hide: () => {
                        document.getElementById('chefApologyModal').style.display = 'none';
                        document.getElementById('chefApologyModal').classList.remove('show');
                    }
                };
                this.faceRoastModal = {
                    show: () => {
                        document.getElementById('faceRoastModal').style.display = 'block';
                        document.getElementById('faceRoastModal').classList.add('show');
                    },
                    hide: () => {
                        document.getElementById('faceRoastModal').style.display = 'none';
                        document.getElementById('faceRoastModal').classList.remove('show');
                    }
                };
            }
        } catch (error) {
            console.log('Modal initialization failed:', error);
        }
    }

    // Select mood
    selectMood(moodBtn) {
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        moodBtn.classList.add('selected');
        this.selectedMood = parseInt(moodBtn.dataset.mood);
    }

    // Select aesthetic
    selectAesthetic(aestheticBtn) {
        document.querySelectorAll('.aesthetic-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        aestheticBtn.classList.add('selected');
        this.selectedAesthetic = parseInt(aestheticBtn.dataset.aesthetic);
    }

    // Toggle new food input
    toggleNewFoodInput() {
        const newFoodInput = document.getElementById('newFoodInput');
        const foodSelect = document.getElementById('foodSelect');
        
        if (newFoodInput.style.display === 'none' || !newFoodInput.style.display) {
            newFoodInput.style.display = 'block';
            foodSelect.style.display = 'none';
            newFoodInput.focus();
        } else {
            newFoodInput.style.display = 'none';
            foodSelect.style.display = 'block';
        }
    }

    // Start camera
    async startCamera() {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
            const video = document.getElementById('video');
            if (video) {
                video.srcObject = this.stream;
                video.play();
            }
            
            document.getElementById('startCamera').style.display = 'none';
            document.getElementById('captureFace').style.display = 'inline-block';
            document.getElementById('stopCamera').style.display = 'inline-block';
            
            this.showAlert('Camera started! Position your face in the frame.', 'success');
        } catch (error) {
            console.error('Error accessing camera:', error);
            this.showAlert('Could not access camera. Please check permissions.', 'warning');
        }
    }

    // Capture face
    captureFace() {
        const video = document.getElementById('video');
        const canvas = document.getElementById('canvas');
        const context = canvas.getContext('2d');
        
        if (video && canvas) {
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = canvas.toDataURL('image/jpeg');
            
            // Store the captured image
            localStorage.setItem('capturedFace', imageData);
            
            // Update attendance status
            const today = new Date().toLocaleDateString('en-GB');
            const now = new Date().toLocaleTimeString('en-GB');
            
            document.getElementById('todayAttendance').textContent = 'Marked';
            document.getElementById('lastEntry').textContent = `${today} at ${now}`;
            
            this.showAlert('Face captured successfully! Attendance marked.', 'success');
            
            // Generate face roast
            setTimeout(() => {
                this.generateFaceRoast();
            }, 1000);
        }
    }

    // Stop camera
    stopCamera() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
        
        const video = document.getElementById('video');
        if (video) {
            video.srcObject = null;
        }
        
        document.getElementById('startCamera').style.display = 'inline-block';
        document.getElementById('captureFace').style.display = 'none';
        document.getElementById('stopCamera').style.display = 'none';
        
        this.showAlert('Camera stopped.', 'info');
    }

    // Generate face roast
    generateFaceRoast() {
        const roasts = [
            "Looks like you just realized this dal isn't dal.",
            "Your face says 'I expected better' but your stomach says 'I'll take what I can get'.",
            "That expression... did someone just tell you the sambar is actually water?",
            "You look like you're questioning all your life choices right now.",
            "That face when you realize the 'butter' in paneer butter masala is actually oil.",
            "Your expression is giving 'I paid for this?' vibes.",
            "That look when the chef says 'it's supposed to taste like that'.",
            "Your face is the perfect example of 'expectation vs reality'."
        ];

        const roast = roasts[Math.floor(Math.random() * roasts.length)];
        const faceRoastDiv = document.getElementById('faceRoast');
        
        if (faceRoastDiv) {
            faceRoastDiv.innerHTML = `
                <h5>🥲 AI Generated Roast</h5>
                <p><strong>${roast}</strong></p>
                <small class="text-muted">*Based on advanced facial analysis (not really)</small>
            `;
        }

        // Show in modal
        const faceRoastText = document.getElementById('faceRoastText');
        const faceRoastSubtext = document.getElementById('faceRoastSubtext');
        
        if (faceRoastText) faceRoastText.textContent = "🥲 Face-to-Food AI Roast";
        if (faceRoastSubtext) faceRoastSubtext.textContent = roast;
        
        if (this.faceRoastModal) {
            this.faceRoastModal.show();
        }
    }

    // Log food experience
    logFoodExperience() {
        const foodSelect = document.getElementById('foodSelect');
        const newFoodInput = document.getElementById('newFoodInput');
        const notes = document.getElementById('notes').value.trim();
        const noiseLevel = parseInt(document.getElementById('noiseLevel').value);

        let foodName = '';
        if (newFoodInput.style.display !== 'none') {
            foodName = newFoodInput.value.trim();
        } else {
            foodName = foodSelect.value;
        }

        if (!foodName) {
            this.showAlert('Please enter a food name!', 'warning');
            return;
        }

        if (this.selectedMood === null) {
            this.showAlert('Please select your mood!', 'warning');
            return;
        }

        if (this.selectedAesthetic === null) {
            this.showAlert('Please rate the food aesthetics!', 'warning');
            return;
        }

        const today = new Date().toLocaleDateString('en-GB');
        
        // Check if already logged today
        const existingEntry = this.foodData.find(entry => entry.date === today);
        if (existingEntry) {
            if (confirm('You already logged food for today. Do you want to replace it?')) {
                this.foodData = this.foodData.filter(entry => entry.date !== today);
            } else {
                return;
            }
        }

        // Add new entry
        const newEntry = {
            date: today,
            food: foodName,
            mood: this.selectedMood,
            aesthetics: this.selectedAesthetic,
            noiseLevel: noiseLevel,
            notes: notes,
            timestamp: new Date().toISOString()
        };

        this.foodData.push(newEntry);
        this.saveData();

        // Reset form
        this.resetForm();
        this.updateUI();
        this.updateCharts();
        this.showMemePopup(this.selectedMood, foodName);
        this.generateChefPrediction();
        this.generateFoodSwapSuggestion();
        this.updateChefLeaderboard();
        this.updateNostalgiaMode();

        // Show chef apology if mood is bad
        if (this.selectedMood <= 2) {
            setTimeout(() => {
                this.showChefApology(foodName, this.selectedMood);
            }, 2000);
        }

        // Show success message
        this.showSuccessMessage();
    }

    // Reset form
    resetForm() {
        const foodSelect = document.getElementById('foodSelect');
        const newFoodInput = document.getElementById('newFoodInput');
        
        if (foodSelect) foodSelect.value = '';
        if (newFoodInput) {
            newFoodInput.value = '';
            newFoodInput.style.display = 'none';
        }
        if (foodSelect) foodSelect.style.display = 'block';
        
        const notes = document.getElementById('notes');
        if (notes) notes.value = '';
        
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        document.querySelectorAll('.aesthetic-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        this.selectedMood = null;
        this.selectedAesthetic = null;
    }

    // Show success message
    showSuccessMessage() {
        const submitBtn = document.querySelector('#foodForm button[type="submit"]');
        if (submitBtn) {
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '✅ Logged Successfully!';
            submitBtn.classList.add('success-animation');
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.classList.remove('success-animation');
            }, 2000);
        }
    }

    // Show meme popup
    showMemePopup(mood, foodName) {
        const memes = {
            5: {
                text: "😍 HEAVENLY!",
                subtext: "This food is so good, even Gordon Ramsay would approve!"
            },
            4: {
                text: "😊 Pretty Good!",
                subtext: "Not bad for hostel food. You might survive another day!"
            },
            3: {
                text: "😐 Meh...",
                subtext: "It's edible. That's about all we can say."
            },
            2: {
                text: "😕 Sad Times",
                subtext: "Your taste buds are crying, but at least you're not hungry."
            },
            1: {
                text: "😡 THIS IS RAW!",
                subtext: "Gordon Ramsay would throw this out the window!"
            },
            0: {
                text: "🤢 WAR CRIME!",
                subtext: "This should be illegal. Call the food police immediately!"
            }
        };

        const meme = memes[mood];
        const memeText = document.getElementById('memeText');
        const memeSubtext = document.getElementById('memeSubtext');
        
        if (memeText) memeText.textContent = meme.text;
        if (memeSubtext) memeSubtext.textContent = meme.subtext;
        
        if (this.memeModal) {
            this.memeModal.show();
        }
    }

    // Show chef apology
    showChefApology(foodName, mood) {
        const apologies = [
            "Dear valued customer, I sincerely apologize for the culinary disaster that was served today. My spices seem to have a mind of their own! 🤖",
            "I am deeply sorry for the food experience you had. My AI cooking algorithms are still learning... very slowly. 🤖",
            "Please accept my heartfelt apology. I promise to recalibrate my taste sensors for your next meal! 🤖",
            "I apologize for the food quality. My programming clearly needs an update. Maybe I should stick to making toast? 🤖",
            "Sorry about that! My cooking AI is having an existential crisis. It's questioning whether food should taste good. 🤖"
        ];

        const apology = apologies[Math.floor(Math.random() * apologies.length)];
        const chefApologyText = document.getElementById('chefApologyText');
        const chefApologySubtext = document.getElementById('chefApologySubtext');
        
        if (chefApologyText) chefApologyText.textContent = "🤖 AI Chef Apology";
        if (chefApologySubtext) chefApologySubtext.textContent = apology;
        
        if (this.chefApologyModal) {
            this.chefApologyModal.show();
        }
    }

    // Load weather
    async loadWeather() {
        try {
            const weatherWidget = document.getElementById('weatherWidget');
            if (weatherWidget) {
                weatherWidget.innerHTML = '<small class="text-muted">🌤️ 25°C, Sunny - Perfect for complaining about food!</small>';
            }
        } catch (error) {
            console.log('Weather API not available');
        }
    }

    // Generate chef prediction
    generateChefPrediction() {
        const foods = [
            'Paneer Butter Masala', 'Chicken Biryani', 'Dal & Rice', 'Cabbage Curry',
            'Potato Curry', 'Sambar', 'Rasam', 'Mixed Vegetable Curry', 'Fish Curry', 'Egg Curry'
        ];
        
        const randomFood = foods[Math.floor(Math.random() * foods.length)];
        const probability = Math.floor(Math.random() * 40) + 60; // 60-100%
        
        const predictionDiv = document.getElementById('chefPrediction');
        if (predictionDiv) {
            predictionDiv.innerHTML = `
                <h5>🤖 AI Prediction for Tomorrow</h5>
                <p><strong>${randomFood}</strong></p>
                <p class="text-muted">Probability: ${probability}%</p>
                <small class="text-muted">*Based on advanced algorithms (random guessing)</small>
            `;
        }
    }

    // Generate food swap suggestion
    generateFoodSwapSuggestion() {
        const currentFoods = ['Sambar', 'Dal & Rice', 'Cabbage Curry', 'Potato Curry'];
        const replacementFoods = ['Ice Cream', 'Pizza', 'Chocolate Cake', 'Sushi', 'Burger', 'Pasta'];
        
        const currentFood = currentFoods[Math.floor(Math.random() * currentFoods.length)];
        const replacementFood = replacementFoods[Math.floor(Math.random() * replacementFoods.length)];
        
        const suggestionDiv = document.getElementById('foodSwapSuggestion');
        if (suggestionDiv) {
            suggestionDiv.innerHTML = `
                <h5>🍩 Random Food Swap Suggestion</h5>
                <p><strong>Replace ${currentFood} with ${replacementFood}</strong></p>
                <small class="text-muted">*This makes no sense but sounds fun</small>
            `;
        }
    }

    // Update chef leaderboard
    updateChefLeaderboard() {
        if (this.foodData.length === 0) {
            const leaderboardDiv = document.getElementById('chefLeaderboard');
            if (leaderboardDiv) {
                leaderboardDiv.innerHTML = '<p class="text-muted text-center">No chef data yet</p>';
            }
            return;
        }

        // Simulate chef data (in real app, you'd track actual chefs)
        const chefs = [
            { name: 'Chef Raj', rating: 4.2, meals: 15 },
            { name: 'Chef Priya', rating: 3.8, meals: 12 },
            { name: 'Chef Kumar', rating: 2.1, meals: 8 },
            { name: 'Chef Meena', rating: 4.5, meals: 20 }
        ];

        // Sort by rating
        chefs.sort((a, b) => b.rating - a.rating);

        const leaderboardDiv = document.getElementById('chefLeaderboard');
        if (leaderboardDiv) {
            const leaderboardHTML = chefs.map((chef, index) => {
                const crown = index === 0 ? '👑 ' : '';
                return `
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span>${crown}${chef.name}</span>
                        <span class="badge bg-${index === 0 ? 'warning' : 'secondary'}">${chef.rating.toFixed(1)}/5</span>
                    </div>
                `;
            }).join('');

            leaderboardDiv.innerHTML = leaderboardHTML;
        }
    }

    // Update nostalgia mode
    updateNostalgiaMode() {
        const nostalgiaDiv = document.getElementById('nostalgiaMode');
        if (nostalgiaDiv) {
            nostalgiaDiv.innerHTML = '<p class="text-muted text-center">Remembering the good old days...</p>';
        }
    }

    // Trigger nostalgia
    triggerNostalgia() {
        if (this.foodData.length === 0) {
            this.showAlert('No food memories to reminisce about!', 'warning');
            return;
        }

        const badMeals = this.foodData.filter(entry => entry.mood <= 2);
        if (badMeals.length === 0) {
            this.showAlert('You have no bad memories! How lucky!', 'success');
            return;
        }

        const worstMeal = badMeals.reduce((worst, current) => 
            current.mood < worst.mood ? current : worst
        );

        const nostalgiaDiv = document.getElementById('nostalgiaMode');
        if (nostalgiaDiv) {
            nostalgiaDiv.innerHTML = `
                <h5>🕰️ Nostalgia Triggered</h5>
                <p><strong>Remember that time you had ${worstMeal.food} on ${worstMeal.date}?</strong></p>
                <p class="text-muted">Your mood: ${this.getMoodEmoji(worstMeal.mood)} ${this.getMoodLabel(worstMeal.mood)}</p>
                <small class="text-muted">Good times... or not so good times?</small>
            `;
            nostalgiaDiv.classList.add('nostalgia-glow');
            
            setTimeout(() => {
                nostalgiaDiv.classList.remove('nostalgia-glow');
            }, 3000);
        }
    }

    // Update UI
    updateUI() {
        this.updateFoodHistory();
        this.updateInsights();
        this.updateStreaks();
    }

    // Update food history
    updateFoodHistory() {
        const historyContainer = document.getElementById('foodHistory');
        if (!historyContainer) return;
        
        if (this.foodData.length === 0) {
            historyContainer.innerHTML = '<p class="text-muted text-center">No food experiences logged yet. Start by logging today\'s meal!</p>';
            return;
        }

        const sortedData = [...this.foodData].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        
        historyContainer.innerHTML = sortedData.map(entry => {
            const moodEmoji = this.getMoodEmoji(entry.mood);
            const moodLabel = this.getMoodLabel(entry.mood);
            const aestheticEmoji = this.getAestheticEmoji(entry.aesthetics);
            const noiseLevel = this.getNoiseLevelText(entry.noiseLevel);
            
            return `
                <div class="history-item fade-in">
                    <div class="date">${entry.date}</div>
                    <div class="food-name">${entry.food}</div>
                    <div class="mood-display">${moodEmoji} ${moodLabel}</div>
                    ${entry.aesthetics !== undefined ? `<div class="aesthetics">${aestheticEmoji} Aesthetics: ${this.getAestheticLabel(entry.aesthetics)}</div>` : ''}
                    ${entry.noiseLevel ? `<div class="noise-level">🔊 Noise: ${noiseLevel}</div>` : ''}
                    ${entry.notes ? `<div class="notes">📝 ${entry.notes}</div>` : ''}
                </div>
            `;
        }).join('');
    }

    // Get mood emoji
    getMoodEmoji(mood) {
        const emojis = {
            5: '😍', 4: '😊', 3: '😐', 2: '😕', 1: '😡', 0: '🤢'
        };
        return emojis[mood] || '😐';
    }

    // Get mood label
    getMoodLabel(mood) {
        const labels = {
            5: 'Heavenly', 4: 'Happy', 3: 'Meh', 2: 'Sad', 1: 'Angry', 0: 'Disgusted'
        };
        return labels[mood] || 'Unknown';
    }

    // Get aesthetic emoji
    getAestheticEmoji(aesthetic) {
        const emojis = {
            5: '🤩', 4: '😍', 3: '😐', 2: '😕', 1: '🤢', 0: '💀'
        };
        return emojis[aesthetic] || '😐';
    }

    // Get aesthetic label
    getAestheticLabel(aesthetic) {
        const labels = {
            5: 'Gourmet', 4: 'Pretty', 3: 'Okay', 2: 'Ugly', 1: 'Gross', 0: 'Dead'
        };
        return labels[aesthetic] || 'Unknown';
    }

    // Get noise level text
    getNoiseLevelText(noiseLevel) {
        const levels = {
            1: 'Whisper Quiet',
            2: 'Normal Conversation',
            3: 'Loud Chatter',
            4: 'Cafeteria Chaos',
            5: 'Rock Concert Level',
            6: '3 Goats in a Room'
        };
        return levels[noiseLevel] || 'Unknown';
    }

    // Update insights
    updateInsights() {
        const mostLovedFoodElement = document.getElementById('mostLovedFood');
        const moodKillerElement = document.getElementById('moodKiller');
        
        if (!mostLovedFoodElement || !moodKillerElement) return;
        
        if (this.foodData.length === 0) {
            mostLovedFoodElement.textContent = 'No data yet';
            moodKillerElement.textContent = 'No data yet';
            return;
        }

        // Most loved food
        const foodMoods = {};
        this.foodData.forEach(entry => {
            if (!foodMoods[entry.food]) {
                foodMoods[entry.food] = [];
            }
            foodMoods[entry.food].push(entry.mood);
        });

        let mostLovedFood = 'No data';
        let highestAvg = -1;

        Object.entries(foodMoods).forEach(([food, moods]) => {
            const avg = moods.reduce((sum, mood) => sum + mood, 0) / moods.length;
            if (avg > highestAvg) {
                highestAvg = avg;
                mostLovedFood = food;
            }
        });

        // Mood killer
        let moodKiller = 'No data';
        let lowestAvg = 6;

        Object.entries(foodMoods).forEach(([food, moods]) => {
            const avg = moods.reduce((sum, mood) => sum + mood, 0) / moods.length;
            if (avg < lowestAvg) {
                lowestAvg = avg;
                moodKiller = food;
            }
        });

        // Update DOM
        mostLovedFoodElement.textContent = `${mostLovedFood} (${highestAvg.toFixed(1)}/5)`;
        moodKillerElement.textContent = `${moodKiller} (${lowestAvg.toFixed(1)}/5)`;
    }

    // Update streaks
    updateStreaks() {
        const happyStreakElement = document.getElementById('happyStreak');
        const sadStreakElement = document.getElementById('sadStreak');
        
        if (!happyStreakElement || !sadStreakElement) return;
        
        if (this.foodData.length === 0) {
            happyStreakElement.textContent = '0 days';
            sadStreakElement.textContent = '0 days';
            return;
        }

        const sortedData = [...this.foodData].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
        
        let happyStreak = 0;
        let sadStreak = 0;
        let currentHappyStreak = 0;
        let currentSadStreak = 0;

        sortedData.forEach(entry => {
            if (entry.mood >= 4) {
                currentHappyStreak++;
                currentSadStreak = 0;
                happyStreak = Math.max(happyStreak, currentHappyStreak);
            } else if (entry.mood <= 1) {
                currentSadStreak++;
                currentHappyStreak = 0;
                sadStreak = Math.max(sadStreak, currentSadStreak);
            } else {
                currentHappyStreak = 0;
                currentSadStreak = 0;
            }
        });

        happyStreakElement.textContent = `${happyStreak} days`;
        sadStreakElement.textContent = `${sadStreak} days`;
    }

    // Create charts
    createCharts() {
        // No charts needed for this version
    }

    // Update charts
    updateCharts() {
        // No charts needed for this version
    }

    // Generate PDF report
    generatePDFReport() {
        try {
            if (typeof window.jspdf === 'undefined') {
                this.showAlert('PDF generation not available. Please check if jsPDF is loaded.', 'warning');
                return;
            }

            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();

            // Title
            doc.setFontSize(20);
            doc.text('🍛 Hostel Food Mood Tracker ULTIMATE Report', 20, 20);

            // Summary
            doc.setFontSize(12);
            doc.text(`Report Generated: ${new Date().toLocaleDateString()}`, 20, 40);
            doc.text(`Total Entries: ${this.foodData.length}`, 20, 50);

            if (this.foodData.length > 0) {
                const totalMood = this.foodData.reduce((sum, entry) => sum + entry.mood, 0);
                const averageMood = (totalMood / this.foodData.length).toFixed(1);
                doc.text(`Average Mood: ${averageMood}/5`, 20, 60);
            }

            // Data table
            if (this.foodData.length > 0 && typeof doc.autoTable !== 'undefined') {
                const tableData = this.foodData.slice(-10).map(entry => [
                    entry.date,
                    entry.food,
                    this.getMoodLabel(entry.mood),
                    entry.notes || ''
                ]);

                doc.autoTable({
                    startY: 80,
                    head: [['Date', 'Food', 'Mood', 'Notes']],
                    body: tableData,
                    theme: 'grid'
                });
            }

            // Save PDF
            doc.save('hostel-food-mood-ultimate-report.pdf');
        } catch (error) {
            console.error('PDF generation failed:', error);
            this.showAlert('PDF generation failed. Please try again.', 'warning');
        }
    }

    // Share on social media
    shareOnSocialMedia() {
        if (this.foodData.length === 0) {
            this.showAlert('No data to share yet!', 'warning');
            return;
        }

        const totalMood = this.foodData.reduce((sum, entry) => sum + entry.mood, 0);
        const averageMood = (totalMood / this.foodData.length).toFixed(1);
        
        const text = `🍛 My hostel food mood average: ${averageMood}/5! Check out my ULTIMATE Hostel Food Mood Tracker!`;
        const url = window.location.href;

        if (navigator.share) {
            navigator.share({
                title: 'Hostel Food Mood Tracker ULTIMATE',
                text: text,
                url: url
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(`${text}\n${url}`);
            this.showAlert('Link copied to clipboard!', 'success');
        }
    }

    // Add sample data
    addSampleData() {
        const sampleData = [
            {
                date: '08/01/2025',
                food: 'Paneer Butter Masala',
                mood: 5,
                aesthetics: 4,
                noiseLevel: 3,
                notes: 'Finally some good food!',
                timestamp: '2025-01-08T10:00:00.000Z'
            },
            {
                date: '09/01/2025',
                food: 'Cabbage Curry',
                mood: 1,
                aesthetics: 1,
                noiseLevel: 5,
                notes: 'This is not food, this is punishment',
                timestamp: '2025-01-09T10:00:00.000Z'
            },
            {
                date: '10/01/2025',
                food: 'Chicken Biryani',
                mood: 5,
                aesthetics: 5,
                noiseLevel: 4,
                notes: 'Heaven on a plate!',
                timestamp: '2025-01-10T10:00:00.000Z'
            },
            {
                date: '11/01/2025',
                food: 'Dal & Rice',
                mood: 3,
                aesthetics: 2,
                noiseLevel: 2,
                notes: 'Standard hostel fare',
                timestamp: '2025-01-11T10:00:00.000Z'
            },
            {
                date: '12/01/2025',
                food: 'Sambar',
                mood: 2,
                aesthetics: 3,
                noiseLevel: 6,
                notes: 'Too spicy! My mouth is on fire!',
                timestamp: '2025-01-12T10:00:00.000Z'
            }
        ];

        this.foodData = sampleData;
        this.saveData();
        this.updateUI();
        this.updateCharts();
        this.showAlert('Sample data added!', 'success');
    }

    // Show alert
    showAlert(message, type) {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(alertDiv);
        
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HostelFoodMoodTrackerPro();
});
