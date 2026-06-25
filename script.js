const data_layer = {
  content_category: "contact",
  content_ids: [""],
  contents: [{}],
  currency: "USD",
  value: 0.0,
  content_type: "lead",
  content_name: "Contact Form Submission",
  status: false,
  num_items: 0,
  search_string: "",
  predicted_ltv: 0.0,
  conversionData: {
    eventId: null,
    optOut: null,
    email: null,
    phone: null,
    gender: null,
    dateOfBirth: null,
    lastName: null,
    firstName: null,
    city: null,
    state: null,
    zip: null,
    country: null,
    externalId: null,
    clickId: null,
    browserId: null,
    subscriptionId: null,
    facebookLoginId: null,
    leadId: null,
  },
};

window.data_layer = data_layer;

const form = document.getElementById("contactForm");
const statusMessage = document.getElementById("statusMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const firstName = String(formData.get("firstName") || "");
  const lastName = String(formData.get("lastName") || "");
  const email = String(formData.get("email") || "");
  const phone = String(formData.get("phone") || "");
  const company = String(formData.get("company") || "");
  const subject = String(formData.get("subject") || "");
  const message = String(formData.get("message") || "");
  const consent = formData.get("consent") === "on";

  data_layer.content_ids = ["contact-form"];
  data_layer.contents = [
    {
      formName: "contact",
      subject,
      company,
    },
  ];
  data_layer.content_name = subject || "Contact Form Submission";
  data_layer.status = consent;
  data_layer.num_items = 1;

  data_layer.conversionData.email = email || null;
  data_layer.conversionData.phone = phone || null;
  data_layer.conversionData.lastName = lastName || null;
  data_layer.conversionData.firstName = firstName || null;
  data_layer.conversionData.externalId = company || null;
  data_layer.conversionData.leadId = subject || null;

  statusMessage.textContent =
    `Thanks, ${firstName} ${lastName}. Your message about "${subject}" has been captured for ${email}.`;

  console.log("data_layer updated:", {
    ...data_layer,
    contents: [
      {
        ...data_layer.contents[0],
        message,
      },
    ],
  });

  form.reset();
});
