var form = document.getElementById("enquiry");
var q = new URLSearchParams(location.search);
var prod = q.get("product");
var topic = q.get("topic");
if (prod) form.product.value = prod;
if (topic === "partnership") form.message.value = "I would like to enquire about a partnership with Meterax.";
if (topic === "catalogue") form.message.value = "Please send me your latest product catalogues.";

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var f = form.elements;
  var subject = "Website enquiry" + (f.product.value ? ": " + f.product.value : "") + " (" + f.company.value + ")";
  var body = "Name: " + f.name.value + "\nCompany: " + f.company.value + "\nEmail: " + f.email.value +
    "\nPhone: " + f.phone.value + "\nProduct requirement: " + f.product.value + "\n\n" + f.message.value;
  location.href = "mailto:meteraxenergymeasurement@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  document.getElementById("f-note").textContent = "Your email app should open now. If it doesn't, email us directly at meteraxenergymeasurement@gmail.com.";
});
