const emblemClue1 = "Eagle";
const emblemClue2 = "Laurel";
const emblemClue3 = 7;
let location1 = "";
let location2 = "";


if (emblemClue1 === "Eagle") {
    location1 = "Forum";
} else if (emblemClue1 === "Lion") {
    location1 = "Colosseum"; 
} else {
    location1 = "Villa";
}

if (emblemClue2 === "Laurel" && location1 === "Forum") {
    location1 += " of Augustus";
} else if (emblemClue2 === "Grapes" || location1 === "Villa") {
    location1 += " of Pompey"
}

switch (emblemClue3) {
    case 3:
        location1 += " South"
        break;
    case 4:
        location1 += " West"
        break;
    case 7:
        location1 += " North"
        break;
    case 9:
        location1 += " East"
        break;
}

//Q: Its important to be careful when using "==" because it is a less strict comparator than "===" and it tries to convert the items being compared to the same data type