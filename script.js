
// ======================================
// TAXQRSYSTEM - MAIN JAVASCRIPT
// ======================================

// 1. ҮНДСЭН МЭДЭЭЛЛИЙН САН

const defaultData = {
    service: [
        {
            name: "Татвар төлөгчийн бүртгэл",
            detail: "Татвар төлөгчөөр бүртгүүлэх хүсэлт болон шаардлагатай материалын талаар харьяалах татварын байгууллагаас лавлана уу."
        },
        {
            name: "Татварын тодорхойлолт",
            detail: "Татвар төлөгчийн тодорхойлолтыг цахим татварын системээр авах боломжтой."
        },
        {
            name: "Татварын өр шалгах",
            detail: "Татварын цахим системд нэвтэрч татварын өр, төлбөрийн мэдээллээ шалгана уу."
        },
        {
            name: "Татварын тайлан",
            detail: "Татварын тайланг холбогдох хугацаанд цахимаар илгээх боломжтой."
        }
    ],

    payment: [
        {
            name: "Цахим татварын систем",
            detail: "Татварын цахим үйлчилгээ авахдаа eTax системд нэвтэрнэ үү.",
            link: "https://etax.mta.mn/"
        },
        {
            name: "Татварын төлбөр шалгах",
            detail: "Төлөх татварын төрөл, дүн болон үлдэгдлээ цахим системээс шалгана уу."
        },
        {
            name: "Татвар төлөх",
            detail: "Төлбөрийн мэдээллээ шалгаж, өөрийн банкны баталгаатай сувгаар төлбөрөө төлнө үү."
        }
    ],

    document: [
        {
            name: "Иргэний үнэмлэх",
            detail: "Үйлчилгээний төрлөөс хамааран иргэний үнэмлэх эсвэл цахим үнэмлэхийн мэдээлэл шаардлагатай байж болно."
        },
        {
            name: "Өргөдөл, хүсэлт",
            detail: "Авах гэж буй үйлчилгээний зориулалтаар хүсэлт гаргана."
        },
        {
            name: "Нэмэлт материал",
            detail: "Үйлчилгээний төрөл бүрд шаардагдах материал өөр байж болох тул урьдчилан лавлана уу."
        }
    ],

    benefit: [
        {
            name: "Хувь хүний орлогын албан татварын хөнгөлөлт",
            detail: "Хөнгөлөлт эдлэх нөхцөл, шаардлага болон бүрдүүлэх материалыг татварын байгууллагаас шалгана уу."
        },
        {
            name: "Сургалтын төлбөрийн хөнгөлөлт",
            detail: "Холбогдох хууль, журмын дагуу хөнгөлөлт эдлэх боломж болон нөхцөлийг шалгана уу."
        },
        {
            name: "Бусад хөнгөлөлт",
            detail: "Татварын хөнгөлөлт, чөлөөлөлтийн нөхцөл нь холбогдох хууль тогтоомжоор зохицуулагдана."
        }
    ]
};

const categoryNames = {
    service: "Татварын үйлчилгээ",
    payment: "Татвар төлөх заавар",
    document: "Бүрдүүлэх материал",
    benefit: "Татварын хөнгөлөлт"
};

// 2. FAQ МЭДЭЭЛЭЛ

const faqData = [
    {
        question: "Татварын өрөө хэрхэн шалгах вэ?",
        answer: "Татварын цахим системд нэвтэрч өөрийн татварын өр, төлбөрийн мэдээллийг шалгана уу."
    },
    {
        question: "Татварын тайлангаа хаана өгөх вэ?",
        answer: "Татварын тайланг холбогдох цахим татварын системээр илгээх боломжтой."
    },
    {
        question: "Татварын тодорхойлолтыг хаанаас авах вэ?",
        answer: "Цахим татварын системээр авах боломжтой эсэхийг шалгаж, шаардлагатай бол харьяалах татварын байгууллагад хандана уу."
    },
    {
        question: "Татварын байгууллагын ажлын цаг хэд вэ?",
        answer: "Энэ самбарт бүртгэсэн мэдээллээр ажлын цаг 08:00–17:00 байна."
    },
    {
        question: "Ямар материал бүрдүүлэх шаардлагатай вэ?",
        answer: "Материал нь авах үйлчилгээний төрлөөс хамаарна. Тухайн үйлчилгээг сонгож дэлгэрэнгүй мэдээлэлтэй танилцана уу."
    }
];

// 3. АДМИНЫ МЭДЭЭЛЛИЙГ ХАДГАЛАХ

function getAdminData() {
    try {
        return JSON.parse(localStorage.getItem("taxQRAdminData")) || [];
    } catch {
        return [];
    }
}

function saveAdminData(data) {
    localStorage.setItem("taxQRAdminData", JSON.stringify(data));
}

// 4. БҮХ МЭДЭЭЛЛИЙГ НЭГТГЭХ

function getAllData() {
    const result = [];

    Object.keys(defaultData).forEach(category => {
        defaultData[category].forEach(item => {
            result.push({
                ...item,
                category,
                isAdmin: false
            });
        });
    });

    getAdminData().forEach(item => {
        result.push({
            ...item,
            isAdmin: true
        });
    });

    return result;
}

// 5. АНГИЛАЛ ХАРУУЛАХ

function showCategory(category) {
    const section = document.getElementById("informationSection");
    const content = document.getElementById("informationContent");

    if (!defaultData[category]) return;

    const items = [
        ...defaultData[category].map(item => ({ ...item, isAdmin: false })),
        ...getAdminData()
            .filter(item => item.category === category)
            .map(item => ({ ...item, isAdmin: true }))
    ];

    content.innerHTML = `
        <div class="info-heading">
            <span class="eyebrow">МЭДЭЭЛЛИЙН САН</span>
            <h2>${escapeHTML(categoryNames[category])}</h2>
            <p>Доорх мэдээллээс өөрт хэрэгтэй үйлчилгээг сонгоно уу.</p>
        </div>

        <div class="info-list">
            ${items.map(item => `
                <article class="info-item">
                    <h3>${escapeHTML(item.name)}</h3>
                    <p>${escapeHTML(item.detail)}</p>
                    ${item.link ? `
                        <a href="${safeLink(item.link)}" target="_blank" rel="noopener noreferrer">
                            Цахим систем рүү очих →
                        </a>
                    ` : ""}
                </article>
            `).join("")}
        </div>
    `;

    section.hidden = false;
    section.scrollIntoView({ behavior: "smooth" });
}

// 6. НҮҮР РҮҮ БУЦАХ

function goHome() {
    document.getElementById("informationSection").hidden = true;
    document.getElementById("searchResults").hidden = true;

    document.getElementById("nav").classList.remove("active");
}

// 7. ХАЙЛТЫН СИСТЕМ

function searchInfo() {
    const input = document.getElementById("searchInput");
    const keyword = input.value.trim().toLowerCase();

    const section = document.getElementById("searchResults");
    const list = document.getElementById("resultsList");

    section.hidden = false;

    if (!keyword) {
        list.innerHTML = `<p class="no-results">Хайх мэдээллээ бичнэ үү.</p>`;
        section.scrollIntoView({ behavior: "smooth" });
        return;
    }

    const results = getAllData().filter(item =>
        item.name.toLowerCase().includes(keyword) ||
        item.detail.toLowerCase().includes(keyword)
    );

    if (results.length === 0) {
        list.innerHTML = `
            <p class="no-results">
                "${escapeHTML(keyword)}" гэсэн мэдээлэл олдсонгүй.
            </p>
        `;
    } else {
        list.innerHTML = results.map(item => `
            <article class="info-item">
                <small class="eyebrow">
                    ${escapeHTML(categoryNames[item.category] || "Нэмэлт мэдээлэл")}
                </small>
                <h3>${escapeHTML(item.name)}</h3>
                <p>${escapeHTML(item.detail)}</p>
            </article>
        `).join("");
    }

    section.scrollIntoView({ behavior: "smooth" });
}

// ENTER ДАРАХАД ХАЙХ

document.getElementById("searchInput").addEventListener("keydown", event => {
    if (event.key === "Enter") searchInfo();
});

// 8. FAQ ХАРУУЛАХ

function renderFAQ() {
    const list = document.getElementById("faqList");

    list.innerHTML = faqData.map((item, index) => `
        <article class="faq-item">
            <button class="faq-question"
                aria-expanded="false"
                aria-controls="faq-answer-${index}"
                onclick="toggleFAQ(${index}, this)">
                <span>${escapeHTML(item.question)}</span>
                <span>＋</span>
            </button>

            <div class="faq-answer" id="faq-answer-${index}" hidden>
                ${escapeHTML(item.answer)}
            </div>
        </article>
    `).join("");
}

function toggleFAQ(index, button) {
    const answer = document.getElementById(`faq-answer-${index}`);
    const isOpen = !answer.hidden;

    answer.hidden = isOpen;
    button.setAttribute("aria-expanded", String(!isOpen));
    button.lastElementChild.textContent = isOpen ? "＋" : "−";
}

// 9. АДМИН НЭВТРЭХ

// ЗӨВХӨН ТУРШИЛТЫН НУУЦ ҮГ.
// Энэ нууц үг JavaScript кодонд харагддаг тул
// бодит байгууллагын хамгаалалт гэж ашиглаж болохгүй.

const DEMO_ADMIN_PASSWORD = "1234";

function openAdmin() {
    document.getElementById("adminModal").hidden = false;
}

function closeAdmin() {
    document.getElementById("adminModal").hidden = true;
}

function adminLogin() {
    const password = document.getElementById("adminPassword").value;
    const message = document.getElementById("loginMessage");

    if (password === DEMO_ADMIN_PASSWORD) {
        document.getElementById("adminLogin").hidden = true;
        document.getElementById("adminPanel").hidden = false;
        message.textContent = "";
        renderAdminList();
    } else {
        message.textContent = "Нууц үг буруу байна.";
    }
}

function adminLogout() {
    document.getElementById("adminLogin").hidden = false;
    document.getElementById("adminPanel").hidden = true;
    document.getElementById("adminPassword").value = "";
}

// 10. АДМИНААР МЭДЭЭЛЭЛ НЭМЭХ

function addAdminInfo() {
    const nameInput = document.getElementById("newInfoTitle");
    const detailInput = document.getElementById("newInfoText");
    const categoryInput = document.getElementById("newInfoCategory");

    const name = nameInput.value.trim();
    const detail = detailInput.value.trim();
    const category = categoryInput.value;

    if (!name || !detail) {
        alert("Гарчиг болон мэдээллийн агуулгыг бүрэн оруулна уу.");
        return;
    }

    const data = getAdminData();

    data.push({
        id: Date.now(),
        name,
        detail,
        category
    });

    saveAdminData(data);

    nameInput.value = "";
    detailInput.value = "";

    renderAdminList();

    alert("Мэдээлэл амжилттай нэмэгдлээ.");
}

// 11. АДМИНЫ ЖАГСААЛТ

function renderAdminList() {
    const list = document.getElementById("adminInfoList");
    const data = getAdminData();

    if (data.length === 0) {
        list.innerHTML = `<p class="no-results">Одоогоор нэмсэн мэдээлэл алга.</p>`;
        return;
    }

    list.innerHTML = data.map(item => `
        <div class="admin-info-item">
            <strong>${escapeHTML(item.name)}</strong>
            <p>${escapeHTML(item.detail)}</p>
            <small>${escapeHTML(categoryNames[item.category] || "")}</small>
            <br>
            <button onclick="editAdminInfo(${Number(item.id)})">✎ Засах</button>
            <button onclick="deleteAdminInfo(${Number(item.id)})">✕ Устгах</button>
        </div>
    `).join("");
}

// 12. МЭДЭЭЛЭЛ ЗАСАХ

function editAdminInfo(id) {
    const data = getAdminData();
    const item = data.find(item => item.id === id);

    if (!item) return;

    const newName = prompt("Гарчгийг засах:", item.name);
    if (newName === null) return;

    const newDetail = prompt("Мэдээллийн агуулгыг засах:", item.detail);
    if (newDetail === null) return;

    if (!newName.trim() || !newDetail.trim()) {
        alert("Хоосон мэдээлэл хадгалах боломжгүй.");
        return;
    }

    item.name = newName.trim();
    item.detail = newDetail.trim();

    saveAdminData(data);
    renderAdminList();

    alert("Мэдээлэл шинэчлэгдлээ.");
}

// 13. МЭДЭЭЛЭЛ УСТГАХ

function deleteAdminInfo(id) {
    if (!confirm("Энэ мэдээллийг устгах уу?")) return;

    const data = getAdminData().filter(item => item.id !== id);

    saveAdminData(data);
    renderAdminList();
}

// 14. HTML АЮУЛГҮЙ ХАРУУЛАХ

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function safeLink(value) {
    try {
        const url = new URL(value);
        if (url.protocol === "https:") return url.href;
    } catch (error) {}

    return "#";
}

// 15. MOBILE MENU

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("nav").classList.toggle("active");
});

// 16. ЭХЛЭХ ҮЕД

renderFAQ();

console.log("TaxQRSystem амжилттай ажиллаж эхэллээ.");
