class QuizApp {
    constructor() {
        this.currentScreen = 'welcome';
        this.selectedCategory = null;
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.startTime = null;
        this.timer = null;
        this.timeLeft = 30;
        
        this.initializeApp();
    }

    initializeApp() {
        this.bindEvents();
        this.updateProgress();
    }

    bindEvents() {
        
        document.querySelectorAll('.option-card').forEach(card => {
            card.addEventListener('click', (e) => this.selectCategory(e));
        });

        
        document.getElementById('startQuizBtn').addEventListener('click', () => this.startQuiz());

        
        document.getElementById('prevBtn').addEventListener('click', () => this.previousQuestion());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextQuestion());

        
        document.getElementById('retakeQuizBtn').addEventListener('click', () => this.retakeQuiz());
        document.getElementById('backToHomeBtn').addEventListener('click', () => this.backToHome());
    }

    selectCategory(event) {
        
        document.querySelectorAll('.option-card').forEach(card => {
            card.classList.remove('selected');
        });

       
        event.currentTarget.classList.add('selected');
        this.selectedCategory = event.currentTarget.dataset.category;

        document.getElementById('startQuizBtn').disabled = false;
        document.getElementById('startQuizBtn').style.opacity = '1';
    }

    async loadQuestions() {
       
        this.showLoading(true);

        try {
            
            await new Promise(resolve => setTimeout(resolve, 1000));

            
            this.questions = this.getQuestionsByCategory(this.selectedCategory);
            
            this.showLoading(false);
        } catch (error) {
            console.error('Error loading questions:', error);
            this.showLoading(false);
        }
    }

    getQuestionsByCategory(category) {
        const questionBank = {
            general: [
                {
                    question: "What is the capital of France?",
                    options: ["London", "Berlin", "Paris", "Madrid"],
                    correct: 2
                },
                {
                    question: "Which planet is known as the Red Planet?",
                    options: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correct: 1
                },
                {
                    question: "What is the largest ocean on Earth?",
                    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
                    correct: 3
                },
                {
                    question: "Who painted the Mona Lisa?",
                    options: ["Van Gogh", "Da Vinci", "Picasso", "Rembrandt"],
                    correct: 1
                },
                {
                    question: "What is the chemical symbol for gold?",
                    options: ["Ag", "Au", "Fe", "Cu"],
                    correct: 1
                },
                {
                    question: "Which year did World War II end?",
                    options: ["1943", "1944", "1945", "1946"],
                    correct: 2
                },
                {
                    question: "What is the main component of the sun?",
                    options: ["Liquid lava", "Molten iron", "Hot gases", "Solid rock"],
                    correct: 2
                },
                {
                    question: "How many sides does a hexagon have?",
                    options: ["5", "6", "7", "8"],
                    correct: 1
                },
                {
                    question: "What is the largest mammal?",
                    options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                    correct: 1
                },
                {
                    question: "Which country is home to the kangaroo?",
                    options: ["New Zealand", "South Africa", "Australia", "India"],
                    correct: 2
                }
            ],
            science: [
                {
                    question: "What is the hardest natural substance on Earth?",
                    options: ["Steel", "Iron", "Diamond", "Platinum"],
                    correct: 2
                },
                {
                    question: "What is the chemical formula for water?",
                    options: ["H2O", "CO2", "O2", "N2"],
                    correct: 0
                },
                {
                    question: "Which gas do plants absorb from the atmosphere?",
                    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
                    correct: 1
                },
                {
                    question: "What is the speed of light?",
                    options: ["186,000 mph", "186,000 km/s", "186,000 m/s", "186,000 km/h"],
                    correct: 1
                },
                {
                    question: "What is the largest organ in the human body?",
                    options: ["Heart", "Brain", "Liver", "Skin"],
                    correct: 3
                },
                {
                    question: "Which element has the chemical symbol 'O'?",
                    options: ["Osmium", "Oxygen", "Oganesson", "Osmium"],
                    correct: 1
                },
                {
                    question: "What is the study of fossils called?",
                    options: ["Archaeology", "Paleontology", "Geology", "Biology"],
                    correct: 1
                },
                {
                    question: "What is the atomic number of carbon?",
                    options: ["4", "5", "6", "7"],
                    correct: 2
                },
                {
                    question: "Which planet has the most moons?",
                    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                    correct: 1
                },
                {
                    question: "What is the process by which plants make food called?",
                    options: ["Photosynthesis", "Respiration", "Digestion", "Fermentation"],
                    correct: 0
                }
            ],
            history: [
                {
                    question: "In which year did Christopher Columbus discover America?",
                    options: ["1492", "1498", "1500", "1502"],
                    correct: 0
                },
                {
                    question: "Who was the first President of the United States?",
                    options: ["John Adams", "Thomas Jefferson", "George Washington", "Benjamin Franklin"],
                    correct: 2
                },
                {
                    question: "Which empire was ruled by the Aztecs?",
                    options: ["Mexican", "Incan", "Mayan", "Roman"],
                    correct: 0
                },
                {
                    question: "What year did World War I begin?",
                    options: ["1914", "1915", "1916", "1917"],
                    correct: 0
                },
                {
                    question: "Who was the first Emperor of Rome?",
                    options: ["Julius Caesar", "Augustus", "Nero", "Caligula"],
                    correct: 1
                },
                {
                    question: "In which year did the Berlin Wall fall?",
                    options: ["1987", "1989", "1991", "1993"],
                    correct: 1
                },
                {
                    question: "Who was the first female Prime Minister of the UK?",
                    options: ["Margaret Thatcher", "Theresa May", "Liz Truss", "None of the above"],
                    correct: 0
                },
                {
                    question: "Which ancient wonder was located in Alexandria?",
                    options: ["Colossus of Rhodes", "Lighthouse", "Hanging Gardens", "Temple of Artemis"],
                    correct: 1
                },
                {
                    question: "What year did the Titanic sink?",
                    options: ["1910", "1912", "1914", "1916"],
                    correct: 1
                },
                {
                    question: "Who was the first Emperor of China?",
                    options: ["Confucius", "Qin Shi Huang", "Han Wudi", "Tang Taizong"],
                    correct: 1
                }
            ],
            entertainment: [
                {
                    question: "Who played Iron Man in the Marvel Cinematic Universe?",
                    options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
                    correct: 1
                },
                {
                    question: "Which band released the album 'Abbey Road'?",
                    options: ["The Rolling Stones", "The Beatles", "Led Zeppelin", "Pink Floyd"],
                    correct: 1
                },
                {
                    question: "What is the name of the fictional town in Stranger Things?",
                    options: ["Hawkins", "Springfield", "Riverdale", "Mystic Falls"],
                    correct: 0
                },
                {
                    question: "Who directed the movie 'Titanic'?",
                    options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Quentin Tarantino"],
                    correct: 1
                },
                {
                    question: "Which actor played Jack Sparrow in Pirates of the Caribbean?",
                    options: ["Orlando Bloom", "Johnny Depp", "Geoffrey Rush", "Bill Nighy"],
                    correct: 1
                },
                {
                    question: "What year did the first Star Wars movie release?",
                    options: ["1975", "1977", "1979", "1981"],
                    correct: 1
                },
                {
                    question: "Who is known as the 'King of Pop'?",
                    options: ["Elvis Presley", "Michael Jackson", "Prince", "David Bowie"],
                    correct: 1
                },
                {
                    question: "Which TV show features dragons and is based on a book series?",
                    options: ["The Witcher", "Game of Thrones", "Outlander", "The Crown"],
                    correct: 1
                },
                {
                    question: "What is the highest-grossing movie of all time?",
                    options: ["Titanic", "Avatar", "Avengers: Endgame", "Star Wars: The Force Awakens"],
                    correct: 1
                },
                {
                    question: "Which band's lead singer is Freddie Mercury?",
                    options: ["The Beatles", "Queen", "Led Zeppelin", "Pink Floyd"],
                    correct: 1
                }
            ]
        };

        return questionBank[category] || questionBank.general;
    }

    async startQuiz() {
        if (!this.selectedCategory) {
            alert('Please select a category first!');
            return;
        }

      
        await this.loadQuestions();

        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.startTime = Date.now();
        this.timeLeft = 30;

        this.showScreen('quiz');
        this.displayQuestion();
        this.startTimer();
        this.updateProgress();
    }

    showScreen(screenName) {
   
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.add('hidden');
        });

       
        document.getElementById(`${screenName}Screen`).classList.remove('hidden');
        this.currentScreen = screenName;
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        
      
        document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
        document.getElementById('totalQuestions').textContent = this.questions.length;
       
        document.getElementById('questionText').textContent = question.question;
     
        this.generateOptions(question.options);
        
       
        this.updateNavigationButtons();
        
      
        this.timeLeft = 30;
        this.updateTimer();
    }

    generateOptions(options) {
        const container = document.getElementById('optionsContainer');
        container.innerHTML = '';

        options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.dataset.index = index;
            
            
            if (this.userAnswers[this.currentQuestionIndex] !== undefined) {
                if (this.userAnswers[this.currentQuestionIndex] === index) {
                    optionElement.classList.add('selected');
                }
                if (index === this.questions[this.currentQuestionIndex].correct) {
                    optionElement.classList.add('correct');
                } else if (this.userAnswers[this.currentQuestionIndex] === index && 
                           this.userAnswers[this.currentQuestionIndex] !== this.questions[this.currentQuestionIndex].correct) {
                    optionElement.classList.add('incorrect');
                }
            }

            optionElement.innerHTML = `
                <div class="option-radio"></div>
                <span>${option}</span>
            `;

            optionElement.addEventListener('click', () => this.selectOption(index));
            container.appendChild(optionElement);
        });
    }

    selectOption(optionIndex) {
        
        if (this.userAnswers[this.currentQuestionIndex] !== undefined) {
            return;
        }

       
        this.userAnswers[this.currentQuestionIndex] = optionIndex;
        
        if (optionIndex === this.questions[this.currentQuestionIndex].correct) {
            this.score++;
        }

    
        this.showAnswerFeedback();
        
    
        this.updateProgress();
    }

    showAnswerFeedback() {
        const options = document.querySelectorAll('.option');
        const correctAnswer = this.questions[this.currentQuestionIndex].correct;
        const userAnswer = this.userAnswers[this.currentQuestionIndex];

        options.forEach((option, index) => {
            if (index === correctAnswer) {
                option.classList.add('correct');
            } else if (index === userAnswer && index !== correctAnswer) {
                option.classList.add('incorrect');
            }
        });

       
        options.forEach(option => {
            option.style.pointerEvents = 'none';
        });
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        prevBtn.disabled = this.currentQuestionIndex === 0;
        
        if (this.currentQuestionIndex === this.questions.length - 1) {
            nextBtn.textContent = 'Finish Quiz';
            nextBtn.innerHTML = '<i class="fas fa-check"></i> Finish Quiz';
        } else {
            nextBtn.textContent = 'Next';
            nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }

    nextQuestion() {
      
        if (this.userAnswers[this.currentQuestionIndex] === undefined) {
            alert('Please select an answer before continuing!');
            return;
        }

        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        } else {
            this.finishQuiz();
        }
    }

    startTimer() {
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimer();
            
            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    updateTimer() {
        const timerElement = document.getElementById('timer');
        timerElement.textContent = this.timeLeft;
        
       
        if (this.timeLeft <= 10) {
            timerElement.style.color = '#ef4444';
            timerElement.style.animation = 'pulse 1s infinite';
        }
    }

    timeUp() {
        clearInterval(this.timer);
        
        
        if (this.userAnswers[this.currentQuestionIndex] === undefined) {
            this.userAnswers[this.currentQuestionIndex] = Math.floor(Math.random() * 4);
        }
        
        
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
            this.startTimer();
        } else {
            this.finishQuiz();
        }
    }

    finishQuiz() {
        clearInterval(this.timer);
        
        
        const totalTime = Math.round((Date.now() - this.startTime) / 1000);
        const percentage = Math.round((this.score / this.questions.length) * 100);
        
    
        this.displayResults(percentage, totalTime);
        this.showScreen('results');
    }

    displayResults(percentage, totalTime) {
       
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('scorePercentage').textContent = `${percentage}%`;
        document.getElementById('correctAnswers').textContent = this.score;
        document.getElementById('totalQuestionsResult').textContent = this.questions.length;
        document.getElementById('timeTaken').textContent = `${totalTime}s`;
        
       
        document.getElementById('progressFill').style.width = `${percentage}%`;
        document.getElementById('progressText').textContent = `${percentage}%`;
        
        
        this.displayPerformanceMessage(percentage);
    }

    displayPerformanceMessage(percentage) {
        const messageContainer = document.getElementById('performanceMessage');
        let message = '';
        
        if (percentage >= 90) {
            message = `
                <h3>🎉 Outstanding Performance!</h3>
                <p>You're absolutely brilliant! Your knowledge is exceptional and you've shown mastery of this subject. Keep up the amazing work!</p>
            `;
        } else if (percentage >= 80) {
            message = `
                <h3>🌟 Excellent Work!</h3>
                <p>Fantastic job! You have a strong understanding of this topic and should be proud of your performance.</p>
            `;
        } else if (percentage >= 70) {
            message = `
                <h3>👍 Good Job!</h3>
                <p>Well done! You have a solid grasp of the material with room for improvement in some areas.</p>
            `;
        } else if (percentage >= 60) {
            message = `
                <h3>📚 Keep Learning!</h3>
                <p>Not bad! You have a basic understanding but could benefit from reviewing the material more thoroughly.</p>
            `;
        } else {
            message = `
                <h3>💪 Don't Give Up!</h3>
                <p>Every expert was once a beginner! Use this as a learning opportunity and try again. You'll improve with practice!</p>
            `;
        }
        
        messageContainer.innerHTML = message;
    }

    updateProgress() {
        if (this.currentScreen === 'quiz') {
            const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
            document.getElementById('progressFill').style.width = `${progress}%`;
            document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
        }
    }

    retakeQuiz() {
        this.showScreen('welcome');
        this.resetQuiz();
    }

    backToHome() {
        this.showScreen('welcome');
        this.resetQuiz();
    }

    resetQuiz() {
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.selectedCategory = null;
        this.timeLeft = 30;
        
       
        document.querySelectorAll('.option-card').forEach(card => {
            card.classList.remove('selected');
        });
        document.getElementById('startQuizBtn').disabled = true;
        document.getElementById('startQuizBtn').style.opacity = '0.5';
        document.getElementById('progressFill').style.width = '0%';
        document.getElementById('progressText').textContent = '0%';
        
       
        if (this.timer) {
            clearInterval(this.timer);
        }
    }

    showLoading(show) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (show) {
            loadingOverlay.classList.remove('hidden');
        } else {
            loadingOverlay.classList.add('hidden');
        }
    }
}


const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
`;
document.head.appendChild(style);


document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});


document.addEventListener('DOMContentLoaded', () => {
    
    const optionCards = document.querySelectorAll('.option-card');
    
    optionCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

  
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});


const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);