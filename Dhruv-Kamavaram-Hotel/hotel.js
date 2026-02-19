a = true
b = true
c = true
d = true
e = true
f = true

let guest_list = []
let waitlistedlist = []

let guest_list2 = []
let waitlistedlist2 = []

let guest_list3 = []
let waitlistedlist3 = []

let guest_list4 = []
let waitlistedlist4 = []

let guest_list5 = []
let waitlistedlist5 = []

let guest_list6 = []
let waitlistedlist6 = []

let guest_list_everything = []
//room 1
function add_guests() {
    let addname = document.getElementById("nameadd").value
    if (guest_list.length < 4) {
        // add name with time
        guest_list.push(addname + " " + new Date().toLocaleTimeString())
        // update list
        document.getElementById("guest_list").innerHTML +=
            "<li>" + guest_list[guest_list.length - 1] + "</li>"
        // clear input
        document.getElementById("nameadd").value = ""
        updateDropdown()

        //for every check in
        guest_list_everything.push(addname + " " + new Date().toLocaleTimeString())
        document.getElementById("check_in_list").innerHTML +=
            "<li>" + guest_list_everything[guest_list_everything.length - 1] + "</li>"
    } else {
        window.alert(addname + " has been waitlisted and will be added when there is space")
        waitlistedlist.push(addname)
    }
}
function updateDropdown() {
   const select = document.getElementById("guests_to_remove"); // get the select element
   select.innerHTML = ""; // clear all existing options
   // Loop through guest_list and create <option> for each guest
   guest_list.forEach(item => {
       const option = document.createElement("option"); // create a new <option>
       option.value = item; // set value to guest name (including time)
       option.textContent = item; // display the guest name in dropdown
       select.appendChild(option); // add this option to the select
   });
}
function remove_guests() {
    const select = document.getElementById("guests_to_remove"); // get the dropdown element by its id
    const delname = select.value; // get the value of the currently selected option in the dropdown
    guest_list = guest_list.filter(name => name !== delname); // remove the selected guest from the list
    const ul = document.getElementById("guest_list"); // get the unordered list element that displays the guests
    ul.innerHTML = ""; // clear it
    guest_list.forEach(name => { // loop through the list to go through everyone
        ul.innerHTML += "<li>" + name + "</li>"; // add it to the checklist
    });
    updateDropdown(); // refresh the dropdown
}
function remove_all_guests() {
    guest_list = [];
    document.getElementById("guest_list").innerHTML = "";
    document.getElementById("nameadd").value = "";
    updateDropdown();
}
function locking(){
    if (a === true){
        a = false
        document.getElementById("nameadd").disabled = true
        document.getElementById("add").disabled = true
        document.getElementById("remove").disabled = true 
        document.getElementById("lock").innerHTML = "Unlock Room"
    }
    else {
        a = true
        document.getElementById("nameadd").disabled = false
        document.getElementById("add").disabled = false
        document.getElementById("remove").disabled = false
        document.getElementById("lock").innerHTML = "Lock Room"
    }
}

//room 2
function add_guests2() {
    let addname2 = document.getElementById("nameadd2").value;
    if (guest_list2.length < 4) {
        // add name with time
        guest_list2.push(addname2 + " " + new Date().toLocaleTimeString());
        // update list
        document.getElementById("guest_list2").innerHTML +=
            "<li>" + guest_list2[guest_list2.length - 1] + "</li>";
        // clear input
        document.getElementById("nameadd2").value = "";
        updateDropdown2();

        //for every check in
        guest_list_everything.push(addname2 + " " + new Date().toLocaleTimeString())
        document.getElementById("check_in_list").innerHTML +=
            "<li>" + guest_list_everything[guest_list_everything.length - 1] + "</li>"
    } else {
        window.alert(addname2 + " has been waitlisted and will be added when there is space");
        waitlistedlist2.push(addname2)
    }
}
function updateDropdown2() {
    const select2 = document.getElementById("guests_to_remove2"); // get the select element for suite 2
    select2.innerHTML = ""; // clear all existing options

    // loop through guest_list2 and create <option> for each guest
    guest_list2.forEach(item2 => {
        const option2 = document.createElement("option"); // create a new <option>
        option2.value = item2; // set value to guest name (including time)
        option2.textContent = item2; // display the guest name in dropdown
        select2.appendChild(option2); // add this option to the select
    });
}
function remove_guests2() {
    const select2 = document.getElementById("guests_to_remove2"); // get the dropdown element by its id
    const delname2 = select2.value; // get the value of the currently selected option in the dropdown

    guest_list2 = guest_list2.filter(name2 => name2 !== delname2); // remove the selected guest from the list

    const ul = document.getElementById("guest_list2"); // get the unordered list element that displays the guests
    ul.innerHTML = ""; // clear it

    guest_list2.forEach(name2 => { // loop through the list to go through everyone
        ul.innerHTML += "<li>" + name2 + "</li>"; // add it to the checklist
    });

    updateDropdown2(); // refresh the dropdown
}
function remove_all_guests2() {
    guest_list2 = [];
    document.getElementById("guest_list2").innerHTML = "";
    document.getElementById("nameadd2").value = "";
    updateDropdown2();
}
function locking2(){
    if (b === true){
        b = false
        document.getElementById("nameadd2").disabled = true
        document.getElementById("add2").disabled = true
        document.getElementById("remove2").disabled = true 
        document.getElementById("lock2").innerHTML = "Unlock Room"
    }
    else {
        b = true
        document.getElementById("nameadd2").disabled = false
        document.getElementById("add2").disabled = false
        document.getElementById("remove2").disabled = false
        document.getElementById("lock2").innerHTML = "Lock Room"
    }
}

//room 3
function add_guests3() {
    let addname3 = document.getElementById("nameadd3").value;
    if (guest_list3.length < 4) {
        // add name with time
        guest_list3.push(addname3 + " " + new Date().toLocaleTimeString());
        // update list
        document.getElementById("guest_list3").innerHTML +=
            "<li>" + guest_list3[guest_list3.length - 1] + "</li>";
        // clear input
        document.getElementById("nameadd3").value = "";
        updateDropdown3();

        //for every check in
        guest_list_everything.push(addname3 + " " + new Date().toLocaleTimeString())
        document.getElementById("check_in_list").innerHTML +=
            "<li>" + guest_list_everything[guest_list_everything.length - 1] + "</li>"
    } else {
        window.alert(addname3 + " has been waitlisted and will be added when there is space");
        waitlistedlist2.push(addname3)
    }
}
function updateDropdown3() {
    const select3 = document.getElementById("guests_to_remove3"); // get the select element for suite 2
    select3.innerHTML = ""; // clear all existing options

    // loop through guest_list2 and create <option> for each guest
    guest_list3.forEach(item3 => {
        const option3 = document.createElement("option"); // create a new <option>
        option3.value = item3; // set value to guest name (including time)
        option3.textContent = item3; // display the guest name in dropdown
        select3.appendChild(option3); // add this option to the select
    });
}
function remove_guests3() {
    const select3 = document.getElementById("guests_to_remove3"); // get the dropdown element by its id
    const delname3 = select3.value; // get the value of the currently selected option in the dropdown

    guest_list3 = guest_list3.filter(name3 => name3 !== delname3); // remove the selected guest from the list

    const ul = document.getElementById("guest_list3"); // get the unordered list element that displays the guests
    ul.innerHTML = ""; // clear it

    guest_list3.forEach(name3 => { // loop through the list to go through everyone
        ul.innerHTML += "<li>" + name3 + "</li>"; // add it to the checklist
    });

    updateDropdown3(); // refresh the dropdown
}
function remove_all_guests3() {
    guest_list3 = [];
    document.getElementById("guest_list3").innerHTML = "";
    document.getElementById("nameadd3").value = "";
    updateDropdown3();
}
function locking3(){
    if (c === true){
        c = false
        document.getElementById("nameadd3").disabled = true
        document.getElementById("add3").disabled = true
        document.getElementById("remove3").disabled = true 
        document.getElementById("lock3").innerHTML = "Unlock Room"
    }
    else {
        c = true
        document.getElementById("nameadd3").disabled = false
        document.getElementById("add3").disabled = false
        document.getElementById("remove3").disabled = false
        document.getElementById("lock3").innerHTML = "Lock Room"
    }
}

//room 4
function add_guests4() {
    let addname4 = document.getElementById("nameadd4").value;
    if (guest_list4.length < 4) {
        guest_list4.push(addname4 + " " + new Date().toLocaleTimeString());
        document.getElementById("guest_list4").innerHTML +=
            "<li>" + guest_list4[guest_list4.length - 1] + "</li>";
        document.getElementById("nameadd4").value = "";
        updateDropdown4();

        guest_list_everything.push(addname4 + " " + new Date().toLocaleTimeString());
        document.getElementById("check_in_list").innerHTML +=
            "<li>" + guest_list_everything[guest_list_everything.length - 1] + "</li>";
    } else {
        window.alert(addname4 + " has been waitlisted");
        waitlistedlist4.push(addname4);
    }
}
function updateDropdown4() {
    const select4 = document.getElementById("guests_to_remove4");
    select4.innerHTML = "";
    guest_list4.forEach(item4 => {
        const option4 = document.createElement("option");
        option4.value = item4;
        option4.textContent = item4;
        select4.appendChild(option4);
    });
}
function remove_guests4() {
    const select4 = document.getElementById("guests_to_remove4");
    const delname4 = select4.value;
    guest_list4 = guest_list4.filter(name4 => name4 !== delname4);
    const ul = document.getElementById("guest_list4");
    ul.innerHTML = "";
    guest_list4.forEach(name4 => {
        ul.innerHTML += "<li>" + name4 + "</li>";
    });
    updateDropdown4();
}
function remove_all_guests4() {
    guest_list4 = [];
    document.getElementById("guest_list4").innerHTML = "";
    document.getElementById("nameadd4").value = "";
    updateDropdown4();
}
function locking4() {
    if (d === true) {
        d = false;
        document.getElementById("nameadd4").disabled = true;
        document.getElementById("add4").disabled = true;
        document.getElementById("remove4").disabled = true;
        document.getElementById("lock4").innerHTML = "Unlock Room";
    } else {
        d = true;
        document.getElementById("nameadd4").disabled = false;
        document.getElementById("add4").disabled = false;
        document.getElementById("remove4").disabled = false;
        document.getElementById("lock4").innerHTML = "Lock Room";
    }
}

//room 5
function add_guests5() {
    let addname5 = document.getElementById("nameadd5").value;
    if (guest_list5.length < 4) {
        guest_list5.push(addname5 + " " + new Date().toLocaleTimeString());
        document.getElementById("guest_list5").innerHTML +=
            "<li>" + guest_list5[guest_list5.length - 1] + "</li>";
        document.getElementById("nameadd5").value = "";
        updateDropdown5();

        guest_list_everything.push(addname5 + " " + new Date().toLocaleTimeString());
        document.getElementById("check_in_list").innerHTML +=
            "<li>" + guest_list_everything[guest_list_everything.length - 1] + "</li>";
    } else {
        window.alert(addname5 + " has been waitlisted");
        waitlistedlist5.push(addname5);
    }
}
function updateDropdown5() {
    const select5 = document.getElementById("guests_to_remove5");
    select5.innerHTML = "";
    guest_list5.forEach(item5 => {
        const option5 = document.createElement("option");
        option5.value = item5;
        option5.textContent = item5;
        select5.appendChild(option5);
    });
}
function remove_guests5() {
    const select5 = document.getElementById("guests_to_remove5");
    const delname5 = select5.value;
    guest_list5 = guest_list5.filter(name5 => name5 !== delname5);
    const ul = document.getElementById("guest_list5");
    ul.innerHTML = "";
    guest_list5.forEach(name5 => {
        ul.innerHTML += "<li>" + name5 + "</li>";
    });
    updateDropdown5();
}
function remove_all_guests5() {
    guest_list5 = [];
    document.getElementById("guest_list5").innerHTML = "";
    document.getElementById("nameadd5").value = "";
    updateDropdown5();
}
function locking5() {
    if (e === true) {
        e = false;
        document.getElementById("nameadd5").disabled = true;
        document.getElementById("add5").disabled = true;
        document.getElementById("remove5").disabled = true;
        document.getElementById("lock5").innerHTML = "Unlock Room";
    } else {
        e = true;
        document.getElementById("nameadd5").disabled = false;
        document.getElementById("add5").disabled = false;
        document.getElementById("remove5").disabled = false;
        document.getElementById("lock5").innerHTML = "Lock Room";
    }
}

//room 6
function add_guests6() {
    let addname6 = document.getElementById("nameadd6").value;
    if (guest_list6.length < 4) {
        guest_list6.push(addname6 + " " + new Date().toLocaleTimeString());
        document.getElementById("guest_list6").innerHTML +=
            "<li>" + guest_list6[guest_list6.length - 1] + "</li>";
        document.getElementById("nameadd6").value = "";
        updateDropdown6();

        guest_list_everything.push(addname6 + " " + new Date().toLocaleTimeString());
        document.getElementById("check_in_list").innerHTML +=
            "<li>" + guest_list_everything[guest_list_everything.length - 1] + "</li>";
    } else {
        window.alert(addname6 + " has been waitlisted");
        waitlistedlist6.push(addname6);
    }
}
function updateDropdown6() {
    const select6 = document.getElementById("guests_to_remove6");
    select6.innerHTML = "";
    guest_list6.forEach(item6 => {
        const option6 = document.createElement("option");
        option6.value = item6;
        option6.textContent = item6;
        select6.appendChild(option6);
    });
}
function remove_guests6() {
    const select6 = document.getElementById("guests_to_remove6");
    const delname6 = select6.value;
    guest_list6 = guest_list6.filter(name6 => name6 !== delname6);
    const ul = document.getElementById("guest_list6");
    ul.innerHTML = "";
    guest_list6.forEach(name6 => {
        ul.innerHTML += "<li>" + name6 + "</li>";
    });
    updateDropdown6();
}
function remove_all_guests6() {
    guest_list6 = [];
    document.getElementById("guest_list6").innerHTML = "";
    document.getElementById("nameadd6").value = "";
    updateDropdown6();
}
function locking6() {
    if (f === true) {
        f = false;
        document.getElementById("nameadd6").disabled = true;
        document.getElementById("add6").disabled = true;
        document.getElementById("remove6").disabled = true;
        document.getElementById("lock6").innerHTML = "Unlock Room";
    } else {
        f = true;
        document.getElementById("nameadd6").disabled = false;
        document.getElementById("add6").disabled = false;
        document.getElementById("remove6").disabled = false;
        document.getElementById("lock6").innerHTML = "Lock Room";
    }
}