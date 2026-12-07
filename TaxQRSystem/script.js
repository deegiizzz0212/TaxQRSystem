
const informationData = {
    service: {
        title: "🏢 Татварын үйлчилгээ",
        description: "Татварын үйлчилгээний мэдээлэл.",
        items: [
            { name: "Татвар төлөгчийн бүртгэл", detail: "Татвар төлөгчөөр бүртгүүлэхтэй холбоотой шаардлага, бүрдүүлэх материал болон хүсэлт гаргах журмыг харьяалах татварын байгууллагаас нягтална уу." },
            { name: "Татварын тодорхойлолт авах", detail: "Татварын тодорхойлолт авах хүсэлтийг холбогдох цахим систем эсвэл татварын байгууллагад гаргана." },
            { name: "Татварын өр төлбөр шалгах", detail: "Өөрийн татварын өр төлбөрийн мэдээллийг албан ёсны татварын цахим системээр шалгана уу." },
            { name: "Татварын тайлан", detail: "Татварын тайланг холбогдох хууль, журмын дагуу тогтоосон хугацаанд гаргаж илгээнэ." }
        ]
    },
    payment: {
        title: "💳 Татвар төлөх заавар",
        description: "Татвараа цахимаар төлөх дараалал.",
        items: [
            { name: "Цахим системд нэвтрэх", detail: '<a href="https://etax.mta.mn/" target="_blank">eTax системд нэвтрэх</a>.' },
            { name: "Татварын мэдээллээ шалгах", detail: "Өөрийн татварын ногдол, төлөх дүн болон хугацааг шалгана." },
            { name: "Төлбөрөө төлөх", detail: "Системд санал болгосон төлбөрийн сувгаар төлбөрөө хийнэ." },
            { name: "Төлбөрөө баталгаажуулах", detail: "Төлбөр амжилттай хийгдсэн эсэхийг системээс дахин шалгана." }
        ]
    },
    document: {
        title: "📄 Бүрдүүлэх материал",
        description: "Үйлчилгээ авахад шаардагдах материал.",
        items: [
            { name: "Иргэний үнэмлэх", detail: "Иргэний үнэмлэх эсвэл холбогдох цахим үнэмлэхийн мэдээллээ бэлтгэнэ." },
            { name: "Хүсэлт, өргөдөл", detail: "Авах гэж буй үйлчилгээний төрөлд тохирсон хүсэлт, өргөдөл гаргана." },
            { name: "Нэмэлт материал", detail: "Үйлчилгээний төрөл, нөхцөлөөс шалтгаалан нэмэлт материал шаардагдаж болно. Урьдчилан лавлана уу." }
        ]
    },
    contact: {
        title: "📞 Холбоо барих",
        description: "Сонгинохайрхан дүүргийн Татварын хэлтсийн мэдээлэл.",
        items: [
            { name: "Байгууллагын хаяг", detail: "Улаанбаатар хот, Сонгинохайрхан дүүрэг, 18-р хороо." },
            { name: "Холбоо барих утас", detail: '<a href="tel:89836626">📞 89836626 — Шууд залгах</a>' },
            { name: "Ажиллах цаг", detail: "Ажиллах цаг: 08:00–17:00" }
        ]
    },
    benefit: {
        title: "🎁 Татварын хөнгөлөлт",
        description: "Татварын хөнгөлөлт, чөлөөлөлтийн мэдээлэл.",
        items: [
            { name: "Орон сууцны хөнгөлөлт", detail: "Орон сууц худалдан авалттай холбоотой ХХОАТ-ын хөнгөлөлт эдлэх нөхцөлийг хүчин төгөлдөр хууль, журмаас шалгана." },
            { name: "Сургалтын төлбөрийн хөнгөлөлт", detail: "Сургалтын төлбөртэй холбоотой хөнгөлөлт эдлэх шаардлага, нөхцөлийг албан ёсны мэдээллээс шалгана." },
            { name: "Бусад хөнгөлөлт", detail: "Бусад төрлийн хөнгөлөлт, чөлөөлөлтийн нөхцөлийг татварын байгууллагаас лавлана уу." }
        ]
    }
};

let currentSlideType = "";
let currentSlideIndex = 0;

function showInfo(type) {
    const selected = informationData[type];
    if (!selected || selected.items.length === 0) return;
    currentSlideType = type;
    currentSlideIndex = 0;
    showSlide();
}

function showDetail(type, index) {
    const selected = informationData[type];
    if (!selected || !selected.items[index]) return;
    currentSlideType = type;
    currentSlideIndex = index;
    showSlide();
}

function showSlide() {
    const information = document.getElementById("information");
    const selected = informationData[currentSlideType];
    if (!information || !selected) return;

    const item = selected.items[currentSlideIndex];
    const total = selected.items.length;
    const number = currentSlideIndex + 1;
    const progress = (number / total) * 100;

    // Слайд бүрийн өөрийн дүрс
    const slideIcons = {
        service: ["📝", "📄", "💰", "📊"],
        payment: ["🌐", "🔍", "💳", "✅"],
        document: ["🪪", "✍️", "📁"],
        contact: ["📍", "📞", "🕒"],
        benefit: ["🏠", "🎓", "🎁"]
    };

    const icon = slideIcons[currentSlideType]?.[currentSlideIndex] || "📌";

    information.innerHTML = `
        <div class="slide-content">
            <div class="slide-top">
                <span>${selected.title}</span>
                <span>${number} / ${total}</span>
            </div>

            <div class="slide-progress">
                <div style="width: ${progress}%"></div>
            </div>

            <div class="slide-icon">${icon}</div>

            <div class="slide-number">
                ${String(number).padStart(2, "0")}
            </div>

            <h2>${item.name}</h2>
            <p class="slide-description">${item.detail}</p>

            <div class="slide-dots">
                ${selected.items.map((_, index) => `
                    <span class="${index === currentSlideIndex ? "active" : ""}"></span>
                `).join("")}
            </div>

            <div class="slide-navigation">
                <button onclick="previousSlide()" ${currentSlideIndex === 0 ? "disabled" : ""}>
                    ← Өмнөх
                </button>
                <button onclick="nextSlide()" ${currentSlideIndex === total - 1 ? "disabled" : ""}>
                    Дараах →
                </button>
            </div>

            <button class="back-button" onclick="showInfoList('${currentSlideType}')">
                ☰ Бүх мэдээлэл
            </button>

            <button class="back-button" onclick="goHome()">
                🏠 Нүүр хуудас
            </button>
        </div>
    `;

    information.scrollIntoView({ behavior: "smooth", block: "start" });
}

function previousSlide() {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
        showSlide();
    }
}

function nextSlide() {
    const selected = informationData[currentSlideType];
    if (selected && currentSlideIndex < selected.items.length - 1) {
        currentSlideIndex++;
        showSlide();
    }
}

function showInfoList(type) {
    const selected = informationData[type];
    const information = document.getElementById("information");
    if (!selected || !information) return;

    information.innerHTML = `
        <h2>${selected.title}</h2>
        <p>${selected.description}</p>
        <div class="detail-buttons">
            ${selected.items.map((item, index) => `
                <button onclick="showDetail('${type}', ${index})">
                    ${item.name} →
                </button>
            `).join("")}
        </div>
        <button class="back-button" onclick="goHome()">← Нүүр хуудас</button>
    `;

    information.scrollIntoView({ behavior: "smooth", block: "start" });
}

function goHome() {
    const information = document.getElementById("information");
    if (!information) return;

    information.innerHTML = `
        <div class="welcome-content">
            <div class="welcome-icon">👋</div>
            <div>
                <h2>Тавтай морилно уу!</h2>
                <p>Дээрх цэснээс өөрт хэрэгтэй үйлчилгээг сонгож, дэлгэрэнгүй мэдээлэл авна уу.</p>
            </div>
        </div>
    `;

    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.value = "";

    information.scrollIntoView({ behavior: "smooth", block: "start" });
}

function searchInfo() {
    const input = document.getElementById("searchInput");
    const information = document.getElementById("information");
    if (!input || !information) return;

    const keyword = input.value.trim().toLowerCase();
    if (!keyword) {
        goHome();
        return;
    }

    const results = [];

    for (const type in informationData) {
        const category = informationData[type];

        category.items.forEach((item, index) => {
            const text = (category.title + " " + item.name + " " + item.detail).toLowerCase();
            if (text.includes(keyword)) {
                results.push({ type, index, name: item.name });
            }
        });
    }

    if (results.length === 0) {
        information.innerHTML = `
            <h2>🔎 Хайлтын үр дүн</h2>
            <p>Таны хайсан мэдээлэл олдсонгүй. Өөр түлхүүр үгээр хайж үзнэ үү.</p>
        `;
        return;
    }

    information.innerHTML = `
        <h2>🔎 Хайлтын үр дүн</h2>
        <p>${results.length} мэдээлэл олдлоо.</p>
        <div class="detail-buttons">
            ${results.map(result => `
                <button onclick="showDetail('${result.type}', ${result.index})">
                    ${result.name} →
                </button>
            `).join("")}
        </div>
        <button class="back-button" onclick="goHome()">← Нүүр хуудас</button>
    `;

    information.scrollIntoView({ behavior: "smooth", block: "start" });
}
