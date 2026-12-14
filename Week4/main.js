import { notices } from "./notices.js";

// STEP 1: Check Logged-in User

const user = JSON.parse(
    sessionStorage.getItem("user")
);

// Redirect Guest to Splash Screen

if (!user) {
    location.replace("splash.html");

} else {

    // STEP 2: Prepare Notices

    const list = document.querySelector("#list");

    let customNotices = JSON.parse(
        localStorage.getItem("customNotices") || "[]"
    );

    let deletedNoticeIds = JSON.parse(
        localStorage.getItem("deletedNoticeIds") || "[]"
    );


    // STEP 3: Get All Notices

    function getAllNotices() {

        const remainingNotices = notices.filter(
            (n) => !deletedNoticeIds.includes(n.id)
        );

        return [
            ...customNotices,
            ...remainingNotices
        ];
    }


    // STEP 4: Save Custom Notices

    function saveCustomNotices() {

        localStorage.setItem(
            "customNotices",
            JSON.stringify(customNotices)
        );
    }


    // STEP 5: Render Notice Cards

    function render(items) {

        list.innerHTML = "";

        if (items.length === 0) {

            const empty = document.createElement("li");

            empty.textContent = "No notices found.";

            list.appendChild(empty);

            return;
        }

        items.forEach((n) => {

            const li = document.createElement("li");

            const title = document.createElement("h3");
            title.textContent = n.title;

            const category = document.createElement("p");
            category.textContent = "Category: " + n.category;

            const date = document.createElement("p");
            date.textContent = "Date: " + n.date;

            const message = document.createElement("p");
            message.textContent = n.message;

            li.appendChild(title);
            li.appendChild(category);
            li.appendChild(date);
            li.appendChild(message);


            // Delete Button for All Notices

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {

                const confirmed = confirm(
                    "Are you sure you want to delete this notice?"
                );

                if (confirmed) {

                    if (n.isCustom) {

                        customNotices = customNotices.filter(
                            (item) => item.id !== n.id
                        );

                        saveCustomNotices();

                    } else {

                        deletedNoticeIds.push(n.id);

                        localStorage.setItem(
                            "deletedNoticeIds",
                            JSON.stringify(deletedNoticeIds)
                        );
                    }

                    filterNotices();
                }
            });

            li.appendChild(deleteButton);
            list.appendChild(li);

        }); // End of forEach

    } // End of render


    // STEP 6: Search Notices

    const search = document.querySelector("#search");

    function filterNotices() {

        const text = search.value.toLowerCase();

        const matches = getAllNotices().filter((n) =>

            n.title.toLowerCase().includes(text) ||
            n.category.toLowerCase().includes(text) ||
            n.message.toLowerCase().includes(text)

        );

        render(matches);
    }

    search.addEventListener("input", filterNotices);

    render(getAllNotices());


    // STEP 7: Post a Notice

    const postForm = document.querySelector("#postForm");

    postForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const title = document.querySelector("#title").value.trim();
        const category = document.querySelector("#category").value;
        const dateValue = document.querySelector("#date").value;
        const message = document.querySelector("#message").value.trim();
        const email = document.querySelector("#email").value.trim();

        if (!title || !dateValue || !message || !email) {

            alert("Please complete all fields.");

            return;
        }

        const formattedDate = new Date(
            dateValue + "T00:00:00"
        ).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const newNotice = {

            id: Date.now(),
            title: title,
            category: category,
            date: formattedDate,
            message: message,
            isCustom: true

        };

        customNotices.unshift(newNotice);

        saveCustomNotices();

        postForm.reset();

        search.value = "";

        render(getAllNotices());

        alert("Notice posted successfully!");

    });


    // STEP 8: Greeting and Account Buttons

    const welcome = document.querySelector("#welcome");

    const registerLink = document.querySelector("#registerLink");

    const loginLink = document.querySelector("#loginLink");

    const logoutButton = document.querySelector("#logout");

    welcome.textContent = user.name;

    registerLink.hidden = true;

    loginLink.hidden = true;

    logoutButton.hidden = false;

    logoutButton.addEventListener("click", () => {

        sessionStorage.removeItem("user");

        location.href = "welcome.html";

    });

              }
