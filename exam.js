// script.js

// 1. GENERATE THE 30 QUESTION POOL ARRAY
const questionPool = [
    {
        question: " What fundamental distinction separates clustering from classification in machine learning workflows?",
        options: [" Classification handles continuous targets, whereas clustering handles discrete ordinal variables.", "Classification is a supervised task requiring predefined target labels, whereas clustering is an unsupervised task that groups unlabeled instances based on feature similarities.", "Classification relies entirely on distance metrics, while clustering uses decision trees exclusively.", "Clustering requires explicit ground-truth evaluation metrics during model training, unlike classification."],
        correctAnswer: 1
    },
    {
        question: "In the Breast Cancer dataset case study, what are the exact sample counts after executing a standard train_test_split (80/20 or default 75/25 with random_state=1 on 569 samples)?",
        options: ["500 training samples, 69 test samples", "426 training samples, 143 test samples (out of 569 total samples)", "300 training samples, 300 test samples", "250 training samples, 250 test samples"],
        correctAnswer: 1
    },
    {
        question: "When predicting cluster assignments for new unseen instances using `kmeans.predict(X_new)`, how does the model assign each new instance?",
        options: ["By re-running the full iterative training process including all historical data.", "By assigning each instance to the cluster with the nearest centroid based on minimum distance.", "By calculating a weighted average of all surrounding points regardless of centroids.", "By assigning instances randomly to ensure cluster sizes remain balanced."],
        correctAnswer: 1
    },
    {
        question: "What is the fundamental operational difference between Hard Clustering and Soft Clustering?",
        options: ["Hard clustering uses floating-point numbers; soft clustering uses integers.", "Hard clustering assigns each instance to a single cluster; soft clustering assigns a score/affinity per cluster.", " Hard clustering runs on GPU; soft clustering runs on CPU", " Hard clustering requires normalized features; soft clustering forbids feature scaling"],
        correctAnswer: 1
    },
    {
        question: "How can K-Means be utilized as an efficient Non-linear Dimensionality Reduction technique?",
        options: ["By replacing feature columns with binary flags indicating whether $k$ is even or odd.", "By transforming a high-dimensional dataset into a $k$-dimensional dataset where features represent distances to the $k$ centroids.", "By projecting points onto a 1D line passing through the global mean.", "By removing all instances located outside the main cluster center."],
        correctAnswer: 1
    },
    {
        question: "How does Novelty Detection handle rare instances compared to Anomaly Detection?",
        options: ["Novelty detection tolerates noisy training sets, whereas anomaly detection requires labeled target arrays.", "Novelty detection is strictly supervised, whereas anomaly detection is unsupervised.", "Novelty detection forces Euclidean vector lengths to equal 1.", "Novelty detection aims to identify new, valid patterns from a clean training set, whereas anomaly detection identifies deviations from standard baseline behavior in potentially noisy data."],
        correctAnswer: 3
    },
    {
        question: "Why is the Normalizer transformer considered highly specialized compared to column-based operations like StandardScaler ?",
        options: ["Because it automatically deletes rows that contain extreme outliers.", "Because it relies on calculating the median and interquartile range (IQR).", "Because it operates horizontally across rows, ensuring that each individual data point has a Euclidean length of 1, making it ideal when only angles and vector directions matter rather than absolute feature magnitudes", "Because it strictly requires a Gaussian distribution across columns."],
        correctAnswer: 2
    },
    {
        question: "A machine learning engineer is developing an image classification network where pixel intensities naturally range from 0 to 255. The downstream neural network requires all input values to sit within a strict, uniform bounded range to stabilize activation layers. Which scaling strategy should be selected?",
        options: ["Avoid scaling entirely, as neural networks are immune to feature ranges.", "RobustScaler, to calculate median deviations of the pixels.", "A horizontal row-based Normalizer to enforce angular vectors.", "MinMaxScaler, to cleanly transform the pixel feature ranges into a uniform scale between 0 and 1."],
        correctAnswer: 3
    },
    {
        question: "Under what condition does the iterative K-Means process terminate?",
        options: ["When WCSS reaches exactly zero.", " When all clusters contain an identical number of data points.", "When centroids stop moving (their locations stabilize) or maximum iteration limit is reached.", "When the Silhouette score drops below zero."],
        correctAnswer: 2
    },
    {
        question: " In an iteration of K-Means, Cluster 1 contains the points $(1, 2)$ and $(2, 5)$. What are the coordinates of the updated centroid?",
        options: ["$(3.0, 7.0)$", "$(1.5, 3.5)$", "$(1.0, 2.5)$", "$(2.0, 5.0)$"],
        correctAnswer: 1
    },
    {
        question: "Although convergence is guaranteed in K-Means, what major optimization risk exists?",
        options: ["The algorithm may oscillate endlessly between positive and negative centroids.", "The algorithm may converge to a local optimum rather than the global optimum due to unlucky random centroid initialization.", "WCSS may become negative if initial points are too far apart.", "Feature dimensions may collapse to zero."],
        correctAnswer: 1
    },
    {
        question: "What happens to the Inertia metric (WCSS) as the number of clusters $k$ increases?",
        options: ["It strictly increases.", "It strictly decreases (monotonically) toward zero.", "It remains constant.", "It oscillates unpredictably."],
        correctAnswer: 1
    },
    {
        question: "Under what condition is MinMaxScaler a mathematically superior choice over StandardScaler based on the assumptions of downstream models?",
        options: ["When the data must be centered perfectly at zero with an unconstrained variance.", "When the downstream model makes strict assumptions regarding a Gaussian (Normal) distribution.", "When the downstream model does not assume a specific statistical distribution but requires features bounded within a strict, uniform range, such as artificial neural networks or image processing pipelines.", "When the data contains extreme, unvalidated macro-outliers that must be preserved without distortion."],
        correctAnswer: 2
    },
    {
        question: "A data pipeline applies MinMaxScaler to a training dataset, calculating a specific feature range. When the fitted scaler is applied via .transform() to the isolated test set, several resulting values are found to be $-0.15$ and $1.22$. What does this mathematically indicate about the test set, and how should it be resolved?",
        options: ["It indicates a programming bug; MinMaxScaler strictly clamps all outputs to $[0, 1]$ regardless of input characteristics.", "It indicates that the test set features contain values that fall outside the minimum and maximum boundaries established by the training set; this is normal and prevents data leakage.", "It indicates data leakage; the scaler should be re-fitted on the test set separately to ensure alignment.", "It indicates that the data follows a strict Gaussian distribution and should have been processed with RobustScaler instead."],
        correctAnswer: 1
    },
    {
        question: "You are preprocessing a dataset where one specific feature represents financial transaction amounts. This feature exhibits a highly skewed distribution with extreme, valid macro-outliers due to occasional high-value institutional transfers. If you require a scaler that centers the data without allowing these extreme outliers to compress the variance of the typical consumer transactions, which tool should you select?",
        options: ["Normalizer, because it forces each individual sample to have a Euclidean length of 1.", "MinMaxScaler, because it preserves the exact relative distances between all points in a closed range.", "RobustScaler, because it uses the median and the interquartile range (IQR), making its scaling parameters resilient to extreme values.", "StandardScaler, because it guarantees a variance of exactly 1 regardless of outlier distribution."],
        correctAnswer: 2
    },
    {
        question: "What is Image Segmentation defined as in computer vision?",
        options: ["The process of rotating an image by 90 degrees. "," The task of partitioning a digital image into multiple segments (regions or pixel groups) to simplify analysis.", "Converting color images into 1-bit binary images.", "Objects Matrix", "Compressing image file format from PNG to JPEG."],
        correctAnswer: 1
    },
    {
        question: "Which of the following algorithms relies on a training process where each individual training example is accompanied by an explicit ground truth label, establishing a learned decision boundary to replicate labeling on new incoming data?",
        options: ["Unsupervised Association Rule Mining.", "Exploratory Dimensionality Reduction.", "Supervised Learning", "Hierarchical Cluster Binning."],
        correctAnswer: 2
    },
    {
        question: "When instantiating scaler = MinMaxScaler(), what is the default target feature range parameter configured in scikit-learn?",
        options: ["feature_range=(-1, 1)", "feature_range=(0, 1)", "feature_range=(0, 100)", "feature_range=(-inf, +inf)"],
        correctAnswer: 1
    },
    {
        question: "In the context of Image Segmentation, what characterizes Color Segmentation?",
        options: ["Assigning pixels belonging to the same object type to one segment.", "Filtering out black and white pixels from image arrays.", "Assigning pixels with similar color properties (RGB values) to the same segment regardless of spatial location or object type.", "All of the above"],
        correctAnswer: 2
    },
    {
        question: "State-of-the-art methods for Semantic and Instance Segmentation are primarily achieved using which technology?",
        options: [" Linear discriminant analysis (LDA).", " Complex deep learning architectures based on Convolutional Neural Networks (CNNs).", "Unsupervised K-Means clustering.", "Simple decision trees."],
        correctAnswer: 1
    },
    {
        question: "Mathematically, an unscaled feature with values in the millions dominates an SVM classifier's optimization process. What is the precise geometric mechanism causing this performance degradation?",
        options: ["The large-magnitude feature forces the RBF kernel to artificially compress all distance computations toward infinity.", "The SVM kernel calculates distances that skew the margin, causing the decision boundary to become highly sensitive to, and aligned with, the axis of the dominant feature.", "The unscaled feature causes the Euclidean length of every data point to equal exactly zero, neutralizing the support vectors.", "The optimization algorithm switches from an optimization objective to a descriptive clustering objective."],
        correctAnswer: 1
    },
    {
        question: "In a natural language processing pipeline, text documents are converted into high-dimensional term-frequency vectors. The absolute word counts vary dramatically based purely on document length, but the core analytical task depends entirely on the relative angles between document vectors rather than their absolute magnitudes. Which preprocessing transformer is mathematically tailored for this task?",
        options: ["StandardScaler, to center the word frequencies around a mean of zero.", "Normalizer, because it scales each data point independently so that its Euclidean length equals 1, isolating the angular relationships.", "MinMaxScaler, to compress all token frequencies between 0 and 1 across the column axis.", "RobustScaler, to eliminate the impact of rare vocabulary outliers across documents."],
        correctAnswer: 1
    },
    {
        question: " During Exploratory Data Analysis (EDA) of a used car dataset, an analyst observes that 'Vehicle Mileage' and 'Vehicle Age (in years)' exhibit a near-perfect linear negative correlation. In terms of unsupervised data transformations, what is the most efficient architectural recommendation before feeding this data into a downstream algorithm? ",
        options: ["Apply Normalizer to scale both features to a Euclidean length of 1.", "Use a dimensionality reduction algorithm to merge the correlated features into a single latent feature representing 'Wear and Tear'.", "Clone both features to double their mathematical weight during distance calculation.", "Force the dataset through an association rule mining model to establish itemset transactions."],
        correctAnswer: 1
    },
    {
        question: "During image segmentation reconstruction using K-Means, how is each pixel's original color updated?",
        options: [" It is replaced by the mean RGB value of its assigned cluster centroid.", "It is set to pure black $(0,0,0)$.", "It is multiplied by its spatial coordinate index.", " It is averaged with its 4 neighboring pixels "],
        correctAnswer: 0
    },
    {
        question: "In the ladybug segmentation experiment, why does the ladybug’s distinct red color get merged into background colors when using low cluster numbers?",
        options: ["Because red colors have lower numerical RGB values than green.", "Because the ladybug occupies a tiny spatial region (few pixels); K-Means minimizes global WCSS and favors larger color regions.", "Because Pillow strips red channel data during array loading.", "Because K-Means ignores red color vectors entirely."],
        correctAnswer: 1
    },
    {
        question: "What is Color Quantization in digital image processing?",
        options: ["Increasing image resolution by interpolating pixels.", "Reducing the number of unique colors used in an image while preserving its visual structure as closely as possible.", "Converting color channels into audio signals.", "Encrypting image arrays using random keys."],
        correctAnswer: 1
    },
    {
        question: "Why are distance-based kernel functions, such as the Support Vector Machine's Radial Basis Function (RBF) kernel, deeply sensitive to unscaled feature ranges?",
        options: ["Because the RBF kernel relies on labels to calculate decision hyperplanes.", "Because the RBF kernel depends on computing geometric distances between data points; without scaling, dimensions with numerically massive ranges contribute disproportionately to the distance metric, rendering smaller ranges obsolete.", "Because it forces all features to drop to a variance of zero.", "Because it transforms the classification task into an association rule sequence."],
        correctAnswer: 1
    },
    {
        question: "An engineer is developing a model to evaluate if incoming telemetry data from an aircraft belongs to the known operational distribution or if it represents an entirely foreign distribution. The base training set involves a multi-class dataset. Which framework maps directly to this task?",
        options: ["UNION ALL", "JOIN Operations", "SELECT MERGE", "HORIZONTAL COMBINE"],
        correctAnswer: 1
    },
    {
        question: "A data scientist applies K-Means clustering to an unlabeled corporate dataset and achieves an exceptionally high Silhouette Score. However, upon manual inspection, an expert domain analyst notes that the algorithm grouped the records based on arbitrary system-generated timestamp increments rather than actual underlying operational characteristics. Which core challenge of unsupervised learning does this scenario directly illustrate?",
        options: ["The computational inability of distance metrics to handle high-dimensional spaces.", "The lack of direct ground truth feedback, making models highly prone to prioritizing statistically dominant but semantically irrelevant features.", "The complete failure of iterative model building within exploratory data analysis.", "The architectural constraint where dimensionality reduction must precede clustering pipelines."],
        correctAnswer: 1
    },
    {
        question: " What happens to the Inertia metric (WCSS) as the number of clusters $k$ increases?",
        options: [" It strictly increases.", "It strictly decreases (monotonically) toward zero.", "It remains constant.", "It oscillates unpredictably"],
        correctAnswer: 1
    }
];

// 2. STATE MANAGEMENT
let currentQuestionIndex = 0;
let userAnswers = new Array(questionPool.length).fill(null);
let timerInterval = null;
let totalExamSeconds = 1800; // 30 Minutes default timer tracking mockup

// 3. UI ELEMENT REFERENCES
const loginScreen = document.getElementById('login-screen');
const examScreen = document.getElementById('exam-screen');
const resultScreen = document.getElementById('result-screen');

const loginForm = document.getElementById('login-form');
const clockDisplay = document.getElementById('live-clock');

const qText = document.getElementById('q-text');
const optionsBlock = document.getElementById('options-block');
const progressText = document.getElementById('progress-text');
const timerDisplay = document.getElementById('timer-display');
const btnHideTimer = document.getElementById('btn-hide-timer');

const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnSubmitExam = document.getElementById('btn-submit-exam');

const finalScoreValue = document.getElementById('final-score-value');
const memeImage = document.getElementById('meme-image');
const memeCaption = document.getElementById('meme-caption');

// 4. LIVE LOGIN PAGE CLOCK LOGIC
function updateLoginClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // hour '0' should be '12'
    const hoursStr = String(hours).padStart(2, '0');
    
    if (clockDisplay) {
        clockDisplay.textContent = `${hoursStr}:${minutes}:${seconds} ${ampm}`;
    }
}
setInterval(updateLoginClock, 1000);
updateLoginClock();

// 5. LOGIN FORM EVENT SUBMIT (No Validation Condition Execution)
loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); 
    // Transition straight to exam screen immediately as requested
    loginScreen.style.display = 'none';
    examScreen.style.display = 'block';
    startExamTimer();
    loadQuestion(0);
});

// 6. TIMER LOGIC
function startExamTimer() {
    timerInterval = setInterval(() => {
        if (totalExamSeconds <= 0) {
            clearInterval(timerInterval);
            calculateAndShowResults();
            return;
        }
        totalExamSeconds--;
        
        const hrs = String(Math.floor(totalExamSeconds / 3600)).padStart(2, '0');
        const mins = String(Math.floor((totalExamSeconds % 3600) / 60)).padStart(2, '0');
        const secs = String(totalExamSeconds % 60).padStart(2, '0');
        
        timerDisplay.textContent = `Time left ${hrs}:${mins}:${secs}`;
    }, 1000);
}

btnHideTimer.addEventListener('click', () => {
    if (timerDisplay.style.visibility === 'hidden') {
        timerDisplay.style.visibility = 'visible';
        btnHideTimer.textContent = 'Hide';
    } else {
        timerDisplay.style.visibility = 'hidden';
        btnHideTimer.textContent = 'Show';
    }
});

// 7. QUESTION LOADER & RENDERING MECHANISM
function loadQuestion(index) {
    const cardElement = document.getElementById('question-card');
    cardElement.style.opacity = '0';
    cardElement.style.transform = 'translateY(8px)';
    
    setTimeout(() => {
        currentQuestionIndex = index;
        const qData = questionPool[index];

        // Only show mock image diagram on question 1 to match blueprint screenshot reference perfectly
        const diagramBox = document.getElementById('diagram-box');
        if (index === 0) {
            diagramBox.style.display = 'flex';
        } else {
            diagramBox.style.display = 'none';
        }

        // Render question text data safely
        qText.textContent = `${index + 1}. ${qData.question}`;
        
        // Render progress bar tags status tracking
        progressText.textContent = `Question ${index + 1} of ${questionPool.length}`;
        
        // Clear old radio fields
        optionsBlock.innerHTML = '';
        
        // Build choice options list
        const alphabetArr = ['a', 'b', 'c', 'd'];
        qData.options.forEach((opt, optIdx) => {
            const row = document.createElement('div');
            row.className = 'option-row';
            
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `exam-option`;
            radio.id = `opt-${optIdx}`;
            radio.value = optIdx;
            
            // Re-apply memory stored selection maps if matching active path
            if (userAnswers[index] !== null && userAnswers[index] === optIdx) {
                radio.checked = true;
            }
            
            // Save state selection on directly choosing standard row
            row.addEventListener('click', () => {
                radio.checked = true;
                userAnswers[currentQuestionIndex] = optIdx;
            });
            
            const label = document.createElement('label');
            label.className = 'option-label';
            label.htmlFor = `opt-${optIdx}`;
            label.textContent = ` ${alphabetArr[optIdx]}.  ${opt}`;
            
            row.appendChild(radio);
            row.appendChild(label);
            optionsBlock.appendChild(row);
        });

        // Navigation state bounds logic controls
        btnPrev.disabled = index === 0;
        
        if (index === questionPool.length - 1) {
            btnNext.style.display = 'none';
            btnSubmitExam.style.display = 'inline-block';
        } else {
            btnNext.style.display = 'inline-block';
            btnSubmitExam.style.display = 'none';
        }

        cardElement.style.opacity = '1';
        cardElement.style.transform = 'translateY(0)';
    }, 150);
}

// 8. NAVIGATION EVENT WIREUPS
btnNext.addEventListener('click', () => {
    if (currentQuestionIndex < questionPool.length - 1) {
        loadQuestion(currentQuestionIndex + 1);
    }
});

btnPrev.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        loadQuestion(currentQuestionIndex - 1);
    }
});

btnSubmitExam.addEventListener('click', () => {
    if (confirm("Are you sure you want to finalize and submit your exam paper?")) {
        calculateAndShowResults();
    }
});

// 9. SCORE PROCESSING & CONDITIONAL MEME DISPATCH LOGIC
function calculateAndShowResults() {
    clearInterval(timerInterval);
    
    let totalScore = 0;
    questionPool.forEach((q, idx) => {
        if (userAnswers[idx] !== null && parseInt(userAnswers[idx]) === q.correctAnswer) {
            totalScore++;
        }
    });

    // Display values to UI
    finalScoreValue.textContent = `${totalScore} / ${questionPool.length}`;
    
    // Evaluate Meme Rules Threshold constraints
    if (totalScore < 10) {
        memeImage.src = "0.jpeg";
        memeCaption.textContent = "بتعوض عالسكند 😭";
    } else if (totalScore >= 10 && totalScore <= 20) {
        memeImage.src = "1.jpeg";
        memeCaption.textContent = "Not great, not terrible. Completely average. 😐";
    } else {
        memeImage.src = "55.jpeg";
        memeCaption.textContent = "Outstanding Performance! Absolute Academic Weapon! 🔥🏆";
    }

    // View layout switches
    examScreen.style.display = 'none';
    resultScreen.style.display = 'flex';
}