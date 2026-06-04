window.addEventListener("DOMContentLoaded", (event) => {

    // --- Hedera augstuma ierakstīšana, lai strādātu ar to CSSā --- // 
    
    const header = document.getElementsByTagName("header")[0];
    const html = document.documentElement;

    function updateHeaderHeight()
    {
        const height = header.offsetHeight;
        html.style.setProperty("--header-height", height + "px");
    }

    const resizeObserver = new ResizeObserver(() => updateHeaderHeight());    // atjauno vērtību, ja mainās izmērs
    resizeObserver.observe(header);

    updateHeaderHeight(); // sākotnējais augstums
    
    // --- Tabulas attēlošana pēc pogas uzklikšķināšanas --- //

    const tableButton = document.getElementById("advanced-price-list-label");
    const table = document.getElementById("advanced-price-list");

    tableButton.addEventListener("click", () =>
    {
        if (table.style.display !== "block")
        {
            table.style.display = "block";
            tableButton.style.marginBottom = "30px";
        }
        else
        {
            table.style.display = "none";
            tableButton.style.marginBottom = "0px";
        }
    });

    // --- Foto galerijas darbināšana --- //

    const carousel = document.getElementById("gallery-carousel");
    const nextBtn = document.getElementsByClassName("next")[0];
    const prevBtn = document.getElementsByClassName("prev")[0];

    nextBtn.addEventListener("click", () =>
    {
        const isEnd = carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollWidth - 1;    // pārbaudam, vai mēs neesam galerijas beigās (+/- 1px)

        if (isEnd)
        {
            carousel.scrollTo({    // atgriežamies sākumā
                left: 0,
                behavior: "smooth"
            });
        }
        else
        {
            carousel.scrollBy({    // ejam vienu slaidu uz priekšu 
                left: carousel.offsetWidth,
                behavior: "smooth"
            });
        }
    });

    prevBtn.addEventListener("click", () =>
    {
        const isStart = carousel.scrollLeft <= 0;    // pārbaudam, vai mēs neesam galerijas sākumā

        if (isStart)
        {
            carousel.scrollTo({    // atgriežamies beigās
                left: carousel.scrollWidth,
                behavior: "smooth"
            });
        }
        else
        {
            carousel.scrollBy({    // ejam vienu slaidu atpakaļ
                left: -carousel.offsetWidth,
                behavior: "smooth"
            });
        }
    });

    // --- Atsauksmju atveidošana no JSON objekta ar jQuery palīdzību --- //

    function createReview(review)
    {
        const $reviewCard = $("<div>", {class: "review-card"});
        
        const $reviewPic = $("<img>");
        if (review.type === "person")
        {
            $reviewPic.attr({src: "images/user_profile.png", alt: "Fiziskā persona"});
        }
        else
        {
            $reviewPic.attr({src: "images/company_profile.png", alt: "Uzņēmums"});
        }

        const $reviewContent = $("<div>");

        const $reviewAuthor = $("<h3>").text(review.author);
        const $reviewText = $("<p>").text(review.text);

        $reviewContent.append($reviewAuthor, $reviewText);
        
        $reviewCard.append($reviewPic, $reviewContent);

        return $reviewCard;
    }

    const $reviewList = $("#review-list");

    $.each(reviews, function (_, review) {
        $reviewList.append(createReview(review));
    });

    // --- Dinamiskā atsauksmes pievienošanas loga izveidošana bez ārējām bibliotēkām --- //

    function createPopupWindow()
    {
        const reviewSection = document.getElementById("reviews");

        const popupWindow = document.createElement("div");
        popupWindow.id = "popup-window";
        popupWindow.style.display = "flex";
        document.body.style.overflow = "hidden";
        reviewSection.append(popupWindow);
        
        
        const popupContent = document.createElement("div");
        popupContent.id = "popup-content";
        popupWindow.append(popupContent);

        const closeBtn = document.createElement("p");
        closeBtn.id = "close-popup-window";
        closeBtn.innerHTML = "&times;";
        popupContent.append(closeBtn);

        const reviewHeading = document.createElement("h2");
        reviewHeading.textContent = "Pievienot atsauksmi";
        popupContent.append(reviewHeading);

        const reviewForm = document.createElement("form");
        reviewForm.id = "review-form";
        reviewForm.noValidate = true;
        reviewForm.action = "https://www.w3schools.com/action_page.php";
        reviewForm.method = "get";
        reviewForm.target = "_blank";
        popupContent.append(reviewForm);

        const fieldset = document.createElement("fieldset");
        reviewForm.append(fieldset);

        const legend = document.createElement("legend");
        legend.textContent = "Kas jūs esat?";
        fieldset.append(legend);

        const reviewTypePersonDiv = document.createElement("div");
        fieldset.append(reviewTypePersonDiv);

        const reviewTypePersonRadio = document.createElement("input");
        reviewTypePersonRadio.type = "radio";
        reviewTypePersonRadio.name = "review-type";
        reviewTypePersonRadio.id = "review-type-person";
        reviewTypePersonRadio.value = "Fiziskā persona";
        reviewTypePersonRadio.checked = true;
        reviewTypePersonDiv.append(reviewTypePersonRadio);

        const reviewTypePersonLabel = document.createElement("label");
        reviewTypePersonLabel.htmlFor = "review-type-person";
        reviewTypePersonLabel.id = "label-for-review-type-person";
        reviewTypePersonLabel.textContent = "Fiziskā persona";
        reviewTypePersonDiv.append(reviewTypePersonLabel);

        const reviewTypeBusinessDiv = document.createElement("div");
        fieldset.append(reviewTypeBusinessDiv);

        const reviewTypeBusinessRadio = document.createElement("input");
        reviewTypeBusinessRadio.type = "radio";
        reviewTypeBusinessRadio.name = "review-type";
        reviewTypeBusinessRadio.id = "review-type-business";
        reviewTypeBusinessRadio.value = "Uzņēmums";
        reviewTypeBusinessDiv.append(reviewTypeBusinessRadio);

        const reviewTypeBusinessLabel = document.createElement("label");
        reviewTypeBusinessLabel.htmlFor = "review-type-business";
        reviewTypeBusinessLabel.textContent = "Uzņēmums";
        reviewTypeBusinessDiv.append(reviewTypeBusinessLabel);

        const personalDataDiv = document.createElement("div");
        personalDataDiv.id = "personal-data";
        reviewForm.append(personalDataDiv);

        const nameColumn = document.createElement("div");
        nameColumn.classList.add("personal-data-column");
        personalDataDiv.append(nameColumn);

        const nameColumnLabel = document.createElement("label");
        nameColumnLabel.htmlFor = "review-author";
        nameColumnLabel.id = "review-author-label";
        nameColumnLabel.textContent = "Vārds";
        nameColumn.append(nameColumnLabel);

        const nameColumnInput = document.createElement("input");
        nameColumnInput.type = "text";
        nameColumnInput.name = "review-author";
        nameColumnInput.placeholder = "Jānis";
        nameColumnInput.required = true;
        nameColumnInput.id = "review-author";
        nameColumn.append(nameColumnInput);

        const phoneColumn = document.createElement("div");
        phoneColumn.classList.add("personal-data-column");
        personalDataDiv.append(phoneColumn);

        const phoneColumnLabel = document.createElement("label");
        phoneColumnLabel.htmlFor = "review-author-phone";
        phoneColumnLabel.textContent = "Telefona numurs";
        phoneColumn.append(phoneColumnLabel);

        const phoneColumnInput = document.createElement("input");
        phoneColumnInput.type = "text";
        phoneColumnInput.name = "review-author-phone";
        phoneColumnInput.placeholder = "29999999";
        phoneColumnInput.id = "review-author-phone";
        phoneColumn.append(phoneColumnInput);

        const warning = document.createElement("p");
        warning.textContent = "Dati tiks izmantoti identifikācijai un atbildes sniegšanai.";
        reviewForm.append(warning);

        const textarea = document.createElement("textarea");
        textarea.placeholder = "Jūsu atsauksme*";
        textarea.name = "review-text";
        textarea.id = "review-text";
        textarea.required = true;
        reviewForm.append(textarea);

        const submitBtn = document.createElement("button");
        submitBtn.type = "submit";
        submitBtn.classList.add("btn");
        submitBtn.id = "submit-btn";
        submitBtn.textContent = "Apstiprināt";
        reviewForm.append(submitBtn);
    }

    function updateFields(personRadioBtn, businessRadioBtn, authorInput, authorLabel) {    // teksta mainīšana atkarībā no izvēlētā autora tipa
        if (personRadioBtn.checked) {
            authorLabel.textContent = "Vārds";
            authorInput.placeholder = "Jānis";
        }
        else if (businessRadioBtn.checked) {
            authorLabel.textContent = "Nosaukums";
            authorInput.placeholder = 'SIA "Ābols"';
        }
    }

    // --- Atsauksmes pievienošanas loga atvēršana un aizvēršana --- //

    const openBtn = document.getElementById("open-popup-window");

    openBtn.onclick = () => {     
        createPopupWindow();

        const personRadioBtn = document.getElementById("review-type-person");
        const businessRadioBtn = document.getElementById("review-type-business");
        const authorLabel = document.getElementById("review-author-label");
        const authorInput = document.getElementById("review-author");

        personRadioBtn.addEventListener("change", () =>
        {
            updateFields(personRadioBtn, businessRadioBtn, authorInput, authorLabel);
        });

        businessRadioBtn.addEventListener("change", () =>
        {
            updateFields(personRadioBtn, businessRadioBtn, authorInput, authorLabel);
        });


        const popupWindow = document.getElementById("popup-window");

        const closeBtn = document.getElementById("close-popup-window");
        closeBtn.onclick = () =>    // ja noklikšķina uz aizvēršanas pogu
        {
            popupWindow.remove();
            document.body.style.overflow = "";
        };

        popupWindow.onclick = (e) =>    // ja noklikšķina ārpus atsauksmes pievienošanas loga satura
        {
            if (e.target === popupWindow)
            {
                popupWindow.remove();
                document.body.style.overflow = "";
            }
        };

        // --- Datu formas apstrāde --- //

        document.addEventListener("submit", (e) => 
        {
            if (e.target.id === "review-form") 
            {
                e.preventDefault();

                let isInputCorrect = true;
                
                authorInput.value = authorInput.value.trim();
                const nameInputPattern = /^\p{L}+[\p{L}\s]*$/u;

                if (authorInput.value === "")    // pārbaude, ka vārds/nosaukums nav tukšs
                {
                    authorInput.style.borderColor = "red";

                    if (!document.getElementById("name-warning"))
                    {
                        const warning = document.createElement("p");
                        warning.id = "name-warning";
                        const nameColumn = document.getElementsByClassName("personal-data-column")[0];
                        nameColumn.append(warning);
                    }
                    const warning = document.getElementById("name-warning");
                    if (personRadioBtn.checked) warning.textContent = "Ievadiet vārdu!";
                    else warning.textContent = "Ievadiet nosaukumu!";
                    warning.style.fontSize = "18px";
                    warning.style.color = "red";
                    warning.style.marginBottom = "10px";
                    
                    isInputCorrect = false;
                }
                else if (authorInput.value.length > 50)    // pārbaude, ka vārds/nosaukums nav garāks par 50 simboliem
                {
                    authorInput.style.borderColor = "red";

                    if (!document.getElementById("name-warning"))
                    {
                        const warning = document.createElement("p");
                        warning.id = "name-warning";
                        const nameColumn = document.getElementsByClassName("personal-data-column")[0];
                        nameColumn.append(warning);
                    }
                    const warning = document.getElementById("name-warning");
                    if (personRadioBtn.checked) warning.textContent = "Pārāk garš vārds!";
                    else warning.textContent = "Pārāk garš nosaukums!";
                    warning.style.fontSize = "18px";
                    warning.style.color = "red";
                    warning.style.marginBottom = "10px";

                    isInputCorrect = false;
                }
                else if (personRadioBtn.checked && !nameInputPattern.test(authorInput.value))    // pārbaude, ka vārdā nav izmantoti neatļautie simboli
                {
                    authorInput.style.borderColor = "red";

                    if (!document.getElementById("name-warning"))
                    {
                        const warning = document.createElement("p");
                        warning.id = "name-warning";
                        const nameColumn = document.getElementsByClassName("personal-data-column")[0];
                        nameColumn.append(warning);
                    }
                    const warning = document.getElementById("name-warning");
                    warning.textContent = "Ievadiet tikai burtus vai atstarpes!";
                    warning.style.fontSize = "18px";
                    warning.style.color = "red";
                    warning.style.marginBottom = "10px";

                    isInputCorrect = false;
                }
                else 
                {
                    authorInput.style.borderColor = "rgb(191, 189, 189)";

                    if (document.getElementById("name-warning"))
                    {
                        document.getElementById("name-warning").remove();
                    }
                }

                const phoneInput = document.getElementById("review-author-phone");
                const phoneInputPattern = /^\+?[0-9 ]+$/;
                phoneInput.value = phoneInput.value.trim();

                if (phoneInput.value === "")    // pārbaude, ka telefona numurs nav tukšs
                {
                    phoneInput.style.borderColor = "red";

                    if (!document.getElementById("phone-warning"))
                    {
                        const warning = document.createElement("p");
                        warning.id = "phone-warning";
                        const phoneColumn = document.getElementsByClassName("personal-data-column")[1];
                        phoneColumn.append(warning);
                    }
                    const warning = document.getElementById("phone-warning");
                    warning.textContent = "Ievadiet telefona numuru!";
                    warning.style.fontSize = "18px";
                    warning.style.color = "red";
                    warning.style.marginBottom = "10px";

                    isInputCorrect = false;
                }
                else if (phoneInput.value.length > 25)    // pārbaude, ka telefona numurs nav garāks par 25 simboliem
                {
                    phoneInput.style.borderColor = "red";

                    if (!document.getElementById("phone-warning"))
                    {
                        const warning = document.createElement("p");
                        warning.id = "phone-warning";
                        const phoneColumn = document.getElementsByClassName("personal-data-column")[1];
                        phoneColumn.append(warning);
                    }
                    const warning = document.getElementById("phone-warning");
                    warning.textContent = "Pārāk garš numurs!";
                    warning.style.fontSize = "18px";
                    warning.style.color = "red";
                    warning.style.marginBottom = "10px";
                }
                else if (!phoneInputPattern.test(phoneInput.value))    // pārbaude, ka telefona numurs nesatur neatļautos simbolus
                {
                    phoneInput.style.borderColor = "red";

                    if (!document.getElementById("phone-warning"))
                    {
                        const warning = document.createElement("p");
                        warning.id = "phone-warning";
                        const phoneColumn = document.getElementsByClassName("personal-data-column")[1];
                        phoneColumn.append(warning);
                    }
                    const warning = document.getElementById("phone-warning");
                    warning.textContent = "Ievadiet tikai ciparus, plusu vai atstarpes!";
                    warning.style.fontSize = "18px";
                    warning.style.color = "red";
                    warning.style.marginBottom = "10px";

                    isInputCorrect = false;
                }
                else 
                {
                    phoneInput.style.borderColor = "rgb(191, 189, 189)";

                    if (document.getElementById("phone-warning"))
                    {
                        document.getElementById("phone-warning").remove();
                    }
                }

                const reviewInput = document.getElementById("review-text");
                reviewInput.value = reviewInput.value.trim();

                if (reviewInput.value === "")    // pārbaude, ka atsauksme nav tukša
                {
                    reviewInput.style.borderColor = "red";

                    if (!document.getElementById("review-warning"))
                    {
                        const warning = document.createElement("p");
                        warning.id = "review-warning";
                        const submitBtn = document.getElementById("submit-btn");
                        submitBtn.before(warning);
                    }
                    const warning = document.getElementById("review-warning");
                    warning.textContent = "Ievadiet atsauksmes tekstu!";
                    warning.style.fontSize = "18px";
                    warning.style.color = "red";
                    warning.style.marginBottom = "20px";
                    reviewInput.style.marginBottom = "10px"; 

                    isInputCorrect = false;
                }
                else 
                {
                    reviewInput.style.borderColor = "rgb(191, 189, 189)";

                    if (document.getElementById("review-warning"))
                    {
                        document.getElementById("review-warning").remove();
                        reviewInput.style.marginBottom = "20px"; 
                    }
                }

                if (isInputCorrect === true)    // sūtām atsauksmi tikai tad, ja viss ir pareizi aizpildīts
                {
                    e.target.submit();
                    popupWindow.remove();
                    document.body.style.overflow = "";
                }
            }
        });
    };
});