// Write a program that displays current date and time in ur browser.
var currentDate = new Date();
document.write(currentDate + "<br>");


//Write a program that alerts the current month in words. For example December
var date = new Date();
var monthNum = date.getMonth();
var months = ["January" , "February" , "March" , "April" , "May" , "june" , "july" , "August" , "September" ,
    "october" , "November" , "December"
]
var result = months[monthNum];
alert("Current month : " + result);

// Write a program that alerts the first 3 letters of the current day, for example if
//  today is Sunday then alert will show Sun. 
var date = new Date();
var dayNum = date.getDay();
var days = [ "sun","mon" , "tue" , "wed" , "thu" , "fri" , "sat" ]
var result2 = days[dayNum];
alert("Current day : " + result2);

//Write a program that displays a message “It’s Fun day” if its Saturday or Sunday today.
var date = new Date();
var dayNum = date.getDay();
if(dayNum === 0 || dayNum === 6){
    alert("Its Fun day")
}else{
    alert("Boring days")
}
// Write a program that shows the message “First fifteen days of the month” if the date is 
// less than 16th of the month else shows “Last days of the month”.\
var date2 = new Date();
var dateNum = date2.getDate();
if(dateNum < 16 ){
document.write("First fifteen days of the month" + "<br>")

}else{
    document.write("Last days of the month" + "<br>")
}

//Write a program that determines the minutes since midnight, Jan. 1, 1970 and assigns it to a variable 
// that hasn't been declared beforehand. Use any variable you like to represent the Date object.
var date2 = new Date();
var ms = date2.getTime();
var min = ms/1000/60;
document.write("Current date : " + date2 + "<br>")
document.write("Elapsed millisec since jan 1 1970 : " + ms+ "<br>")
document.write("Elapsed min since jan 1 1970 : " + min+ "<br>")


// Write a program that tests whether it's before noon and alert “Its AM” else “its PM”.
var date2 = new Date();
var time = date2.getHours()
if(time > 12){
    document.write("Its PM"+ "<br>")
}else {
    document.write("Its AM"+ "<br>")

}

//Write a program that creates a Date object for the last day of the last month of 2020 and 
// assigns it to variable named laterDate.
var laterDate = new Date(2020 , 11,31)
document.write("Later date: " + laterDate +"<br>");

// Create a date object of the starting date of this Ramadan and alert the number of days past since 1st 
// Ramadan? Note: 1st Ramadan was on June 18, 2015
var date2 = new Date()
var ramdam = new Date(2015 ,5,18 )
var minus = date2.getTime() - ramdam.getTime();
var final = Math.floor(minus/(1000*24*60*60))
alert(final +  " days have passed since 1st Ramadan, 2015")


// Write a program that displays in your browser the seconds that elapsed between the 
// reference date and the beginning of 2015. 
var referenceDate = new Date("Sat Dec 05 2015 22:50:16 GMT+0500");
var startDate = new Date("Jan 01 2015 00:00:00 GMT+0500");
var minus2 = referenceDate - startDate;
var sec = Math.floor(minus2/1000);
document.write("On reference date " + referenceDate.toString() + ", " +"<br>"+  sec +
 " seconds had passed since beginning of 2015" + "<br>");
 

 // Create a Date object for the current date and time. Extract the hours, reset the date object an
 //  hour ahead and finally display the date object in your browser.
 var now = new Date();
 document.write(now + "<br>")

 var hour = new Date();
 hour.setHours(hour.getHours() -1);
 document.write(hour  + "<br>")


 //Write a program that creates a date object and show the date in an alert box that is reset to 100 years back?
  var now = new Date("2015-12-05");
alert(now)

 var hour = new Date("2015-12-05");
 hour.setFullYear(hour.getFullYear() -100);
 alert(hour);


 // Write a program to ask the user about his age. Calculate and show his birth year in your browser.

var userAge = +prompt("Enter your Age");
 var today = new Date();
 var currentYear = today.getFullYear();
 var birthDay = currentYear- userAge
 document.write("Your age is : " + userAge + "<br>" + "your birth year is: " + birthDay + "<br>")



// Write a program to generate your K-Electric bill in your browser. All the amounts should be rounded 
// off to 2 decimal places. Display the following fields:

 var name = "ABC Customer";
var Month = "February";
var units = 410;
var charges = 16;
var latePayment = 350;


var netAmount = units* charges;
var grossAmount = netAmount+latePayment;
document.write("<h1>K-Electric Bill</h1>");

document.write("Customer Name: " + name + "<br>");
  document.write("Month: " + Month + "<br>")
document.write("Number of Units: "+ units + "<br>");
document.write("Charges per Unit: " +charges+ "<br><br>");
document.write("Net Amount Payable (within Due Date): " +netAmount+ "<br>")
document.write("Late Payment Surcharge: " + latePayment+ "<br>") 
document.write("Gross Amount Payable (after Due Date): " +grossAmount);