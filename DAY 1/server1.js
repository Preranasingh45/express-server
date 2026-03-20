const date = new Date().toDateString();
const time = new Date().toLocaleTimeString();

console.log("Today's Date: ", date);
console.log("Current time: ", time);

import moment from "moment";

const now = moment();

console.log("Default: ", now.format());
console.log("Date: ", now.format("DD-MM-YYYY"));
console.log("Time: ", now.format("hh:mm:ss A"));
console.log("Full : ", now.format("dddd, MMMM Do YYYY, h:mm:ss a"));    