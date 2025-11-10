function showNextPage(page) {
    // Add a smooth transition effect
    document.body.style.opacity = '0.7';
    setTimeout(() => {
        window.location.href = page;
    }, 300);
}

// Quiz functionality
let currentQuestionIndex = 0;
let score = 0;
let questions = [
    {
        question: "Apa tantangan utama pendidikan vokasi di Indonesia menurut laporan World Bank?",
        options: ["Kurangnya siswa", "Kesenjangan kurikulum dengan industri", "Terlalu banyak sekolah vokasi", "Gaji guru yang terlalu tinggi"],
        correct: 1,
        explanation: "World Bank Indonesia Skills Report (2021) menunjukkan bahwa 55% lulusan vokasi kesulitan mendapatkan pekerjaan karena kesenjangan kurikulum dengan kebutuhan industri."
    },
    {
        question: "Berapa persen kesenjangan keterampilan di Indonesia menurut ADB (2021)?",
        options: ["20%", "38%", "55%", "70%"],
        correct: 1,
        explanation: "ADB melaporkan kesenjangan keterampilan di Indonesia mencapai 38% dari total angkatan kerja, dengan sektor manufaktur dan IT paling terdampak."
    },
    {
        question: "Program apa yang berhasil meningkatkan keterserapan lulusan vokasi dari 62% menjadi 82%?",
        options: ["Program Merdeka Belajar", "Program Link and Match", "Program Kartu Prakerja", "Program Beasiswa Unggulan"],
        correct: 1,
        explanation: "Program Link and Match telah menjalin kemitraan antara 2.200 SMK dengan 1.600 perusahaan, meningkatkan keterserapan lulusan dari 62% menjadi 82%."
    },
    {
        question: "Negara mana yang menjadi contoh sukses sistem dual education dengan tingkat pengangguran hanya 3.0%?",
        options: ["Singapura", "Jerman", "Jepang", "Korea Selatan"],
        correct: 1,
        explanation: "Jerman memiliki sistem dual education yang menciptakan 1.4 juta tenaga terampil per tahun dengan tingkat pengangguran hanya 3.0%."
    },
    {
        question: "Menurut World Economic Forum, berapa persen keterampilan pekerja yang akan berubah dalam 5 tahun ke depan?",
        options: ["20%", "30%", "40%", "50%"],
        correct: 2,
        explanation: "World Economic Forum Future of Jobs Report (2021) menyatakan bahwa 40% keterampilan pekerja akan berubah secara signifikan dalam 5 tahun ke depan."
    },
    {
        question: "Apa yang menjadi fokus utama pengembangan keterampilan abad ke-21 dalam pendidikan vokasi?",
        options: ["Hanya keterampilan teknis", "Soft skills dan digital literacy", "Bahasa asing saja", "Olahraga dan seni"],
        correct: 1,
        explanation: "Pendidikan vokasi masa depan harus fokus pada pengembangan soft skills seperti critical thinking, komunikasi digital, adaptability, dan digital literacy."
    },
    {
        question: "Berapa target keterserapan lulusan vokasi Indonesia di tahun 2045?",
        options: ["80%", "85%", "90%", "95%"],
        correct: 3,
        explanation: "Visi pendidikan vokasi Indonesia 2045 menargetkan tingkat keterserapan lulusan 95% dalam waktu 3 tahun pasca kelulusan."
    },
    {
        question: "Apa yang menjadi prioritas utama transformasi digital pendidikan vokasi?",
        options: ["Pengadaan komputer saja", "Platform e-learning terintegrasi", "Membuat website sekolah", "Membeli proyektor"],
        correct: 1,
        explanation: "Transformasi digital mencakup pengembangan platform pembelajaran digital terintegrasi, VR/AR untuk simulasi praktik, dan integrasi AI dalam pembelajaran."
    },
    {
        question: "Berapa jumlah tenaga terampil digital yang ditargetkan dihasilkan per tahun di Indonesia 2045?",
        options: ["1 juta", "3 juta", "5 juta", "10 juta"],
        correct: 2,
        explanation: "Indonesia menargetkan menghasilkan 5 juta tenaga terampil digital per tahun pada tahun 2045."
    },
    {
        question: "Apa yang menjadi indikator keberhasilan pendidikan vokasi masa depan?",
        options: ["Jumlah siswa saja", "Kualitas dan relevansi dengan industri", "Bangunan sekolah yang bagus", "Seragam yang modern"],
        correct: 1,
        explanation: "Keberhasilan pendidikan vokasi diukur dari kualitas pembelajaran, relevansi kurikulum dengan industri, dan keterserapan lulusan di dunia kerja."
    }
];

function loadQuestion() {
    const questionElement = document.getElementById('question');
    const optionsElement = document.getElementById('options');
    const counterElement = document.getElementById('question-counter');
    const progressFill = document.getElementById('progress-fill');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    if (currentQuestionIndex < questions.length) {
        const currentQuestion = questions[currentQuestionIndex];
        counterElement.textContent = `Pertanyaan ${currentQuestionIndex + 1} dari ${questions.length}`;
        questionElement.textContent = currentQuestion.question;

        optionsElement.innerHTML = '';
        currentQuestion.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.textContent = option;
            optionDiv.onclick = () => selectOption(index);
            optionsElement.appendChild(optionDiv);
        });

        progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

        // Update button states
        prevBtn.disabled = currentQuestionIndex === 0;
        nextBtn.textContent = currentQuestionIndex === questions.length - 1 ? 'Selesai' : 'Pertanyaan Selanjutnya';
    } else {
        showResult();
    }
}

function selectOption(selectedIndex) {
    const currentQuestion = questions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');

    options.forEach((option, index) => {
        if (index === currentQuestion.correct) {
            option.classList.add('correct');
        } else if (index === selectedIndex && index !== currentQuestion.correct) {
            option.classList.add('incorrect');
        }
    });

    if (selectedIndex === currentQuestion.correct) {
        score++;
    }

    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 2000);
}

function showResult() {
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('result').classList.remove('hidden');

    const scoreDisplay = document.getElementById('score-display');
    const feedback = document.getElementById('feedback');
    const recommendations = document.getElementById('recommendations');

    const percentage = Math.round((score / questions.length) * 100);
    scoreDisplay.innerHTML = `<h4>Skor Anda: ${score}/${questions.length} (${percentage}%)</h4>`;

    if (percentage >= 80) {
        feedback.innerHTML = '<p>🎉 Excellent! Anda memiliki pemahaman yang sangat baik tentang tantangan dan arah masa depan pendidikan vokasi di Indonesia.</p>';
        recommendations.innerHTML = '<p>💡 Rekomendasi: Bagikan pengetahuan Anda dengan orang lain dan ikuti perkembangan terkini di bidang pendidikan vokasi.</p>';
    } else if (percentage >= 60) {
        feedback.innerHTML = '<p>👍 Good! Anda memiliki pemahaman yang cukup baik. Ada beberapa area yang perlu diperdalam.</p>';
        recommendations.innerHTML = '<p>💡 Rekomendasi: Baca kembali materi tentang tantangan spesifik dan solusi yang diusulkan untuk pendidikan vokasi.</p>';
    } else {
        feedback.innerHTML = '<p>📚 Anda perlu memperdalam pemahaman tentang pendidikan vokasi. Jangan khawatir, ini kesempatan untuk belajar lebih banyak!</p>';
        recommendations.innerHTML = '<p>💡 Rekomendasi: Kembali ke halaman Pengantar, Tantangan, dan Arah Masa Depan untuk mempelajari materi lebih detail.</p>';
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById('result').classList.add('hidden');
    document.getElementById('quiz-container').style.display = 'block';
    loadQuestion();
}

// Initialize quiz when page loads
if (document.getElementById('quiz-container')) {
    document.addEventListener('DOMContentLoaded', loadQuestion);
    document.getElementById('next-btn').addEventListener('click', () => {
        currentQuestionIndex++;
        loadQuestion();
    });
    document.getElementById('prev-btn').addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            loadQuestion();
        }
    });
    document.getElementById('restart-btn').addEventListener('click', restartQuiz);
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to menu cards
    const menuCards = document.querySelectorAll('.menu-card');
    menuCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });

    // Add click effect to next buttons
    const nextButtons = document.querySelectorAll('.next-btn-card');
    nextButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

// Back to Top Button
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '↑';
backToTopBtn.id = 'back-to-top';
backToTopBtn.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 20px;
    background: #007bff;
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 20px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
`;
backToTopBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
document.body.appendChild(backToTopBtn);

// Show/Hide Back to Top Button
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
    } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
    }
});

// Floating Index Menu
const floatingMenuBtn = document.createElement('button');
floatingMenuBtn.innerHTML = '☰';
floatingMenuBtn.id = 'floating-menu-btn';
floatingMenuBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #28a745;
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 20px;
    cursor: pointer;
    z-index: 1000;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
`;
document.body.appendChild(floatingMenuBtn);

const floatingMenu = document.createElement('div');
floatingMenu.id = 'floating-menu';
floatingMenu.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 20px;
    background: white;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 10px;
    display: none;
    z-index: 1001;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    min-width: 200px;
`;
floatingMenu.innerHTML = `
    <div style="margin-bottom: 10px; font-weight: bold;">Menu Navigasi</div>
    <button class="menu-item" onclick="window.location.href='index.html'">Beranda</button>
    <button class="menu-item" onclick="window.location.href='pengantar.html'">Pengantar</button>
    <button class="menu-item" onclick="window.location.href='tantangan.html'">Tantangan</button>
    <button class="menu-item" onclick="window.location.href='arah-masa-depan.html'">Arah Masa Depan</button>
    <button class="menu-item" onclick="window.location.href='kuis.html'">Evaluasi</button>
`;
document.body.appendChild(floatingMenu);

floatingMenuBtn.onclick = () => {
    floatingMenu.style.display = floatingMenu.style.display === 'block' ? 'none' : 'block';
};

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!floatingMenu.contains(e.target) && e.target !== floatingMenuBtn) {
        floatingMenu.style.display = 'none';
    }
});

// Add CSS for fade-in animation and menu items
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        animation: fadeIn 0.6s ease-out forwards;
        opacity: 0;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .option {
        background: #f8f9fa;
        border: 2px solid #e9ecef;
        padding: 15px;
        margin: 10px 0;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .option:hover {
        background: #e9ecef;
        border-color: #007bff;
    }

    .option.correct {
        background: #d4edda;
        border-color: #28a745;
        color: #155724;
    }

    .option.incorrect {
        background: #f8d7da;
        border-color: #dc3545;
        color: #721c24;
    }

    .menu-item {
        display: block;
        width: 100%;
        padding: 8px 12px;
        margin: 5px 0;
        background: #f8f9fa;
        border: 1px solid #ddd;
        border-radius: 4px;
        cursor: pointer;
        text-align: left;
        transition: background 0.3s ease;
    }

    .menu-item:hover {
        background: #e9ecef;
    }
`;
document.head.appendChild(style);
