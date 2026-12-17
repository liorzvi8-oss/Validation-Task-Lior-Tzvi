window.onload = pageInitilize;

function pageInitilize() {
    yearInitilize();
    monthInitilize();
    dayInitilize();
    mobilePrefInitilize();
}

function yearInitilize() {

    var bYear = document.getElementById("year");

    const minAge = 10;
    const maxYear = new Date().getFullYear() - minAge;
    const minYear = new Date().getFullYear() - 122;

    for (var i = maxYear; i >= minYear; i--) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bYear.appendChild(option);
    }

    var defaultUserAge = 20;
    var defaultYear = defaultUserAge - minAge;
    bYear.selectedIndex = defaultYear;
}

function monthInitilize() {

    var bMonth = document.getElementById("month");

    for (var i = 1; i <= 12; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bMonth.appendChild(option);
    }

    bMonth.selectedIndex = 2;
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
            if (isLeapYear(parseInt(bYear.value))) {
                numOfDays = 29;
            }
            else {
                numOfDays = 28;
            }
            break;
    }

    bDay.innerHTML = "";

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

    for (var i = 0; i < prefs.length; i++) {
        var option = document.createElement("option");
        option.value = prefs[i];
        option.text = prefs[i];
        mPref.appendChild(option);
    }

    mPref.selectedIndex = 1;
}

function showPassword() {
    var uPass = document.getElementById("uPass");
    var checkbox = document.getElementById("checkboxID");

    if (checkbox.checked) {
        uPass.type = "text";
    }
    else {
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

    return fName && lName && uEmail && uPass && confirmPass && uMobile && bDate;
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
        showError("fName", "חסר שם פרטי!");
        return false;
    }

    return true;
}

function lNameOK() {

    var lname = document.getElementById("lName");

    resetError("lName");
    if (lname.value.length == 0) {
        showError("lName", "חסר שם משפחה!");
        return false;
    }

    return true;
}

function uEmailOK() {

    var uemail = document.getElementById("uEmail");

    resetError("uEmail");
    if (uemail.value.length == 0) {
        showError("uEmail", "חסר אימייל!");
        return false;
    }

    return true;
}

function uPassOK() {

    var upass = document.getElementById("uPass");

    resetError("uPass");
    if (upass.value.length == 0) {
        showError("uPass", "חסר סיסמא!");
        return false;
    }

    if (upass.value.length < 6) {
        showError("uPass", "סיסמא חייבת להכיל לפחות 6 תווים!");
        return false;
    }

    for (var i = 0; i < upass.value.length; i++) {
        var c = upass.value[i];
        if (!(c >= 'a' && c <= 'z') && !(c >= 'A' && c <= 'Z') && !(c >= '0' && c <= '9')) {
            showError("uPass", "סיסמא חייבת להכיל אותיות באנגלית וספרות בלבד!");
            return false;
        }
    }

    return true;
}

function confirmPassOK() {

    var upass = document.getElementById("uPass");
    var confirmpass = document.getElementById("confirmPassword");

    resetError("confirmPassword");
    if (confirmpass.value.length == 0) {
        showError("confirmPassword", "חסר אימות סיסמא!");
        return false;
    }

    if (confirmpass.value != upass.value) {
        showError("confirmPassword", "הסיסמאות לא תואמות!");
        return false;
    }

    return true;
}

function uMobileOK() {

    var umobile = document.getElementById("uMobile");

    resetError("uMobile");
    if (umobile.value.length == 0) {
        showError("uMobile", "חסר טלפון!");
        return false;
    }

    if (umobile.value.length != 7) {
        showError("uMobile", "מספר טלפון חייב להכיל 7 ספרות!");
        return false;
    }

    return true;
}

function bDateOK() {

    var bDay = document.getElementById("day");
    var bMonth = document.getElementById("month");
    var bYear = document.getElementById("year");

    resetError("day");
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
            }
            else {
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