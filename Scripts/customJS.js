function toCustomised() {
    window.location.href = "customised.html";      //navigates forward to customised order page
}

function onlyOneCut(box) {
    var checkboxes = document.getElementsByName('cut')     //ensures only max 1 box is ticked for cut
    checkboxes.forEach((choice) => {
        if (choice !== box) choice.checked = false
    })
}

function onlyOneCook(box) {
    var checkboxes = document.getElementsByName('cook')    //ensures only max 1 box is ticked for cook
    checkboxes.forEach((choice) => {
        if (choice !== box) choice.checked = false
    })
}