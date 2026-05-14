document.querySelectorAll(".accordion").forEach(item => {

item.addEventListener("click", function(e){

e.stopPropagation();

this.classList.toggle("active");

});

});

let currentDate = new Date(2025, 7);
let startDate = new Date(2025, 7);
let endDate = new Date(2026, 2);

// ✅ tasks (jitne chaho add karo)
    let tasks = [
        "Vowel Balance",
        "Base Check",
        "Fibonacci Sequence",
        "SPACEJAM",
        "Jbelmud Text",
        "Anagram Checker",
        "Targeted Sum",
        "Factorializer",
        "Sum of Squares",
        "3 Strikes",
        "Mile Pace",
        "Message Decoder",
        "Unnatural Prime",
        "Character Battle",
        "camelCase",
        "Reverse Parenthesis",
        "Unorder of Operations",
        "Second Best",
        "Candlelight",
        "Array Duplicates",
        "Hex Generator"
];

    let task1 = [
        "Tribonacci Sequence",
        "RGB to Hex",
        "Pangram",
        "Vowel Repeater",
        "IPv4 Validator",
        "Matrix Rotate",
        "Roman Numeral Parser",
        "Acronym Builder",
        "Unique Characters",
        "Array Diff",
        "Reverse Sentence",
        "Screen Time",
        "Missing Numbers",
        "Word Frequency",
        "Thermostat Adjuster",
        "Sentence Capitalizer",
        "Slug Generator",
        "Fill The Tank",
        "Photo Storage",
        "File Storage",
        "Video Storage",
        "Digits vs Letters",
        "String Mirror",
        "Perfect Square",
        "2nd Largest",
        "Caught Speeding",
        "Spam Detector",
        "CSV Header Parser",
        "Longest Word",
        "Phone Number Formatter",
    ];

    let task2 = [
        "Binary to Decimal",
        "Decimal to Binary",
        "P@ssword Str3ngth!",
        "Space Week Day 1:Stellar Classification",
        "Space Week Day 2:Exoplanet",
        "Space Week Day 3:Phone Home",
        "Space Week Day 4:Landing Spot",
        "Space Week Day 5:Goldilocks",
        "Space Week Day 6:Moon Phase",
        "Space Week Day 7:Launch Fuel",
        "Hex to Decimal",
        "Battle of Words",
        "24 to 12",
        "String Count",
        "HTML Tag Stripper",
        "Email Validator",
        "Credit Card Masker",
        "Missing Socks",
        "HTML Attribute Extractor",
        "Tip Calculator",
        "Thermostat Adjuster 2",
        "Speak Wisely, You Must",
        "Favorite Songs",
        "Hidden Treasure",
        "Complementary DNA",
        "Duration Formatter",
        "Integer Sequence",
        "Navigator",
        "Email Sorter",
        "Nth Prime",
        "SpOoky~CaSe",
    ];

    let task3 = [
        "Signature Validation",
        "Infected",
        "Word Counter",
        "Image Search",
        "Matrix Builder",
        "Weekday Finder",
        "Counting Cards",
        "Character Limit",
        "Word Search",
        "Extension Extractor",
        "Vowels and Consonants",
        "Email Signature Generator",
        "Array Shift",
        "Is It the Weekend?",
        "GCD",
        "Rectangle Count",
        "Fingerprint Test",
        "100 Characters",
        "Markdown Heading Converter",
        "Longest Word",
        "LCM",
        "Recipe Scaler",
        "Character Count",
        "Message Validator",
        "FizzBuzz",
        "BuzzFizz",
        "What's My Age Again",
        "Word Guesser",
        "Ball Trajectory",
        "AI Detector",
    ];

    let task4 = [
        "Miles to Kilometers",
        "Camel to Snake",
        "Markdown Order List Item Converted",
        "Permutation Count",
        "Symmetric Difference",
        "Date Formatter",
        "String Compression",
        "Pounds to Kilograms",
        "Most Frequent",
        "Markdown Bold Parser",
        "Roman Numeral Builder",
        "Inventory Update",
        "Game of Life",
        "Capitalize It",
        "Speed Check",
        "Consonant Count",
        "Markdown Blockquote Parser",
        "Checkerboard",
        "Pairwise",
        "Purge Most Frequent",
        "Daylight Hours",
        "Traveling Shopper",
        "Re: Fwd: Fw: Count",
        "Markdown Image Parser",
        "Snowflake",
        "Sum of Divisors",
        "Rock, Paper, Scissors",
        "SCREAMING_SNAKE_CASE",
        "Takeoff Fuel",
        "Sum the String",
        "Markdown Italic Parser",
    ]

    let task5 = [
        "Resolution Streak",
        "Nth Fibonacci Number",
        "Left-Handed Seat at the Table",
        "Leap Year Calculator",
        "Tire Pressure",
        "vOwElcAsE",
        "Markdown Unordered List Parser",
        "Sorted Array?",
        "Circular Prime",
        "Tic-Tac-Toe",
        "Par for the Hole",
        "Plant the Crop",
        "Odd or Even?",
        "Markdown Link Parser",
        "Array Swap",
        "Integer Hypotenuse",
        "Knight Moves",
        "Free Shipping",
        "Energy Consumption",
        "Consonant Case",
        "Markdown Inline Code Parser",
        "Class Average",
        "Hex Validator",
        "Bingo! Letter",
        "Scaled Image",
        "FizzBuzz Mini",
        "Odd or Even Day",
        "Flatten the Array",
        "Letters-Numbers",
        "Valid Pawn Moves",
        "Zodiac Finder",
    ]

    let task6 = [
        "Digital Detox",
        "Groundhog Day",
        "String Mirror",
        "Truncate the Text",
        "Pocket Change",
        "2026 Winter Games Day 1:opening Da...",
        "2026 Winter Games Day 2:Snowboardi...",
        "2026 Winter Games Day 3:Biathlon",
        "2026 Winter Games Day 4:Ski Jumpin...",
        "2026 Winter Games Day 5:Cross_Coun...",
        "2026 Winter Games Day 6:Figure Skat....",
        "2026 Winter Games Day 7:Speed Skat...",
        "2026 Winter Games Day 8:Luge",
        "2026 Winter Games Day 9:Skeleton",
        "2026 Winter Games Day 10:Alpine Sk...",
        "2026 Winter Games Day 11:Ice Hocke...",
        "2026 Winter Games Day 12:Bobsled",
        "2026 Winter Games Day 13:Nordic Co...",
        "2026 Winter Games Day 14:Ski Mount...",
        "2026 Winter Games Day 15:Freestyle...",
        "2026 Winter Games Day 16:Curling",
        "2026 Winter Games Day 17:Closing D...",
        "Blood Type Compatibility",
        "Business Day Count",
        "Sequential Difference",
        "Letter and Number Count",
        "Matrix Shift",
        "Add Punctuation",
    ];

    let task7 = [
        "Flattened",
        "Sum the Letters",
        "Perfect Cube Count",
        "Playing Card Values",
        "Smallest Gap",
        "Trial Traversal",
        "Element Size",
        "HSL Validator",
        "Array Sum",
        "Array Insertion",
        "Word Length Converter",
        "Domino Chain Validator",
        "Parking Fee Calculator",
        "Pi Day",
        "Captured Chess Pieces",
        "Evenly Divisible",
        "Anniversary Milestones",
        "Largest Number",
        "Inverted Matrix",
        "Equinox Shadows",
        "QR Decoder",
        "Coffee Roast Detector",
        "No Consecutive Repeats",
        "Passing Exam Count",
        "Cooldown Time",
        "Movie Night",
        "Truncate the Text 2",
        "Pascal's Triangle Row",
        "ISBN-10 Validator",
        "Due Date",
        "Wake-Up Alarm",
    ]
function renderCalendar() {

    let month = currentDate.toLocaleString("default", { month: "long" });
    let year = currentDate.getFullYear();

    document.getElementById("monthYear").innerText = month + " " + year;

    let monthIndex = currentDate.getMonth();

    let firstDay = new Date(year, monthIndex, 1).getDay();
    let totalDays = new Date(year, monthIndex + 1, 0).getDate();

    let container = document.getElementById("calendarDates");
    container.innerHTML = "";

    // empty boxes (start offset)
    for (let i = 0; i < firstDay; i++) {
        container.innerHTML += `<div class="empty"></div>`;
    }

    let taskIndex = 0;

    // dates loop
    for (let i = 1; i <= totalDays; i++) {

        let content = `<span class="date">${i}</span>`;


        // August (monthIndex = 7)
        if (monthIndex === 7) {

            if(i > 10 && taskIndex < tasks.length){
                content += `
                <span class="count">#${taskIndex + 1}</span>
                <p>${tasks[taskIndex] || ""}</p>
                <div class="circles"></div>
            `;

            taskIndex++;
            }
        }

        // September (monthIndex === 8)
        else if (monthIndex === 8){

            if (taskIndex < task1.length) {

            content += `
                <span class="count">#${taskIndex + 22}</span>
                <p>${task1[taskIndex] || ""}</p>
                <div class="circles"></div>
            `;

            taskIndex++;
        }
        }

        else if (monthIndex === 9){

            if (taskIndex < task2.length){
                content += `
                    <span class="count">#${taskIndex + 52}</span>
                    <p>${task2[taskIndex] || ""}</p>
                    <div class="circles"</div>`;
                
                taskIndex++;
            }
        }

        else if (monthIndex === 10){

            if (taskIndex < task3.length){
                content +=`
                    <span class="count">#${taskIndex + 83}</span>
                    <p>${task3[taskIndex] || ""}</p>
                    <div class="circles"></div>`;

                taskIndex++;
            }

        }

        else if (monthIndex === 11){

            if (taskIndex < task4.length){
                content +=`
                <span class="count">#${taskIndex + 113}</span>
                <p>${task4[taskIndex] || ""}</p>
                <div class="circles"></div>`

                taskIndex++;
            }
        }

        else if (monthIndex === 0) {

            if (taskIndex < task5.length){
                content +=`
                <span class="count">#${taskIndex + 144}</span>
                <p>${task5[taskIndex] || ""}</p>
                <div class="circles"></div>`

                taskIndex++;
            }
        }

        else if (monthIndex === 1) {

            if (taskIndex < task6.length){
                content +=`
                <span class="count">#${taskIndex + 175}</span>
                <p>${task6[taskIndex] || ""}</p>
                <div class="circles"></div>`

                taskIndex++;
            }
        }

        else if (monthIndex === 2) {

            if (taskIndex < task7.length){
                content +=`
                <span class="count">#${taskIndex + 203}</span>
                <p>${task7[taskIndex] || ""}</p>
                <div class="circles"></div>`

                taskIndex++;
            }
        }


        container.innerHTML += `<div class="box">${content}</div>`;
    }

    updateButtons();
}

    function nextMonth() {
        if (currentDate < endDate) {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
    }
    }

    function prevMonth() {
        if (currentDate > startDate) {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
        }
        
    }

    renderCalendar();

function updateButtons() {
    let prevBtn = document.getElementById("prevBtn");
    let nextBtn = document.getElementById("nextBtn");

    prevBtn.disabled = currentDate.getTime() === startDate.getTime();
    nextBtn.disabled = currentDate.getTime() === endDate.getTime();
}