document.addEventListener("DOMContentLoaded", () => {
  const toggleButton = document.getElementById("menuToggle");
  const sideMenu = document.getElementById("sideMenu");

  if (toggleButton && sideMenu) {
    toggleButton.addEventListener("click", () => {
      sideMenu.classList.toggle("open");
      toggleButton.classList.toggle("open");
    });
  }

  let slideIndex = 0;
  const slides = document.querySelectorAll(".slide");

  function showSlides() {
    slides.forEach((slide) => {
      slide.style.display = "none";
    });
    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
  }

  if (slides.length > 0) showSlides();

  const videoTrigger = document.getElementById("videoCubeTrigger");
  const videoModal = document.getElementById("videoModal");
  const videoFrame = document.getElementById("videoModalFrame");
  const videoClose = document.getElementById("videoModalClose");
  const videoEmbedUrl = "https://www.youtube.com/embed/Y0fItGyUNPs?autoplay=1&rel=0";

  function openVideoModal() {
    if (!videoModal || !videoFrame) return;
    videoFrame.src = videoEmbedUrl;
    videoModal.classList.add("open");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeVideoModal() {
    if (!videoModal || !videoFrame) return;
    videoModal.classList.remove("open");
    videoModal.setAttribute("aria-hidden", "true");
    videoFrame.src = "";
    document.body.style.overflow = "";
  }

  if (videoTrigger && videoModal && videoFrame && videoClose) {
    videoTrigger.addEventListener("click", openVideoModal);
    videoClose.addEventListener("click", closeVideoModal);
    videoModal.addEventListener("click", (event) => {
      if (event.target === videoModal) closeVideoModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && videoModal.classList.contains("open")) closeVideoModal();
    });
  }

  function getDeviceType() {
    const width = window.innerWidth;
    if (width < 768) return "phone";
    if (width < 1024) return "tablet";
    return "laptop";
  }

  document.body.setAttribute("data-device", getDeviceType());

  const baseNl = {
    pageTitle: "Contact",
    translateLabel: "Vertaal de hele pagina:",
    emailTitle: "E-mail",
    emailText: "Mail ons je vragen",
    phoneTitle: "Telefoon",
    phoneText: "Bel ons",
    addressTitle: "Adres",
    formTitle: "Contactformulier",
    labelName: "Naam",
    labelEmail: "E-mail",
    labelSubject: "Onderwerp",
    labelMessage: "Bericht",
    submit: "Verzenden",
    formSending: "Bericht wordt verzonden...",
    formSuccess: "Bedankt! Je bericht is succesvol verstuurd.",
    formError: "Verzenden is mislukt. Probeer het opnieuw.",
    chatTitle: "PCPO Chatbot",
    chatStatus: "Online • We reageren direct",
    chatInput: "Typ je vraag...",
    chatSend: "Verstuur",
    chatReset: "Chat legen",
    qaEmail: "E-mailadres",
    qaPhone: "Telefoon",
    qaAddress: "Adres",
    qaContact: "Contact opnemen",
    qEmail: "Wat is jullie e-mailadres?",
    qPhone: "Wat is jullie telefoonnummer?",
    qAddress: "Wat is jullie adres?",
    qContact: "Hoe neem ik contact op?",
    chatWelcome: "Hoi! Stel hier je vraag over contact, openingstijden of scholen.",
    chatTyping: "Chatbot typt...",
    chatFallback: "Dank je voor je vraag. Gebruik het contactformulier, dan reageren we zo snel mogelijk.",
    chatResetDone: "Chat is opnieuw gestart. Stel gerust je vraag.",
    aEmail: "Je kunt mailen naar pcpocontact@gmail.com. Gebruik ook gerust het contactformulier op deze pagina.",
    aPhone: "Je kunt ons bellen via 0180620533 tijdens schooluren.",
    aAddress: "Ons adres is Achterom 70, 2991 CV Barendrecht.",
    aHours: "Voor actuele openingstijden kun je het beste even bellen of mailen.",
    aSchools: "Voor vragen over scholen of inschrijving: stuur ons een bericht via het formulier.",
    aGreeting: "Hoi! Waar kan ik je mee helpen?"
  };

  const i18n = {
    nl: baseNl,
    en: {
      pageTitle: "Contact",
      translateLabel: "Translate the full page:",
      emailTitle: "Email",
      emailText: "Send us your questions",
      phoneTitle: "Phone",
      phoneText: "Call us",
      addressTitle: "Address",
      formTitle: "Contact form",
      labelName: "Name",
      labelEmail: "Email",
      labelSubject: "Subject",
      labelMessage: "Message",
      submit: "Send",
      formSending: "Sending your message...",
      formSuccess: "Thanks! Your message has been sent.",
      formError: "Sending failed. Please try again.",
      chatTitle: "PCPO Chatbot",
      chatStatus: "Online • We reply quickly",
      chatInput: "Type your question...",
      chatSend: "Send",
      chatReset: "Clear chat",
      qaEmail: "Email",
      qaPhone: "Phone",
      qaAddress: "Address",
      qaContact: "Contact us",
      qEmail: "What is your email address?",
      qPhone: "What is your phone number?",
      qAddress: "What is your address?",
      qContact: "How can I contact you?",
      chatWelcome: "Hi! Ask your question about contact, opening hours, or schools.",
      chatTyping: "Chatbot is typing...",
      chatFallback: "Thanks for your question. Use the contact form and we will reply as soon as possible.",
      chatResetDone: "Chat has been reset. Feel free to ask your question.",
      aEmail: "You can email us at pcpocontact@gmail.com. You can also use the contact form on this page.",
      aPhone: "You can call us at 0180620533 during school hours.",
      aAddress: "Our address is Achterom 70, 2991 CV Barendrecht.",
      aHours: "For opening hours, please call or email us.",
      aSchools: "For school or registration questions, send a message via the form.",
      aGreeting: "Hi! How can I help you?"
    },
    de: {
      ...baseNl,
      pageTitle: "Kontakt",
      translateLabel: "Gesamte Seite übersetzen:",
      submit: "Senden",
      chatSend: "Senden"
    },
    fr: {
      ...baseNl,
      pageTitle: "Contact",
      translateLabel: "Traduire toute la page :",
      submit: "Envoyer",
      chatSend: "Envoyer"
    },
    es: {
      ...baseNl,
      pageTitle: "Contacto",
      translateLabel: "Traducir toda la página:",
      submit: "Enviar",
      chatSend: "Enviar"
    }
  };

  const languageSelect = document.getElementById("languageSelect");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");
  const chatQuickActions = document.getElementById("chatQuickActions");
  const chatToggle = document.getElementById("chatToggle");
  const chatClose = document.getElementById("chatClose");
  const chatbotPanel = document.getElementById("chatbotPanel");
  const chatForm = document.getElementById("chatForm");
  const chatReset = document.getElementById("chatReset");
  const contactForm = document.getElementById("contactForm");
  const contactSubmit = document.getElementById("contactSubmit");
  const formFeedback = document.getElementById("formFeedback");

  const CHAT_STORAGE_KEY = "pcpo-chat-history-v4";
  let currentLanguage = "nl";

  function getLocaleText(key) {
    const dict = i18n[currentLanguage] || i18n.nl;
    return dict[key] || i18n.nl[key] || "";
  }

  function setLanguage(lang) {
    currentLanguage = i18n[lang] ? lang : "nl";

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      const translated = getLocaleText(key);
      if (translated) node.textContent = translated;
    });

    if (chatInput) chatInput.placeholder = getLocaleText("chatInput");

    if (chatQuickActions) {
      chatQuickActions.querySelectorAll("button[data-question-key]").forEach((button) => {
        const key = button.getAttribute("data-question-key");
        if (!key) return;
        const qKey = key.replace("qa", "q");
        button.dataset.question = getLocaleText(qKey);
      });
    }
  }

  function detectStartLanguage() {
    const browser = (navigator.language || "nl").slice(0, 2).toLowerCase();
    return i18n[browser] ? browser : "nl";
  }

  const chatIntents = [
    { keywords: ["email", "mail", "e-mail", "gmail", "mailadres"], answerKey: "aEmail" },
    { keywords: ["telefoon", "phone", "nummer", "mobiel", "bellen"], answerKey: "aPhone" },
    { keywords: ["adres", "locatie", "waar", "route"], answerKey: "aAddress" },
    { keywords: ["opening", "openingstijden", "uren", "tijd"], answerKey: "aHours" },
    { keywords: ["school", "scholen", "inschrijven", "aanmelden"], answerKey: "aSchools" },
    { keywords: ["hallo", "hoi", "hey", "hello", "bonjour", "hola"], answerKey: "aGreeting" }
  ];

  function saveChatHistory() {
    if (!chatMessages) return;
    const history = [...chatMessages.querySelectorAll("p.user, p.bot")].map((item) => ({
      sender: item.classList.contains("user") ? "user" : "bot",
      text: item.textContent || ""
    }));
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify({ language: currentLanguage, history }));
  }

  function appendMessage(text, sender, skipStore = false) {
    if (!chatMessages) return;
    const bubble = document.createElement("p");
    bubble.className = sender;
    bubble.textContent = text;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    if (!skipStore && (sender === "user" || sender === "bot")) saveChatHistory();
  }

  function loadChatHistory() {
    if (!chatMessages) return;
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);

    if (!raw) {
      appendMessage(getLocaleText("chatWelcome"), "bot", true);
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      const history = Array.isArray(parsed?.history) ? parsed.history : [];
      if (history.length === 0) {
        appendMessage(getLocaleText("chatWelcome"), "bot", true);
        return;
      }

      history.forEach((entry) => {
        if (!entry || !entry.text || (entry.sender !== "user" && entry.sender !== "bot")) return;
        appendMessage(entry.text, entry.sender, true);
      });
    } catch {
      appendMessage(getLocaleText("chatWelcome"), "bot", true);
    }
  }

  function getBotReply(question) {
    const normalized = question.toLowerCase();
    const intent = chatIntents.find((candidate) =>
      candidate.keywords.some((keyword) => normalized.includes(keyword))
    );
    if (!intent) return getLocaleText("chatFallback");
    return getLocaleText(intent.answerKey);
  }

  function createTypingIndicator() {
    if (!chatMessages) return null;
    const typing = document.createElement("p");
    typing.className = "bot typing";
    typing.textContent = getLocaleText("chatTyping");
    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return typing;
  }

  function handleQuestion(question) {
    appendMessage(question, "user");
    const typing = createTypingIndicator();
    setTimeout(() => {
      if (typing) typing.remove();
      appendMessage(getBotReply(question), "bot");
    }, 320);
  }

  function setChatOpenState(open) {
    if (!chatbotPanel || !chatToggle) return;
    chatbotPanel.hidden = !open;
    chatToggle.setAttribute("aria-expanded", String(open));
    if (open && chatInput) chatInput.focus();
  }

  if (chatToggle && chatbotPanel) {
    chatToggle.addEventListener("click", () => setChatOpenState(chatbotPanel.hidden));
  }

  if (chatClose) chatClose.addEventListener("click", () => setChatOpenState(false));

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const question = chatInput.value.trim();
      if (!question) return;
      chatInput.value = "";
      handleQuestion(question);
    });
  }

  if (chatQuickActions) {
    chatQuickActions.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLButtonElement)) return;
      const question = target.dataset.question;
      if (!question) return;
      handleQuestion(question);
    });
  }

  if (chatReset && chatMessages) {
    chatReset.addEventListener("click", () => {
      chatMessages.innerHTML = "";
      localStorage.removeItem(CHAT_STORAGE_KEY);
      appendMessage(getLocaleText("chatResetDone"), "bot");
    });
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value));
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        subject: String(formData.get("subject") || "").trim(),
        message: String(formData.get("message") || "").trim()
      };

      if (!payload.name || !payload.subject || !payload.message || !validEmail(payload.email)) {
        if (formFeedback) {
          formFeedback.textContent = getLocaleText("formError");
          formFeedback.className = "form-feedback form-feedback--error";
        }
        return;
      }

      if (formFeedback) {
        formFeedback.textContent = getLocaleText("formSending");
        formFeedback.className = "form-feedback form-feedback--info";
      }
      if (contactSubmit) contactSubmit.disabled = true;

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error("Request failed");

        contactForm.reset();
        if (formFeedback) {
          formFeedback.textContent = getLocaleText("formSuccess");
          formFeedback.className = "form-feedback form-feedback--success";
        }
      } catch {
        if (formFeedback) {
          formFeedback.textContent = getLocaleText("formError");
          formFeedback.className = "form-feedback form-feedback--error";
        }
      } finally {
        if (contactSubmit) contactSubmit.disabled = false;
      }
    });
  }

  const defaultLanguage = detectStartLanguage();
  if (languageSelect) {
    languageSelect.value = defaultLanguage;
    languageSelect.addEventListener("change", (event) => {
      setLanguage(event.target.value);
      saveChatHistory();
    });
  }

  setLanguage(defaultLanguage);
  loadChatHistory();
  // app.js

});