var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
document.write("<h3>1. Greeting</h3>");
document.write("Hello " + fullName + "<br><br>");

var phone = prompt("Enter your favorite mobile phone model:");
document.write("<h3>2. String Length</h3>");
document.write("My favorite phone is: " + phone + "<br>");
document.write("Length of string: " + phone.length + "<br><br>");

var country = "Pakistani";
document.write("<h3>3. Index Of</h3>");
document.write("String: " + country + "<br>");
document.write("Index of 'n': " + country.indexOf("n") + "<br><br>");

var text = "Hello World";
document.write("<h3>4. Last Index Of</h3>");
document.write("String: " + text + "<br>");
document.write("Last index of 'l': " + text.lastIndexOf("l") + "<br><br>");

document.write("<h3>5. Character At Index</h3>");
document.write("String: Pakistani<br>");
document.write("Character at index 3: " + country.charAt(3) + "<br><br>");

var fullName2 = firstName.concat(" ", lastName);
document.write("<h3>6. concat() Method</h3>");
document.write("Hello " + fullName2 + "<br><br>");

var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.write("<h3>7. Replace</h3>");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<br><br>");


var value = "472";
document.write("<h3>9. String to Number</h3>");
document.write("Value: " + value + "<br>");
document.write("Type: " + typeof value + "<br>");
value = Number(value);
document.write("Value: " + value + "<br>");
document.write("Type: " + typeof value + "<br><br>");

var input = prompt("Enter any word:");
document.write("<h3>10. Upper Case</h3>");
document.write("User input: " + input + "<br>");
document.write("Upper case: " + input.toUpperCase() + "<br><br>");

var word = prompt("Enter a word for title case:");
var titleCase = word.charAt(0).toUpperCase() + word.slice(1);
document.write("<h3>11. Title Case</h3>");
document.write("User input: " + word + "<br>");
document.write("Title case: " + titleCase + "<br><br>");

var num = 35.36;
var result = num.toString().replace(".", "");
document.write("<h3>12. Remove Dot</h3>");
document.write("Number: " + num + "<br>");
document.write("Result: " + result);
