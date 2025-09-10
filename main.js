const event = {
    name: "Sample Event",
    date: "2024-06-15",
    attendees: 150
};

let events = [
    { name: "Event 1", date: "2024-05-20", attendees: 100 },
    { name: "Event 2", date: "2024-06-10", attendees: 200 },
    { name: "Event 3", date: "2024-07-05", attendees: 300 }
];

function allThatIncludes(arr) {
    return arr.filter(event => {
        let lowerName = event.name.toLowerCase();
        return lowerName.includes("a") || lowerName.includes("e");
    });
}


console.log(allThatIncludes(events));

function sortByDate(arr) {
    for(date of arr) {
        date.date = new Date(date.date);
    }
    
    arr.sort((a, b) => a.date - b.date);
    return arr;
};

console.log(sortByDate(events));

function filterByAttendees(arr) {
    let sum = 0;
    for(let event of arr) {
        sum += event.attendees;
    }
    sum = Math.floor(sum / arr.length);
    return arr.filter(event => event.attendees > sum);
}

console.log(filterByAttendees(events));

function minMaxAttendees(arr) {
    const max = Math.max(...arr.map(event => event.attendees));
    const min = Math.min(...arr.map(event => event.attendees));
    return { min, max };
}

console.log(minMaxAttendees(events));

function dateToString(arr) {
    arr.forEach(event => {
        let [year, month, day] = event.date.split("-");
        console.log(`${event.name} відбудеться ${day}.${month}.${year}, кількість учасників: ${event.attendees}`);
    });
}

dateToString(events);


function futureAttendees(arr) {
    const today = new Date();
    return arr
        .filter(event => new Date(event.date) > today)
        .reduce((sum, event) => sum + event.attendees, 0);
}
