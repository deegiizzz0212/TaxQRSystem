
"use strict";

// ======================================
// TAX QR SYSTEM - INFORMATION DATABASE
// ======================================

const informationData = {
    mission: {
        title: "🎯 Эрхэм зорилго",
        description: "Сонгинохайрхан дүүргийн Татварын хэлтсийн эрхэм зорилго, чиг үүргийн мэдээлэл.",
        items: [
            {
                name: "Байгууллагын үндсэн чиг үүрэг",
                detail: "Татварын хууль тогтоомжийн хэрэгжилтийг хангах, татвар төлөгчдөд үйлчилгээг хүртээмжтэй хүргэх, татварын боловсролыг дээшлүүлэхэд чиглэнэ."
            },
            {
                name: "Иргэдэд үзүүлэх үйлчилгээ",
                detail: "Татвар төлөгчдөд мэдээлэл, зөвлөгөө өгөх, татварын бүртгэл болон тайлагналтай холбоотой үйлчилгээг хүргэнэ."
            }
        ]
    },

    report: {
        title: "📊 Тайлан, үнэлгээ",
        description: "Байгууллагын үйл ажиллагааны тайлан, үнэлгээтэй холбоотой мэдээлэл.",
        items: [
            {
                name: "Үйл ажиллагааны тайлан",
                detail: "Байгууллагын тухайн жилийн үйл ажиллагааны тайлан, хэрэгжилтийн мэдээллийг энд байршуулна."
            },
            {
                name: "Гүйцэтгэлийн үнэлгээ",
                detail: "Үйл ажиллагааны үр дүн, зорилтын хэрэгжилтийн талаарх мэдээллийг энд байршуулна."
            }
        ]
    },

    complaint: {
        title: "📝 Өргөдөл, гомдол",
        description: "Иргэд өргөдөл, гомдол гаргахтай холбоотой мэдээлэл.",
        items: [
            {
                name: "Өргөдөл, хүсэлт гаргах",
                detail: "Өргөдөл, хүсэлтээ холбогдох байгууллагад бичгээр болон албан ёсны цахим сувгаар гаргана."
            },
            {
                name: "Гомдол гаргах",
                detail: "Татварын үйлчилгээтэй холбоотой санал, гомдлоо холбогдох нэгжид гаргаж шийдвэрлүүлэх боломжтой."
            },
            {
                name: "Анхаарах зүйл",
                detail: "Өргөдөл, гомдолдоо овог нэр, холбоо барих мэдээлэл, асуудлын тайлбараа тодорхой бичнэ үү."
            }
        ]
    },

    antiCorruption: {
        title: "⚖️ Авлигын эсрэг үйл ажиллагаа",
        description: "Авлигаас урьдчилан сэргийлэх, шударга байдлыг дэмжих мэдээлэл.",
        items: [
            {
                name: "Авлигын эсрэг бодлого",
                detail: "Төрийн үйлчилгээг ил тод, шударга, хариуцлагатай хүргэх зарчмыг баримтална."
            },
            {
                name: "Мэдээлэл өгөх",
                detail: "Авлига, ашиг сонирхлын зөрчилтэй холбоотой асуудлаар холбогдох эрх бүхий байгууллагад мэдээлэл гаргаж болно."
            }
        ]
    },

    transparency: {
        title: "🏛️ Үйл ажиллагааны ил тод байдал",
        description: "Байгууллагын үйл ажиллагаа, шийдвэр болон нээлттэй мэдээлэл.",
        items: [
            {
                name: "Байгууллагын үйл ажиллагаа",
                detail: "Байгууллагын бүтэц, чиг үүрэг, үйл ажиллагааны талаарх мэдээллийг энд байршуулна."
            },
            {
                name: "Хүний нөөцийн мэдээлэл",
                detail: "Хүний нөөцийн бодлого, сонгон шалгаруулалттай холбоотой мэдээллийг энд байршуулна."
            },
            {
                name: "Ил тод мэдээлэл",
                detail: "Хуулиар нээлттэй байхаар заасан мэдээллийг холбогдох журмын дагуу нийтэлнэ."
            }
        ]
    },

    procurement: {
        title: "📋 Худалдан авах ажиллагаа",
        description: "Байгууллагын худалдан авах ажиллагааны мэдээлэл.",
        items: [
            {
                name: "Төлөвлөгөө",
                detail: "Худалдан авах ажиллагааны батлагдсан төлөвлөгөө, мэдээллийг энд байршуулна."
            },
            {
                name: "Тендерийн мэдээлэл",
                detail: "Зарлагдсан тендер болон холбогдох мэдээллийг энд байршуулна."
            },
            {
                name: "Үр дүн",
                detail: "Худалдан авах ажиллагааны үр дүн, тайланг энд байршуулна."
            }
        ]
    },

    budget: {
        title: "💰 Төсөв, санхүү",
        description: "Байгууллагын төсөв, санхүүгийн мэдээлэл.",
        items: [
            {
                name: "Төсвийн мэдээлэл",
                detail: "Батлагдсан төсөв, төсвийн хуваарилалт болон хэрэгжилтийн мэдээллийг энд байршуулна."
            },
            {
                name: "Санхүүгийн тайлан",
                detail: "Санхүүгийн тайлан, холбогдох мэдээллийг энд байршуулна."
            }
        ]
    },

    glass: {
        title: "🔍 Шилэн данс",
        description: "Төсөв, санхүүгийн мэдээллийн ил тод байдлыг хангах шилэн дансны мэдээлэл.",
        items: [
            {
                name: "Шилэн дансны мэдээлэл",
                detail: "Байгууллагын шилэн дансны мэдээллийг албан ёсны цахим системээс харах боломжтой.",
                link: "https://shilendans.gov.mn/"
            }
        ]
    },

    contact: {
        title: "📞 Холбоо барих",
        description: "Сонгинохайрхан дүүргийн Татварын хэлтсийн холбоо барих мэдээлэл.",
        items: [
            {
                name: "Утас",
                detail: "89836626"
            },
            {
                name: "Ажиллах цаг",
                detail: "Даваа–Баасан: 08:00–17:00"
            },
            {
                name: "Хаяг",
                detail: "Улаанбаатар хот, Сонгинохайрхан дүүрэг, 18-р хороо."
            }
        ]
    }
};


// ======================================
// HTML SECURITY
// ======================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];
    });
}


// ======================================
// HOME
// ======================================

function goHome() {
    const informationSection = document.getElementById("informationSection");
    const searchResults = document.getElementById("searchResults");
    const navMenu = document.getElementById("navMenu");

    if (informationSection) {
        informationSection.hidden = true;
    }

    if (searchResults) {
        searchResults.hidden = true;
    }

    if (navMenu) {
        navMenu.classList.remove("active");
    }

    const services = document.getElementById("services");

    if (services) {
        services.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// ======================================
// CATEGORY DETAILS
// ======================================

function showCategory(category) {
    const data = informationData[category];

    if (!data) {
        return;
    }

    const content = document.getElementById("informationContent");

    if (!content) {
        return;
    }

    const itemsHTML = data.items.map(function(item) {
        let linkHTML = "";

        if (item.link) {
            linkHTML = `
                <a href="${escapeHTML(item.link)}"
                   target="_blank"
                   rel="noopener noreferrer">
                    Албан ёсны системд нэвтрэх →
                </a>
            `;
        }

        return `
            <div class="information-item">
                <h3>${escapeHTML(item.name)}</h3>
                <p>${escapeHTML(item.detail)}</p>
                ${linkHTML}
            </div>
        `;
    }).join("");

    content.innerHTML = `
        <h2>${escapeHTML(data.title)}</h2>
        <p>${escapeHTML(data.description)}</p>
        ${itemsHTML}
    `;

    const searchResults = document.getElementById("searchResults");
    const informationSection = document.getElementById("informationSection");

    if (searchResults) {
        searchResults.hidden = true;
    }

    if (informationSection) {
        informationSection.hidden = false;

        informationSection.scrollIntoView({
            behavior: "smooth"
        });
    }

    const navMenu = document.getElementById("navMenu");

    if (navMenu) {
        navMenu.classList.remove("active");
    }
}


// ======================================
// SEARCH
// ======================================

function searchInfo() {
    const input = document.getElementById("searchInput");
    const resultsSection = document.getElementById("searchResults");
    const resultsList = document.getElementById("resultsList");

    if (!input || !resultsSection || !resultsList) {
        return;
    }

    const keyword = input.value.trim().toLowerCase();

    if (!keyword) {
        alert("Хайх мэдээллээ бичнэ үү.");
        input.focus();
        return;
    }

    const results = [];

    Object.entries(informationData).forEach(function(entry) {
        const category = entry[0];
        const data = entry[1];

        data.items.forEach(function(item) {
            const searchableText = (
                data.title + " " +
                data.description + " " +
                item.name + " " +
                item.detail
            ).toLowerCase();

            if (searchableText.includes(keyword)) {
                results.push({
                    category: category,
                    title: item.name,
                    detail: item.detail
                });
            }
        });
    });

    if (results.length > 0) {
        resultsList.innerHTML = results.map(function(item) {
            return `
                <article>
                    <h3>${escapeHTML(item.title)}</h3>
                    <p>${escapeHTML(item.detail)}</p>
                    <button onclick="showCategory('${item.category}')">
                        Дэлгэрэнгүй үзэх →
                    </button>
                </article>
            `;
        }).join("");
    } else {
        resultsList.innerHTML = `
            <p>Уучлаарай, таны хайсан мэдээлэл олдсонгүй.</p>
            <p>Өөр түлхүүр үгээр дахин хайна уу.</p>
        `;
    }

    const informationSection = document.getElementById("informationSection");

    if (informationSection) {
        informationSection.hidden = true;
    }

    resultsSection.hidden = false;

    resultsSection.scrollIntoView({
        behavior: "smooth"
    });
}


// ======================================
// MOBILE MENU
// ======================================

function toggleMenu() {
    const navMenu = document.getElementById("navMenu");

    if (navMenu) {
        navMenu.classList.toggle("active");
    }
}


// ======================================
// KEYBOARD SEARCH
// ======================================

document.addEventListener("DOMContentLoaded", function() {
    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                searchInfo();
            }
        });
    }

    console.log("TaxQRSystem successfully loaded.");
});

// ======================================
// FAQ - TOGGLE ANSWERS
// ======================================

function toggleFAQ(button) {
    const answer = button.nextElementSibling;

    if (!answer) return;

    answer.classList.toggle("active");

    if (answer.classList.contains("active")) {
        button.textContent = button.textContent.replace("+", "−");
    } else {
        button.textContent = button.textContent.replace("−", "+");
    }
}

// ======================================
// ADMIN LOGIN
// ======================================

// DEMO нууц үг: admin123

function adminLogin() {
    const password = document.getElementById("adminPassword");
    const panel = document.getElementById("adminPanel");

    if (!password || !panel) return;

    if (password.value === "admin123") {
        panel.hidden = false;
        password.value = "";
        alert("Admin хэсэгт амжилттай нэвтэрлээ!");
    } else {
        alert("Нууц үг буруу байна!");
    }
}

// ======================================
// ADMIN LOGOUT
// ======================================

function adminLogout() {
    const panel = document.getElementById("adminPanel");

    if (panel) {
        panel.hidden = true;
    }

    alert("Admin хэсгээс гарлаа.");
}

// ======================================
// ADMIN - МЭДЭЭЛЭЛ ХАДГАЛАХ
// ======================================

function saveAdminInfo() {
    const category = document.getElementById("adminCategory").value;
    const title = document.getElementById("adminTitle").value.trim();
    const detail = document.getElementById("adminDetail").value.trim();

    if (!title || !detail) {
        alert("Гарчиг болон тайлбараа бүрэн оруулна уу!");
        return;
    }

    const savedInfo = {
        title: title,
        detail: detail
    };

    localStorage.setItem(
        "taxAdmin_" + category,
        JSON.stringify(savedInfo)
    );

    alert("Мэдээлэл амжилттай хадгалагдлаа!");
}

// ======================================
// ADMIN - МЭДЭЭЛЭЛ УДИРДАХ
// ======================================

function adminLogin() {
    const password = document.getElementById("adminPassword");
    const panel = document.getElementById("adminPanel");

    if (password.value === "admin123") {
        panel.hidden = false;
        password.value = "";
        alert("Admin хэсэгт амжилттай нэвтэрлээ!");
    } else {
        alert("Нууц үг буруу байна!");
    }
}

function adminLogout() {
    document.getElementById("adminPanel").hidden = true;
    alert("Admin хэсгээс гарлаа.");
}

function saveAdminInfo() {
    const category = document.getElementById("adminCategory").value;
    const title = document.getElementById("adminTitle").value.trim();
    const detail = document.getElementById("adminDetail").value.trim();

    if (!title || !detail) {
        alert("Гарчиг болон тайлбараа бүрэн оруулна уу!");
        return;
    }

    const savedInfo = { title, detail };

    localStorage.setItem(
        "taxAdmin_" + category,
        JSON.stringify(savedInfo)
    );

    alert("Мэдээлэл амжилттай хадгалагдлаа!");
}
