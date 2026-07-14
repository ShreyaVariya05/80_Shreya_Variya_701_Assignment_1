module.exports.ChatbotReply = function (message) {
  message = message.toLowerCase().trim();

  const college = {
    name: "Veer Narmad South Gujarat University",
    location: "Surat",
    principal: "Dr. Pushpal Desai",
    courses: ["BCA", "MCA", "BSc IT", "MSc IT"],
    fees: "₹70,000 per year",
    contact: "+91 9876543210",
  };

  if (
    message.includes("hi") ||
    message.includes("hello") ||
    message.includes("hey")
  ) {
    return "Hello! Welcome to Veer Narmad South Gujarat University. How can I help you?";
  }

  if (message.includes("college name") || message.includes("university name")) {
    return "Our college name is " + college.name;
  }

  if (message.includes("where") && message.includes("college")) {
    return "The college is located in " + college.location;
  }

  if (message.includes("principal")) {
    return "The principal is " + college.principal;
  }

  if (message.includes("course") || message.includes("program")) {
    return "Available courses are: " + college.courses.join(", ");
  }

  if (message.includes("fee") || message.includes("fees")) {
    return "The annual fee is " + college.fees;
  }

  if (message.includes("contact") || message.includes("phone")) {
    return "You can contact us at " + college.contact;
  }

  if (message.includes("admission")) {
    return "Admissions are open. Visit the admission office or apply online.";
  }

  return "Sorry, I don't have information about that. Please ask about admissions, courses, fees, location, or contact details.";
};
