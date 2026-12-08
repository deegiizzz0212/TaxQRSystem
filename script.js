
"use strict";

// ======================================
// TAX QR SYSTEM - INFORMATION DATABASE
// ======================================

// Газрын зураг (Сонгинохайрхан дүүргийн Татварын хэлтэс)
const MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3129.5312867332786!2d106.81793797129376!3d47.91125141965636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d96ed54bf7ed569%3A0xad20fe539f769125!2z0KHQvtC90LPQuNC90L7RhdCw0LnRgNGF0LDQvSDQlNKv0q_RgNCz0LjQudC9INCi0LDRgtCy0LDRgNGL0L0g0YXRjdC70YLRjdGBIC8gU29uZ2lub2toYWlya2FobiBEaXN0cmljdCBUYXggT2ZmaWNl!5e1!3m2!1sen!2smn!4v1796703292517!5m2!1sen!2smn";
const MAP_LINK_URL = "https://www.google.com/maps/search/?api=1&query=47.91125141965636,106.81793797129376";

const informationData = {
    mission: {
        title: "Эрхэм зорилго",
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
        title: "Тайлан, үнэлгээ",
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
        title: "Өргөдөл, гомдол",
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
        title: "Авлигын эсрэг үйл ажиллагаа",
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
        title: "Үйл ажиллагааны ил тод байдал",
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
        title: "Худалдан авах ажиллагаа",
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
        title: "Төсөв, санхүү",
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
        title: "Шилэн данс",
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
        title: "Холбоо барих",
        description: "Сонгинохайрхан дүүргийн Татварын хэлтсийн холбоо барих мэдээлэл.",
        items: [
            {
                name: "Утас",
                detail: "8983-6626",
                link: "tel:89836626",
                linkText: "Шууд залгах"
            },
            {
                name: "Ажиллах цаг",
                detail: "Даваа–Баасан: 08:00–17:00"
            },
            {
                name: "Хаяг",
                detail: "Улаанбаатар хот, Сонгинохайрхан дүүрэг, 18-р хороо.",
                link: MAP_LINK_URL,
                linkText: "Чиглэл авах"
            }
        ],
        map: true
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
// ICONS (index.html дахь SVG sprite)
// ======================================

const categoryIcons = {
    mission: "i-target",
    report: "i-chart",
    complaint: "i-file",
    antiCorruption: "i-scale",
    transparency: "i-landmark",
    procurement: "i-clipboard",
    budget: "i-wallet",
    glass: "i-glass",
    contact: "i-phone"
};

function iconSVG(id) {
    return `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
}

function setActiveCard(category) {
    document.querySelectorAll(".service-card").forEach(function(card) {
        card.classList.toggle("active", card.dataset.category === category);
    });
}

function closeMenu() {
    const navMenu = document.getElementById("navMenu");
    const toggle = document.getElementById("menuToggle");

    if (navMenu) navMenu.classList.remove("active");
    if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Цэс нээх");
    }
}


// ======================================
// HOME
// ======================================

function goHome(event) {
    if (event) event.preventDefault();

    const searchResults = document.getElementById("searchResults");

    closeCategory();
    if (searchResults) searchResults.hidden = true;

    closeMenu();

    const services = document.getElementById("services");

    if (services) {
        services.scrollIntoView({ behavior: "smooth" });
    }
}


// ======================================
// CATEGORY DETAILS
// ======================================

function showCategory(category) {
    const data = informationData[category];
    const content = document.getElementById("informationContent");

    if (!data || !content) return;

    const itemsHTML = data.items.map(function(item, index) {
        let linkHTML = "";

        if (item.link) {
            const isWeb = /^https?:/i.test(item.link);
            const text = item.linkText || "Албан ёсны системд нэвтрэх";
            const attrs = isWeb ? ' target="_blank" rel="noopener noreferrer"' : "";

            linkHTML = `
                <a href="${escapeHTML(item.link)}"${attrs}>
                    ${escapeHTML(text)} ${iconSVG(isWeb ? "i-external" : "i-arrow")}
                </a>
            `;
        }

        return `
            <div class="information-item">
                <span class="num">${index + 1}</span>
                <h3>${escapeHTML(item.name)}</h3>
                <p>${escapeHTML(item.detail)}</p>
                ${linkHTML}
            </div>
        `;
    }).join("");

    content.innerHTML = `
        <div class="info-head">
            <span class="card-icon">${iconSVG(categoryIcons[category] || "i-file")}</span>
            <div>
                <h2 id="infoTitle">${escapeHTML(data.title)}</h2>
                <p>${escapeHTML(data.description)}</p>
            </div>
        </div>
        <div class="info-items${data.map ? " compact" : ""}">${itemsHTML}</div>
        ${data.map ? `
            <div class="info-map">
                <iframe src="${escapeHTML(MAP_EMBED_URL)}"
                        title="Сонгинохайрхан дүүргийн Татварын хэлтсийн байршил"
                        allowfullscreen
                        loading="lazy"
                        referrerpolicy="strict-origin-when-cross-origin"></iframe>
            </div>
        ` : ""}
    `;

    const modal = document.getElementById("informationSection");

    setActiveCard(category);
    closeMenu();

    if (!modal) return;

    content.scrollTop = 0;
    modal.classList.remove("closing");

    if (typeof modal.showModal === "function") {
        if (!modal.open) modal.showModal();
    } else {
        // Хуучин хөтчид зориулсан нөөц хувилбар
        modal.setAttribute("open", "");
    }

    document.body.classList.add("modal-open");

    const closeButton = modal.querySelector(".modal-close");
    if (closeButton) closeButton.focus();
}

function closeCategory() {
    const modal = document.getElementById("informationSection");

    setActiveCard(null);

    if (!modal || !modal.open || modal.classList.contains("closing")) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finish = function() {
        modal.classList.remove("closing");
        if (typeof modal.close === "function") {
            modal.close();
        } else {
            modal.removeAttribute("open");
        }
        document.body.classList.remove("modal-open");
    };

    if (reduceMotion) {
        finish();
        return;
    }

    modal.classList.add("closing");
    setTimeout(finish, 200);
}


// ======================================
// SEARCH
// ======================================

function highlight(text, keyword) {
    const safe = escapeHTML(text);
    const safeKeyword = escapeHTML(keyword).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    return safe.replace(new RegExp("(" + safeKeyword + ")", "gi"), "<mark>$1</mark>");
}

function quickSearch(keyword) {
    const input = document.getElementById("searchInput");

    if (!input) return;

    input.value = keyword;
    searchInfo();
}

function searchInfo() {
    const input = document.getElementById("searchInput");
    const resultsSection = document.getElementById("searchResults");
    const resultsList = document.getElementById("resultsList");

    if (!input || !resultsSection || !resultsList) return;

    const rawKeyword = input.value.trim();
    const keyword = rawKeyword.toLowerCase();

    if (!keyword) {
        input.focus();
        input.placeholder = "Хайх үгээ бичнэ үү…";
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
                    categoryTitle: data.title,
                    title: item.name,
                    detail: item.detail
                });
            }
        });
    });

    const heading = resultsSection.querySelector("h2");

    if (heading) {
        heading.innerHTML = `Хайлтын үр дүн <small>“${escapeHTML(rawKeyword)}” — ${results.length} илэрц</small>`;
    }

    if (results.length > 0) {
        resultsList.innerHTML = results.map(function(item) {
            return `
                <article class="result-card">
                    <span class="result-cat">${escapeHTML(item.categoryTitle)}</span>
                    <h3>${highlight(item.title, keyword)}</h3>
                    <p>${highlight(item.detail, keyword)}</p>
                    <button type="button" onclick="showCategory('${item.category}')">
                        Дэлгэрэнгүй үзэх ${iconSVG("i-arrow")}
                    </button>
                </article>
            `;
        }).join("");
    } else {
        resultsList.innerHTML = `
            <div class="empty-state">
                <strong>Уучлаарай, таны хайсан мэдээлэл олдсонгүй.</strong>
                Өөр түлхүүр үгээр дахин хайна уу.
            </div>
        `;
    }

    resultsSection.hidden = false;
    resultsSection.scrollIntoView({ behavior: "smooth" });
}


// ======================================
// MOBILE MENU
// ======================================

function toggleMenu() {
    const navMenu = document.getElementById("navMenu");
    const toggle = document.getElementById("menuToggle");

    if (!navMenu) return;

    const isOpen = navMenu.classList.toggle("active");

    if (toggle) {
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Цэс хаах" : "Цэс нээх");
    }
}


// ======================================
// PAGE INIT
// ======================================

document.addEventListener("DOMContentLoaded", function() {
    // Цэсний холбоос дарахад цэс хаагдана
    document.querySelectorAll("#navMenu a").forEach(function(link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") closeMenu();
    });

    // Popup: гадна талд дарах, Esc товч
    const modal = document.getElementById("informationSection");

    if (modal) {
        modal.addEventListener("click", function(event) {
            // Backdrop дээр дарвал (dialog өөрөө target болно)
            if (event.target === modal) closeCategory();
        });

        modal.addEventListener("cancel", function(event) {
            event.preventDefault();
            closeCategory();
        });

        modal.addEventListener("close", function() {
            document.body.classList.remove("modal-open");
            setActiveCard(null);
        });
    }

    // Гүйлгэх үед header-т сүүдэр нэмэх
    const header = document.querySelector(".header");
    const onScroll = function() {
        if (header) header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Карт аажмаар гарч ирэх
    if ("IntersectionObserver" in window) {
        const targets = document.querySelectorAll(
            ".section-heading, .service-card, .faq-item, .feedback-card, .contact-card"
        );
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        targets.forEach(function(el, i) {
            el.classList.add("reveal");
            el.style.transitionDelay = (i % 3) * 60 + "ms";
            observer.observe(el);
        });
    }
});

// ======================================
// FAQ - TOGGLE ANSWERS
// ======================================

function toggleFAQ(button) {
    const item = button.closest(".faq-item");
    const answer = button.nextElementSibling;

    if (!item || !answer) return;

    const isOpen = answer.classList.toggle("active");

    item.classList.toggle("open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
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
