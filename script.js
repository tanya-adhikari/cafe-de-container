/* =====================================================
   C.A.F.E DE' CONTAINER
   MAIN JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       ELEMENTS
    ================================================= */

    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const currentYear = document.getElementById("currentYear");


    /* =================================================
       CURRENT YEAR
    ================================================= */

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =================================================
       NAVBAR SCROLL EFFECT
    ================================================= */

    const handleNavbarScroll = () => {
        if (!navbar) return;

        navbar.classList.toggle("scrolled", window.scrollY > 20);
    };

    handleNavbarScroll();

    window.addEventListener("scroll", handleNavbarScroll, {
        passive: true
    });


    /* =================================================
       MOBILE MENU
    ================================================= */

    const closeMobileMenu = () => {
        if (!menuToggle || !mobileMenu) return;

        mobileMenu.classList.remove("open");
        mobileMenu.setAttribute("aria-hidden", "true");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        document.body.classList.remove("mobile-menu-open");
    };

    const openMobileMenu = () => {
        if (!menuToggle || !mobileMenu) return;

        mobileMenu.classList.add("open");
        mobileMenu.setAttribute("aria-hidden", "false");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        document.body.classList.add("mobile-menu-open");
    };

    if (menuToggle && mobileMenu) {

        menuToggle.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.contains("open");

            isOpen ? closeMobileMenu() : openMobileMenu();
        });

        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMobileMenu);
        });
    }


    /* =================================================
       ESCAPE KEY
    ================================================= */

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });


    /* =================================================
       SMOOTH ANCHOR LINKS
    ================================================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });


    /* =================================================
       ACTIVE NAVIGATION
    ================================================= */

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".desktop-nav a");

    const updateActiveNav = () => {

        if (!sections.length) return;

        const scrollPosition = window.scrollY + 140;
        let currentSection = "home";

        sections.forEach(section => {
            if (scrollPosition >= section.offsetTop) {
                currentSection = section.id;
            }
        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    };

    updateActiveNav();

    window.addEventListener("scroll", updateActiveNav, {
        passive: true
    });


    /* =================================================
       MENU DATA HELPERS
    ================================================= */

    const makeGroup = (title, items, note = "") => ({
        title,
        items,
        note
    });

    const makeSubcategory = (title, groups) => ({
        title,
        groups
    });

    const item = (name, price, tag = "") => ({
        name,
        price,
        tag
    });


    /* =================================================
       FOOD MENU — LATEST MENU PROVIDED
       Drinks and Hukka are placeholders for now.
    ================================================= */

    const FOOD_SUBCATEGORIES = [

        makeSubcategory("Breakfast", [
            makeGroup("Porridge", [
                item("Plain Oats Porridge", "250"),
                item("Banana Oats Porridge", "350")
            ]),
            makeGroup("Indian Breakfast", [
                item("Aloo Paratha", "300")
            ], "Served with curd or mixed pickle."),
            makeGroup("Pancakes", [
                item("Plain Pancake (3 pcs)", "300"),
                item("Banana Pancake", "380")
            ]),
            makeGroup("American Breakfast", [
                item("American Breakfast Set", "900", "SET")
            ], "Includes toast (2 slices), butter & jam, sausage (1 pc), bacon (1 slice), eggs (2 pcs), hash browns (2 pcs), baked beans, sautéed vegetables and a choice of tea, black coffee or milk coffee."),
            makeGroup("Cereals", [
                item("Cornflakes with Milk", "250"),
                item("Chocos with Milk", "300")
            ]),
            makeGroup("Egg Preparations", [
                item("Scrambled Eggs (2 pcs)", "200"),
                item("Poached Eggs (2 pcs)", "200"),
                item("Boiled Eggs (2 pcs)", "160"),
                item("Sunny Side Up (2 pcs)", "180"),
                item("Fried Eggs · Both Sides (2 pcs)", "180")
            ]),
            makeGroup("Omelettes", [
                item("Plain Omelette (2 Eggs)", "180"),
                item("Masala Omelette (2 Eggs)", "250")
            ]),
            makeGroup("Sausages", [
                item("Chicken Sausage (1 pc)", "70"),
                item("Chicken Sausage (2 pcs)", "130"),
                item("Buff Sausage (1 pc)", "70"),
                item("Buff Sausage (2 pcs)", "130")
            ])
        ]),

        makeSubcategory("Soup", [
            makeGroup("Soup Menu", [
                item("Vegetable Clear Soup", "160"),
                item("Chicken Clear Soup", "230"),
                item("Tomato Soup", "190"),
                item("Cream of Mushroom Soup", "200"),
                item("Cream of Chicken Soup", "250"),
                item("Hot & Sour Soup (Veg)", "190"),
                item("Hot & Sour Soup (Chicken)", "260")
            ])
        ]),

        makeSubcategory("Veg Starters", [
            makeGroup("Veg Starters Menu", [
                item("French Fries (150 gm)", "190"),
                item("Chips Chilli (150 gm)", "230"),
                item("Veg Katti Roll (1 pc)", "180"),
                item("Paneer Chilli (150 gm)", "300"),
                item("Mushroom Chilli (150 gm)", "300"),
                item("Veg Pakora (150 gm)", "180"),
                item("Wai Wai Sadeko (1 packet)", "100"),
                item("Peanut Sadeko (100 gm)", "150"),
                item("Cheese Balls (6 pcs)", "300"),
                item("Potato Croquettes (5 pcs)", "250")
            ])
        ]),

        makeSubcategory("Non-Veg Starters", [
            makeGroup("Non-Veg Starters Menu", [
                item("Chicken Chilli Dry (200 g)", "380"),
                item("Fish Finger (5 pcs)", "399"),
                item("Spicy Chicken Wings (6 pcs)", "380"),
                item("BBQ Chicken Wings (6 pcs)", "420"),
                item("Crispy Chicken Strips (5 pcs)", "399"),
                item("Chicken Lollipop (5 pcs)", "420"),
                item("Chicken Sausage Fry (4 pcs)", "250"),
                item("Chicken Sausage Chilli (4 pcs)", "300"),
                item("Chicken Sadeko (200 g)", "380"),
                item("Chicken Tikka (6 pcs)", "420"),
                item("Buff Chilli Dry (200 g)", "400"),
                item("Pork Chilli Dry (200 g)", "450")
            ])
        ]),

        makeSubcategory("Burger & Sandwich", [
            makeGroup("Burgers", [
                item("Crispy Chicken Burger", "320"),
                item("Veg Burger", "220"),
                item("Cheese Burger", "350")
            ]),
            makeGroup("Sandwiches", [
                item("Chicken Sandwich", "280"),
                item("Grilled Chicken Sandwich", "320"),
                item("Cheese Sandwich", "280"),
                item("Veg Sandwich", "200")
            ])
        ]),

        makeSubcategory("Pizza", [
            makeGroup("Pizza Menu", [
                item("Margherita Pizza", "500"),
                item("Mix Veg Pizza", "550"),
                item("Meat Lovers Pizza", "700"),
                item("Cheese Pizza", "600"),
                item("Chicken Pizza", "600"),
                item("BBQ Chicken Pizza", "650"),
                item("Pepperoni Pizza", "750"),
                item("Al Funghi Pizza (Mushroom)", "650")
            ], "All pizzas are 12 inches.")
        ]),

        makeSubcategory("Spaghetti", [
            makeGroup("Spaghetti Bolognese", [
                item("Spaghetti Bolognese (Chicken)", "450"),
                item("Spaghetti Bolognese (Shrimp)", "500")
            ], "Served with garlic bread."),
            makeGroup("Spaghetti Carbonara", [
                item("Spaghetti Carbonara (Chicken)", "450")
            ], "Served with garlic bread."),
            makeGroup("Spaghetti Alfredo", [
                item("Spaghetti Alfredo (Veg)", "350"),
                item("Spaghetti Alfredo (Chicken)", "450"),
                item("Spaghetti Alfredo (Shrimp)", "500")
            ], "Served with garlic bread."),
            makeGroup("Spaghetti Arrabbiata", [
                item("Spaghetti Arrabbiata (Veg)", "350"),
                item("Spaghetti Arrabbiata (Chicken)", "450"),
                item("Spaghetti Arrabbiata (Shrimp)", "500")
            ], "Served with garlic bread.")
        ]),

        makeSubcategory("Momo", [
            makeGroup("Steam Momo", [
                item("Steam Momo (Veg · 10 pcs)", "150"),
                item("Steam Momo (Chicken · 10 pcs)", "190"),
                item("Steam Momo (Buff · 10 pcs)", "190")
            ]),
            makeGroup("Kothey Momo", [
                item("Kothey Momo (Veg · 10 pcs)", "180"),
                item("Kothey Momo (Chicken · 10 pcs)", "220"),
                item("Kothey Momo (Buff · 10 pcs)", "220")
            ]),
            makeGroup("Fried Momo", [
                item("Fried Momo (Veg · 10 pcs)", "180"),
                item("Fried Momo (Chicken · 10 pcs)", "220"),
                item("Fried Momo (Buff · 10 pcs)", "220")
            ]),
            makeGroup("Jhol Momo", [
                item("Jhol Momo (Veg · 10 pcs)", "200"),
                item("Jhol Momo (Chicken · 10 pcs)", "250"),
                item("Jhol Momo (Buff · 10 pcs)", "250")
            ]),
            makeGroup("Chilli Momo", [
                item("Chilli Momo (Veg · 10 pcs)", "240"),
                item("Chilli Momo (Chicken · 10 pcs)", "280"),
                item("Chilli Momo (Buff · 10 pcs)", "280")
            ])
        ]),

        makeSubcategory("Chowmein", [
            makeGroup("Chowmein Menu", [
                item("Veg Chowmein", "150"),
                item("Chicken Chowmein", "180"),
                item("Buff Chowmein", "180"),
                item("Mixed Chowmein", "250")
            ])
        ]),

        makeSubcategory("Keema Noodles", [
            makeGroup("Keema Noodles Menu", [
                item("Chicken Keema Noodles", "260"),
                item("Buff Keema Noodles", "260")
            ])
        ]),

        makeSubcategory("Fried Rice", [
            makeGroup("Fried Rice Menu", [
                item("Veg Fried Rice", "190"),
                item("Egg Fried Rice", "220"),
                item("Chicken Fried Rice", "260"),
                item("Buff Fried Rice", "260"),
                item("Mixed Fried Rice", "320")
            ])
        ]),

        makeSubcategory("Continental Main Course", [
            makeGroup("Non-Vegetarian", [
                item("Chicken Alfredo with Rice", "750"),
                item("Grilled Chicken with Mashed Potato", "850"),
                item("Chicken Cordon Bleu", "850"),
                item("Chicken Sizzler", "800"),
                item("Chicken Parmesan", "850"),
                item("Fish & Chips", "750"),
                item("Grilled Fish with Mashed Potato", "900"),
                item("Fish Sizzler", "850")
            ]),
            makeGroup("Vegetarian", [
                item("Veg Sizzler", "650")
            ])
        ]),

        makeSubcategory("Biryani", [
            makeGroup("Biryani Menu", [
                item("Chicken Biryani", "650"),
                item("Veg Biryani", "450"),
                item("Mutton Biryani", "850")
            ])
        ]),

        makeSubcategory("Chinese Main Course", [
            makeGroup("Vegetarian", [
                item("Stir-Fried Vegetables with Rice", "550"),
                item("Vegetable Manchurian with Fried Rice", "500")
            ]),
            makeGroup("Non-Vegetarian", [
                item("Chicken Manchurian with Fried Rice", "600"),
                item("Sweet & Sour Chicken with Rice", "600")
            ])
        ]),

        makeSubcategory("Salad", [
            makeGroup("Salad Menu", [
                item("Garden Salad", "220"),
                item("Russian Salad", "280"),
                item("Chicken Caesar Salad", "400")
            ])
        ])

    ];


    /* =================================================
       MENU ELEMENTS AND STATE
    ================================================= */

    const menuSearch = document.getElementById("menuSearch");
    const menuSearchWrap = document.querySelector(".menu-search-wrap");
    const menuMainTabs = document.getElementById("menuMainTabs");
    const menuSubcategoryTabs = document.getElementById("menuSubcategoryTabs");
    const subcategoryWrap = document.querySelector(".mn-subcategory-wrap");
    const menuSearchResults = document.getElementById("menuSearchResults");
    const backToFoodCategories = document.getElementById("backToFoodCategories");
    const foodHeading = document.getElementById("food-menu-heading");
    const foodDescription = document.querySelector("#food-menu .menu-category-heading p");
    const foodItemsContainer = document.getElementById("foodMenuItems");

    const menuCategories = {
        food: {
            panel: document.getElementById("food-menu")
        },
        drinks: {
            panel: document.getElementById("drinks-menu")
        },
        hukka: {
            panel: document.getElementById("hukka-menu")
        }
    };

    // Nothing is selected when the page first loads.
    let activeMainCategory = null;
    let activeSubcategoryIndex = null;
    let foodViewBeforeSearch = "directory";


    /* =================================================
       MENU HELPERS
    ================================================= */

    const escapeHTML = value => String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });

    const formatPrice = value => {
        const price = String(value ?? "").trim();

        if (!price || price.toLowerCase() === "ask") return "Ask";
        if (/^\d+$/.test(price)) {
            return `Rs. ${Number(price).toLocaleString("en-IN")}`;
        }
        return `Rs. ${price}`;
    };

    const itemMatchesSearch = (menuItem, group, subcategory, searchTerm) => {
        const searchableText = [
            menuItem.name,
            menuItem.price,
            menuItem.tag,
            group.title,
            group.note,
            subcategory.title
        ].join(" ").toLowerCase();

        return searchableText.includes(searchTerm);
    };


    /* =================================================
       MENU CARD RENDERER
    ================================================= */

    const renderMenuCard = (group, searchTerm = "", subcategory) => {
        const filteredItems = group.items.filter(menuItem =>
            !searchTerm || itemMatchesSearch(menuItem, group, subcategory, searchTerm)
        );

        if (!filteredItems.length) return "";

        return `
            <article class="mn-card">
                <header class="mn-card-heading">
                    <h3>${escapeHTML(group.title)}</h3>
                    ${group.note ? `<p class="mn-card-note">${escapeHTML(group.note)}</p>` : ""}
                </header>
                <ul class="mn-item-list">
                    ${filteredItems.map(menuItem => `
                        <li class="mn-item">
                            <span class="mn-name">
                                ${escapeHTML(menuItem.name)}
                                ${menuItem.tag ? `<em class="mn-tag">${escapeHTML(menuItem.tag)}</em>` : ""}
                            </span>
                            <span class="mn-dots" aria-hidden="true"></span>
                            <strong class="mn-price">${escapeHTML(formatPrice(menuItem.price))}</strong>
                        </li>
                    `).join("")}
                </ul>
            </article>
        `;
    };


    /* =================================================
       MAIN TAB AND PANEL VISIBILITY
    ================================================= */

    const updateMainTabs = () => {
        menuMainTabs?.querySelectorAll("[data-main-category]").forEach(button => {
            const isActive = button.dataset.mainCategory === activeMainCategory;
            button.classList.toggle("active", isActive);
            button.setAttribute("aria-selected", String(isActive));
        });
    };

    const hideAllPanels = () => {
        Object.values(menuCategories).forEach(category => {
            if (category.panel) category.panel.hidden = true;
        });
    };

    const showSearchResults = visible => {
        if (menuSearchResults) menuSearchResults.hidden = !visible;
    };


    /* =================================================
       FOOD CATEGORY DIRECTORY
    ================================================= */

    const renderFoodCategoryDirectory = () => {
        if (!menuSubcategoryTabs) return;

        menuSubcategoryTabs.innerHTML = FOOD_SUBCATEGORIES.map((subcategory, index) => `
            <button
                class="mn-category-choice"
                type="button"
                data-subcategory-index="${index}"
                aria-label="View ${escapeHTML(subcategory.title)} menu"
            >
                <span class="mn-category-choice-title">${escapeHTML(subcategory.title)}</span>
                <span class="mn-category-choice-action" aria-hidden="true">View menu ↗</span>
            </button>
        `).join("");

        if (subcategoryWrap) subcategoryWrap.hidden = false;
        if (foodItemsContainer) foodItemsContainer.innerHTML = "";
        if (backToFoodCategories) backToFoodCategories.hidden = true;
    };


    /* =================================================
       SELECTED FOOD CATEGORY VIEW
    ================================================= */

    const renderSelectedFoodCategory = () => {
        const subcategory = FOOD_SUBCATEGORIES[activeSubcategoryIndex];

        if (!subcategory || !foodItemsContainer) return;

        if (foodHeading) foodHeading.textContent = subcategory.title;
        if (foodDescription) foodDescription.textContent = `Explore our ${subcategory.title.toLowerCase()} selection.`;

        foodItemsContainer.innerHTML = subcategory.groups
            .map(group => renderMenuCard(group, "", subcategory))
            .filter(Boolean)
            .join("");

        if (backToFoodCategories) backToFoodCategories.hidden = false;
        if (subcategoryWrap) subcategoryWrap.hidden = true;
        if (menuCategories.food.panel) menuCategories.food.panel.hidden = false;
    };


    /* =================================================
       SEARCH ALL FOOD CATEGORIES
    ================================================= */

    const renderSearchResults = searchTerm => {
        if (!menuSearchResults) return;

        const results = [];

        FOOD_SUBCATEGORIES.forEach(subcategory => {
            subcategory.groups.forEach(group => {
                const card = renderMenuCard(group, searchTerm, subcategory);

                if (card) {
                    results.push(`
                        <section class="mn-search-result-section">
                            <p class="mn-search-context">Food <span>·</span> ${escapeHTML(subcategory.title)}</p>
                            ${card}
                        </section>
                    `);
                }
            });
        });

        menuSearchResults.innerHTML = results.length
            ? results.join("")
            : `<p class="mn-empty" role="status">No food items found. Try another search.</p>`;

        showSearchResults(true);
    };


    /* =================================================
       MAIN MENU RENDERER
    ================================================= */

    const renderMenu = () => {
        updateMainTabs();
        hideAllPanels();
        showSearchResults(false);

        const isFood = activeMainCategory === "food";

        if (menuSearchWrap) menuSearchWrap.hidden = !isFood;
        if (menuSearch) {
            menuSearch.disabled = !isFood;
            menuSearch.placeholder = "Search food menu items...";
        }

        if (subcategoryWrap) subcategoryWrap.hidden = true;
        if (backToFoodCategories) backToFoodCategories.hidden = true;

        if (activeMainCategory === "drinks" || activeMainCategory === "hukka") {
            const panel = menuCategories[activeMainCategory].panel;
            if (panel) panel.hidden = false;
            if (menuSearch) menuSearch.value = "";
            if (foodItemsContainer) foodItemsContainer.innerHTML = "";
            return;
        }

        if (!isFood) {
            if (menuSearch) {
                menuSearch.value = "";
                menuSearch.disabled = true;
            }
            if (menuSearchWrap) menuSearchWrap.hidden = true;
            return;
        }

        const searchTerm = (menuSearch?.value || "").trim().toLowerCase();

        if (searchTerm) {
            renderSearchResults(searchTerm);
            return;
        }

        if (activeSubcategoryIndex === null) {
            renderFoodCategoryDirectory();
            return;
        }

        renderSelectedFoodCategory();
    };


    /* =================================================
       MAIN CATEGORY BUTTONS
    ================================================= */

    menuMainTabs?.addEventListener("click", event => {
        const button = event.target.closest("[data-main-category]");
        if (!button) return;

        const categoryId = button.dataset.mainCategory;
        if (!menuCategories[categoryId]) return;

        activeMainCategory = categoryId;
        activeSubcategoryIndex = null;
        foodViewBeforeSearch = "directory";

        if (menuSearch) menuSearch.value = "";
        if (foodHeading) foodHeading.textContent = "Food";
        if (foodDescription) foodDescription.textContent = "Good food, made for sharing.";

        renderMenu();
    });


    /* =================================================
       FOOD CATEGORY BUTTONS
    ================================================= */

    menuSubcategoryTabs?.addEventListener("click", event => {
        const button = event.target.closest("[data-subcategory-index]");
        if (!button) return;

        const index = Number(button.dataset.subcategoryIndex);
        if (!Number.isInteger(index) || !FOOD_SUBCATEGORIES[index]) return;

        activeMainCategory = "food";
        activeSubcategoryIndex = index;
        foodViewBeforeSearch = "category";

        if (menuSearch) menuSearch.value = "";
        renderMenu();
    });


    /* =================================================
       BACK TO FOOD CATEGORIES
    ================================================= */

    backToFoodCategories?.addEventListener("click", () => {
        activeMainCategory = "food";
        activeSubcategoryIndex = null;
        foodViewBeforeSearch = "directory";

        if (menuSearch) menuSearch.value = "";
        if (foodHeading) foodHeading.textContent = "Food";
        if (foodDescription) foodDescription.textContent = "Good food, made for sharing.";

        renderMenu();
    });


    /* =================================================
       FOOD SEARCH
    ================================================= */

    menuSearch?.addEventListener("input", () => {
        if (activeMainCategory !== "food") return;

        if (menuSearch.value.trim()) {
            foodViewBeforeSearch = activeSubcategoryIndex === null ? "directory" : "category";
        }

        if (!menuSearch.value.trim() && activeSubcategoryIndex !== null) {
            foodViewBeforeSearch = "category";
        }

        renderMenu();
    });

    // Initial state: show only Food / Drinks / Hukka.
    renderMenu();


    /* =================================================
       OPENING HOURS
       HETAUDA / NEPAL
       06:00 AM — 10:00 PM
    ================================================= */

    const OPEN_HOUR = 6;
    const CLOSE_HOUR = 22;

    const timeZone = "Asia/Kathmandu";


    const getKathmanduParts = () => {

        const formatter = new Intl.DateTimeFormat(
            "en-US",
            {
                timeZone,
                weekday: "long",
                hour: "2-digit",
                minute: "2-digit",
                hourCycle: "h23"
            }
        );

        const parts = formatter.formatToParts(new Date());
        const result = {};

        parts.forEach(part => {
            result[part.type] = part.value;
        });

        return {
            weekday: result.weekday,
            hour: Number(result.hour),
            minute: Number(result.minute)
        };
    };


    const getOpeningStatus = () => {

        const now = getKathmanduParts();

        const currentMinutes =
            now.hour * 60 + now.minute;

        const openingMinutes = OPEN_HOUR * 60;
        const closingMinutes = CLOSE_HOUR * 60;


        if (
            currentMinutes >= openingMinutes &&
            currentMinutes < closingMinutes
        ) {

            return {
                open: true,
                label: "Open now",
                next: "Closes at 10:00 PM"
            };
        }


        if (currentMinutes < openingMinutes) {

            return {
                open: false,
                label: "Closed",
                next: "Opens at 6:00 AM"
            };
        }


        return {
            open: false,
            label: "Closed",
            next: "Opens tomorrow at 6:00 AM"
        };
    };


    /* =================================================
       UPDATE OPENING STATUS
    ================================================= */

    const updateOpeningStatus = () => {

        const status = getOpeningStatus();


        /* HERO */

        const heroStatus = document.getElementById("heroStatus");
        const heroStatusText = document.getElementById("heroStatusText");
        const heroStatusNext = document.getElementById("heroStatusNext");

        if (heroStatus) {
            heroStatus.classList.toggle("is-open", status.open);
            heroStatus.classList.toggle("is-closed", !status.open);
        }

        if (heroStatusText) {
            heroStatusText.textContent = status.label;
        }

        if (heroStatusNext) {
            heroStatusNext.textContent = status.next;
        }


        /* INFO STRIP */

        const mainStatus = document.getElementById("mainCafeStatus");

        const mainStatusText = mainStatus
            ? mainStatus.querySelector(".status-text")
            : null;

        const mainNext = document.getElementById("mainCafeNext");

        if (mainStatus) {
            mainStatus.classList.toggle("is-open", status.open);
            mainStatus.classList.toggle("is-closed", !status.open);
        }

        if (mainStatusText) {
            mainStatusText.textContent = status.label;
        }

        if (mainNext) {
            mainNext.textContent = status.next;
        }


        /* VISIT SECTION */

        const visitStatus = document.getElementById("visitCafeStatus");
        const visitStatusText = document.getElementById("visitStatusText");
        const visitStatusNext = document.getElementById("visitStatusNext");

        if (visitStatus) {
            visitStatus.classList.toggle("is-open", status.open);
            visitStatus.classList.toggle("is-closed", !status.open);
        }

        if (visitStatusText) {
            visitStatusText.textContent = status.label;
        }

        if (visitStatusNext) {
            visitStatusNext.textContent = status.next;
        }
    };


    updateOpeningStatus();

    setInterval(updateOpeningStatus, 30000);

    document.addEventListener("visibilitychange", () => {

        if (document.visibilityState === "visible") {
            updateOpeningStatus();
        }
    });


    /* =================================================
       GALLERY
    ================================================= */

    const galleryCards = document.querySelectorAll(".gallery-card");

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxDescription = document.getElementById("lightboxDescription");
    const lightboxNumber = document.getElementById("lightboxNumber");

    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    const lightboxBackdrop = document.querySelector(".lightbox-backdrop");


    const galleryItems = Array.from(galleryCards).map(card => {

        const image = card.querySelector("img");

        return {
            src: image ? image.getAttribute("src") : "",
            alt: image ? image.getAttribute("alt") : "",
            title: card.dataset.title || "C.A.F.E DE' CONTAINER",
            description: card.dataset.description || ""
        };
    });


    let currentGalleryIndex = 0;


    const updateLightbox = () => {

        if (!galleryItems.length || !lightboxImage) return;

        const currentItem = galleryItems[currentGalleryIndex];

        lightboxImage.src = currentItem.src;
        lightboxImage.alt = currentItem.alt;

        if (lightboxTitle) {
            lightboxTitle.textContent = currentItem.title;
        }

        if (lightboxDescription) {
            lightboxDescription.textContent = currentItem.description;
        }

        if (lightboxNumber) {

            lightboxNumber.textContent =
                `${String(currentGalleryIndex + 1).padStart(2, "0")} / ${String(galleryItems.length).padStart(2, "0")}`;
        }
    };


    const openLightbox = index => {

        if (!lightbox) return;

        currentGalleryIndex = index;

        updateLightbox();

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.classList.add("lightbox-open");

        lightboxClose?.focus();
    };


    const closeLightbox = () => {

        if (!lightbox) return;

        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("lightbox-open");
    };


    const showPrevious = () => {

        if (!galleryItems.length) return;

        currentGalleryIndex = (
            currentGalleryIndex - 1 + galleryItems.length
        ) % galleryItems.length;

        updateLightbox();
    };


    const showNext = () => {

        if (!galleryItems.length) return;

        currentGalleryIndex = (
            currentGalleryIndex + 1
        ) % galleryItems.length;

        updateLightbox();
    };


    galleryCards.forEach((card, index) => {

        card.addEventListener("click", () => {
            openLightbox(index);
        });
    });


    lightboxClose?.addEventListener("click", closeLightbox);
    lightboxPrev?.addEventListener("click", showPrevious);
    lightboxNext?.addEventListener("click", showNext);
    lightboxBackdrop?.addEventListener("click", closeLightbox);


    /* =================================================
       LIGHTBOX KEYBOARD CONTROLS
    ================================================= */

    document.addEventListener("keydown", event => {

        if (!lightbox || !lightbox.classList.contains("open")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowLeft") {
            showPrevious();
        }

        if (event.key === "ArrowRight") {
            showNext();
        }
    });


    /* =================================================
       TOUCH / SWIPE FOR GALLERY
    ================================================= */

    let touchStartX = 0;
    let touchEndX = 0;

    if (lightbox) {

        lightbox.addEventListener(
            "touchstart",
            event => {

                if (event.changedTouches.length) {
                    touchStartX = event.changedTouches[0].screenX;
                }
            },
            { passive: true }
        );


        lightbox.addEventListener(
            "touchend",
            event => {

                if (event.changedTouches.length) {

                    touchEndX = event.changedTouches[0].screenX;

                    const difference = touchEndX - touchStartX;

                    if (Math.abs(difference) < 50) return;

                    if (difference > 0) {
                        showPrevious();
                    } else {
                        showNext();
                    }
                }
            },
            { passive: true }
        );
    }


    /* =================================================
       VIDEO
    ================================================= */

    const atmosphereVideo = document.querySelector(
        ".cafe-atmosphere-video"
    );

    if (atmosphereVideo) {

        atmosphereVideo.play().catch(() => {
            /* Browser may block autoplay. */
        });
    }


    /* =================================================
       IMAGE ERROR HANDLING
    ================================================= */

    document.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", () => {
            image.classList.add("image-error");
        });
    });

});