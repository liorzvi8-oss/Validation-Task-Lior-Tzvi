window.addEventListener("pageshow", function () {
    var form = document.getElementById("form1");
    if (form) {
        form.reset();
    }
    pageInitilize();
});

function resetForm() {
    var textFields = ["fName", "lName", "uEmail", "uPass", "confirmPassword", "uMobile"];
    for (var i = 0; i < textFields.length; i++) {
        resetError(textFields[i]);
    }

    resetError("day");
    document.getElementById("month").style.borderColor = "";
    document.getElementById("year").style.borderColor = "";
    document.getElementById("mPhonePref").style.borderColor = "";

    document.getElementById("gender_error").innerHTML = "";
    document.getElementById("terms_error").innerHTML = "";

    document.getElementById("uPass").type = "password";

    setTimeout(function () {
        document.getElementById("year").selectedIndex = 0;
        document.getElementById("month").selectedIndex = 0;
        document.getElementById("day").selectedIndex = 0;
        dayInitilize();
        document.getElementById("mPhonePref").selectedIndex = 0;
    }, 0);
}

function pageInitilize() {
    yearInitilize();
    monthInitilize();
    dayInitilize();
    mobilePrefInitilize();
    attachAutoReset();
}

function attachAutoReset() {
    var textFields = ["fName", "lName", "uEmail", "uPass", "confirmPassword", "uMobile"];
    for (var i = 0; i < textFields.length; i++) {
        (function (id) {
            var el = document.getElementById(id);
            if (el) {
                el.addEventListener("input", function () {
                    resetError(id);
                });
            }
        })(textFields[i]);
    }

    var mPref = document.getElementById("mPhonePref");
    if (mPref) {
        mPref.addEventListener("change", function () {
            resetError("uMobile");
            mPref.style.borderColor = "";
        });
    }

    var dateFields = ["day", "month", "year"];
    for (var i = 0; i < dateFields.length; i++) {
        var el = document.getElementById(dateFields[i]);
        if (el) {
            el.addEventListener("change", function () {
                resetError("day");
                document.getElementById("day").style.borderColor = "";
                document.getElementById("month").style.borderColor = "";
                document.getElementById("year").style.borderColor = "";
            });
        }
    }

    var genders = document.getElementsByName("gender");
    for (var i = 0; i < genders.length; i++) {
        genders[i].addEventListener("change", function () {
            document.getElementById("gender_error").innerHTML = "";
        });
    }

    var terms = document.getElementById("termsID");
    if (terms) {
        terms.addEventListener("change", function () {
            document.getElementById("terms_error").innerHTML = "";
        });
    }
}

function addEmptyOption(selectElement, text) {
    var emptyOpt = document.createElement("option");
    emptyOpt.value = "";
    emptyOpt.text = text;
    selectElement.appendChild(emptyOpt);
}

function yearInitilize() {
    var bYear = document.getElementById("year");
    bYear.innerHTML = "";
    addEmptyOption(bYear, "שנה");

    const minAge = 15;
    const maxYear = new Date().getFullYear() - minAge;
    const minYear = new Date().getFullYear() - 122;
    for (var i = maxYear; i >= minYear; i--) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bYear.appendChild(option);
    }
}

function monthInitilize() {
    var bMonth = document.getElementById("month");
    bMonth.innerHTML = "";
    addEmptyOption(bMonth, "חודש");

    for (var i = 1; i <= 12; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bMonth.appendChild(option);
    }
}

function dayInitilize() {
    var bDay = document.getElementById("day");
    var bMonth = document.getElementById("month");
    var bYear = document.getElementById("year");
    var oldDay = bDay.value;
    var numOfDays = 31;

    switch (bMonth.value) {
        case '4':
        case '6':
        case '9':
        case '11':
            numOfDays = 30;
            break;
        case '2':
            if (bYear.value != "" && isLeapYear(parseInt(bYear.value))) {
                numOfDays = 29;
            } else {
                numOfDays = 28;
            }
            break;
    }

    bDay.innerHTML = "";
    addEmptyOption(bDay, "יום");

    for (var i = 1; i <= numOfDays; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bDay.appendChild(option);
    }

    if (oldDay != "" && parseInt(oldDay) <= numOfDays) {
        bDay.value = oldDay;
    }
}

function mobilePrefInitilize() {
    var prefs = ["050", "052", "053", "054", "055", "058", "059"];
    var mPref = document.getElementById("mPhonePref");
    mPref.innerHTML = "";
    addEmptyOption(mPref, "קידומת");

    for (var i = 0; i < prefs.length; i++) {
        var option = document.createElement("option");
        option.value = prefs[i];
        option.text = prefs[i];
        mPref.appendChild(option);
    }
}

function showPassword() {
    var uPass = document.getElementById("uPass");
    var checkbox = document.getElementById("checkboxID");
    if (checkbox.checked) {
        uPass.type = "text";
    } else {
        uPass.type = "password";
    }
}

function validate() {
    var fName = fNameOK();
    var lName = lNameOK();
    var uEmail = uEmailOK();
    var uPass = uPassOK();
    var confirmPass = confirmPassOK();
    var uMobile = uMobileOK();
    var bDate = bDateOK();
    var gender = genderOK();
    var terms = termsOK();

    return fName && lName && uEmail && uPass && confirmPass && uMobile && bDate && gender && terms;
}

function resetError(id) {
    document.getElementById(id).style.borderColor = "";
    document.getElementById(id + "_error").innerHTML = "";
}

function showError(id, msg) {
    document.getElementById(id).style.borderColor = "red";
    document.getElementById(id + "_error").innerHTML = msg;
}

function fNameOK() {
    var fname = document.getElementById("fName");
    resetError("fName");
    if (fname.value.length == 0) {
        showError("fName", "שדה חובה");
        return false;
    }
    return true;
}

function lNameOK() {
    var lname = document.getElementById("lName");
    resetError("lName");
    if (lname.value.length == 0) {
        showError("lName", "שדה חובה");
        return false;
    }
    return true;
}

function uEmailOK() {
    var uemail = document.getElementById("uEmail");
    resetError("uEmail");
    if (uemail.value.length == 0) {
        showError("uEmail", "שדה חובה");
        return false;
    }
    var atIndex = uemail.value.indexOf("@");
    var dotIndex = uemail.value.lastIndexOf(".");
    if (atIndex < 1 || dotIndex < atIndex + 2 || dotIndex + 2 >= uemail.value.length) {
        showError("uEmail", "כתובת אימייל לא תקינה");
        return false;
    }
    return true;
}

function uPassOK() {
    var upass = document.getElementById("uPass");
    resetError("uPass");
    if (upass.value.length == 0) {
        showError("uPass", "שדה חובה");
        return false;
    }
    if (upass.value.length < 6) {
        showError("uPass", "סיסמא חייבת להכיל לפחות 6 תווים");
        return false;
    }
    let uPass = document.getElementById("uPass").value;
    document.getElementById("uPass_error").innerHTML = "";
    let hasLetter = false;
    let hasDigit = false;
    for (let i = 0; i < uPass.length; i++) {
        let c = uPass[i];
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            hasLetter = true;
        } else if (c >= '0' && c <= '9') {
            hasDigit = true;
        } else {
            showError("uPass", "סיסמא חייבת להכיל אותיות באנגלית וספרות בלבד");
            return false;
        }
    }
    if (!hasLetter || !hasDigit) {
        showError("uPass", "סיסמא חייבת להכיל גם אותיות באנגלית וגם ספרות");
        return false;
    }
    return true;
}

function confirmPassOK() {
    var upass = document.getElementById("uPass");
    var confirmpass = document.getElementById("confirmPassword");
    resetError("confirmPassword");
    if (confirmpass.value.length == 0) {
        showError("confirmPassword", "שדה חובה");
        return false;
    }
    if (confirmpass.value != upass.value) {
        showError("confirmPassword", "הסיסמאות לא תואמות");
        return false;
    }
    return true;
}

function uMobileOK() {
    var umobile = document.getElementById("uMobile");
    var mPref = document.getElementById("mPhonePref");
    resetError("uMobile");
    mPref.style.borderColor = "";

    var isPrefEmpty = (mPref.value == "");
    var isNumEmpty = (umobile.value.length == 0);

    if (isPrefEmpty && isNumEmpty) {
        mPref.style.borderColor = "red";
        umobile.style.borderColor = "red";
        document.getElementById("uMobile_error").innerHTML = "שדה חובה";
        return false;
    }

    var errors = [];
    if (isPrefEmpty) {
        mPref.style.borderColor = "red";
        errors.push("חסרה קידומת");
    }

    var onlyDigits = true;
    for (var i = 0; i < umobile.value.length; i++) {
        var c = umobile.value[i];
        if (c < '0' || c > '9') {
            onlyDigits = false;
            break;
        }
    }

    if (!onlyDigits) {
        umobile.style.borderColor = "red";
        errors.push("מספר טלפון חייב להכיל ספרות בלבד");
    } else if (umobile.value.length != 7) {
        umobile.style.borderColor = "red";
        errors.push("אורך מספר טלפון 7 ספרות ללא קידומת");
    }

    if (errors.length > 0) {
        document.getElementById("uMobile_error").innerHTML = errors.join("<br>");
        return false;
    }
    return true;
}


function bDateOK() {
    var bDay = document.getElementById("day");
    var bMonth = document.getElementById("month");
    var bYear = document.getElementById("year");
    resetError("day");
    bMonth.style.borderColor = "";
    bYear.style.borderColor = "";

    if (bDay.value == "" || bMonth.value == "" || bYear.value == "") {
        if (bDay.value == "") bDay.style.borderColor = "red";
        if (bMonth.value == "") bMonth.style.borderColor = "red";
        if (bYear.value == "") bYear.style.borderColor = "red";
        document.getElementById("day_error").innerHTML = "יש לבחור תאריך לידה מלא";
        return false;
    }

    switch (bMonth.value) {
        case '4':
        case '6':
        case '9':
        case '11':
            if (parseInt(bDay.value) == 31) {
                showError("day", "*בחודש זה יש 30 יום בלבד");
                return false;
            }
            break;
        case '2':
            if (isLeapYear(parseInt(bYear.value))) {
                if (parseInt(bDay.value) > 29) {
                    showError("day", "*בחודש זה יש 29 יום בלבד");
                    return false;
                }
            } else {
                if (parseInt(bDay.value) > 28) {
                    showError("day", "*בחודש זה יש 28 יום בלבד");
                    return false;
                }
            }
            break;
    }
    return true;
}

function isLeapYear(uYear) {
    if (((uYear % 4 == 0) && (uYear % 100 != 0)) || (uYear % 400 == 0)) {
        return true;
    }
    return false;
}

function genderOK() {
    var genders = document.getElementsByName("gender");
    var isSelected = false;
    document.getElementById("gender_error").innerHTML = "";
    for (var i = 0; i < genders.length; i++) {
        if (genders[i].checked) {
            isSelected = true;
            break;
        }
    }
    if (!isSelected) {
        document.getElementById("gender_error").innerHTML = "שדה חובה";
        return false;
    }
    return true;
}

function termsOK() {
    var terms = document.getElementById("termsID");
    document.getElementById("terms_error").innerHTML = "";
    if (!terms.checked) {
        document.getElementById("terms_error").innerHTML = "חובה לאשר את תנאי השימוש";
        return false;
    }
    return true;
}