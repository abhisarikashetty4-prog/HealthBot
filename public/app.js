const STORAGE_KEY = "healthbot.conversations.v1";
const LANGUAGE_STORAGE_KEY = "healthbot.language.v1";
const THEME_STORAGE_KEY = "healthbot.theme.v1";
const WELLNESS_STORAGE_KEY = "healthbot.wellness-favorites.v1";
const LANGUAGE_SETTINGS = {
  en: { recognitionLocale: "en-US", speechLocale: "en-IN", dateLocale: "en-US" },
  kn: { recognitionLocale: "kn-IN", speechLocale: "kn-IN", dateLocale: "kn-IN" },
  hi: { recognitionLocale: "hi-IN", speechLocale: "hi-IN", dateLocale: "hi-IN" },
};
const SYMPTOM_OPTIONS = [
  { id: "headache", translationKey: "symptomHeadache" },
  { id: "fever", translationKey: "symptomFever" },
  { id: "cough", translationKey: "symptomCough" },
  { id: "sore_throat", translationKey: "symptomSoreThroat" },
  { id: "stomach_discomfort", translationKey: "symptomStomachDiscomfort" },
  { id: "fatigue", translationKey: "symptomFatigue" },
  { id: "dizziness", translationKey: "symptomDizziness" },
];
const SYMPTOM_DURATIONS = [
  { id: "less_than_day", translationKey: "durationLessThanDay" },
  { id: "one_to_three_days", translationKey: "durationOneToThreeDays" },
  { id: "four_to_seven_days", translationKey: "durationFourToSevenDays" },
  { id: "more_than_week", translationKey: "durationMoreThanWeek" },
  { id: "unsure", translationKey: "durationUnsure" },
];
const PDF_FONT_PATHS = {
  kn: {
    fileName: "NotoSansKannada.ttf",
    familyName: "NotoSansKannada",
    path: "/fonts/NotoSansKannada.ttf",
  },
  hi: {
    fileName: "NotoSansDevanagari.ttf",
    familyName: "NotoSansDevanagari",
    path: "/fonts/NotoSansDevanagari.ttf",
  },
};
const TRANSLATIONS = {
  en: {
    newChat: "New conversation",
    recentChats: "CHAT HISTORY",
    searchConversations: "Search conversations...",
    clearAll: "Clear all",
    clearAllHistory: "Clear all history",
    today: "Today",
    older: "Older",
    rename: "Rename",
    delete: "Delete",
    renamePrompt: "Enter a new title for this conversation:",
    renameEmpty: "A conversation title can't be empty.",
    confirmDelete: "Delete “{title}”? This cannot be undone.",
    confirmClearAll: "Delete all saved conversations? This cannot be undone.",
    historyCleared: "All saved conversations were deleted.",
    conversationDeleted: "Conversation deleted.",
    conversationRenamed: "Conversation renamed.",
    noSearchResults: "No conversations match your search.",
    conversationCount: "{count} conversations",
    navHome: "Home",
    navChat: "Ask HealthBot",
    navHistory: "Chat history",
    navAbout: "About HealthBot",
    navSymptomChecker: "Symptom Checker",
    pageHome: "Home",
    homeEyebrow: "A LITTLE MORE CLARITY, EVERY DAY",
    homeHeadingFirst: "Your health, your questions,",
    homeHeadingSecond: "your HealthBot.",
    homeDescription: "HealthBot offers general health information to help you understand everyday questions and feel more confident about your wellbeing.",
    homeNoteTopTitle: "Always here for you",
    homeNoteTopCopy: "Let's figure it out together",
    homeNoteBottomTitle: "Trusted health guidance",
    homeNoteBottomCopy: "Simple, thoughtful, and safe",
    homeCta: "Start a conversation",
    homeTrust: "Here for your everyday wellbeing",
    homeSectionKicker: "GET STARTED",
    homeSectionHeading: "What’s on your mind?",
    homeSeeAll: "Explore all topics",
    homeReminderHeading: "A gentle reminder",
    homeReminderCopy: "HealthBot shares general information, not medical advice. For personal concerns, speak with a healthcare professional. In an emergency, contact your local emergency services.",
    homeReminderLink: "Learn about staying safe",
    pageChat: "Ask HealthBot",
    pageHistory: "Chat history",
    pageAbout: "About HealthBot",
    pageSymptomChecker: "Symptom Checker",
    aboutKicker: "HERE TO HELP, HERE TO LISTEN",
    aboutHeadingFirst: "Health information,",
    aboutHeadingSecond: "with a human touch.",
    aboutDescription: "HealthBot makes everyday health information easier to understand, so you can have more informed conversations about your wellbeing.",
    aboutProjectHeading: "A student project for general health information",
    aboutProjectCopy: "HealthBot is a student-built project that shares general health information, explains common terms and symptoms, and offers a symptom checker interface—not a medical diagnosis.",
    aboutAccessHeading: "A more accessible experience",
    aboutAccessCopy: "Choose English, Hindi, or Kannada. Ask questions by typing or voice, and use spoken responses when supported by your device.",
    aboutSafetyHeading: "Your safety comes first",
    aboutSafetyCopy: "HealthBot is an AI assistant, not a doctor. It cannot diagnose a condition or prescribe treatment. Never start, stop, or change prescribed medicines based on a chatbot response.",
    emergencyHeading: "Think it might be an emergency?",
    emergencyCopy: "For severe or life-threatening symptoms, contact your local emergency services immediately. Don’t wait for an online response.",
    emergencyNumberLabel: "India emergency number",
    emergencyCall: "Call 112",
    emergencyCallAria: "Call India's emergency number, 112",
    aboutFooterDisclaimer: "General health information only. Not a substitute for professional medical advice.",
    symptomPageKicker: "HEALTHBOT WELLNESS TOOLS",
    symptomIntro: "Explore general information about common symptoms. This tool cannot diagnose or rule out a health condition.",
    symptomSafetyHeading: "A careful, general guide",
    symptomSafetyCopy: "HealthBot can share common possibilities and general wellness information, but cannot assess you like a clinician.",
    symptomEmergencyHeading: "Need urgent help?",
    symptomDescriptionLabel: "Describe your symptoms",
    symptomDescriptionPlaceholder: "What are you experiencing? Include when it started and anything that makes it better or worse.",
    symptomDescriptionHint: "Share only relevant details. Avoid names, contact details, or other identifying information.",
    commonSymptomsLabel: "Select any symptoms that apply",
    symptomHeadache: "Headache",
    symptomFever: "Fever",
    symptomCough: "Cough",
    symptomSoreThroat: "Sore throat",
    symptomStomachDiscomfort: "Stomach discomfort",
    symptomFatigue: "Fatigue",
    symptomDizziness: "Dizziness",
    durationLabel: "How long have you had these symptoms?",
    durationPrompt: "Select a duration",
    durationLessThanDay: "Less than a day",
    durationOneToThreeDays: "1–3 days",
    durationFourToSevenDays: "4–7 days",
    durationMoreThanWeek: "More than a week",
    durationUnsure: "I'm not sure",
    symptomMicrophone: "Describe by voice",
    symptomListening: "Listening... Describe your symptoms.",
    symptomAnalyze: "Analyze symptoms",
    symptomClear: "Clear form",
    symptomNeedInput: "Describe your symptoms or select at least one symptom.",
    symptomNeedDuration: "Select how long you have had these symptoms.",
    symptomStopBeforeAnalyze: "Stop voice recording before analyzing your symptoms.",
    symptomProcessing: "Preparing general information...",
    symptomResultTitle: "General information",
    symptomProvided: "Symptoms you shared",
    symptomPossibleExplanations: "Possible common explanations",
    symptomWellnessGuidance: "General wellness guidance",
    symptomProfessionalCare: "When to contact a healthcare professional",
    symptomUrgentCare: "Urgent medical attention",
    symptomDisclaimer: "HealthBot is an AI assistant, not a doctor. This information is educational, not a diagnosis or a substitute for professional care.",
    symptomSafetyNote: "This tool cannot rule out serious problems. If symptoms are severe, rapidly worsening, or feel life-threatening, contact local emergency services now.",
    symptomFollowUp: "Ask a follow-up in chat",
    symptomReadAloud: "Read assessment aloud",
    symptomSaveResult: "Save result to chat history",
    symptomSavedResult: "Saved to chat history",
    symptomDownloadResult: "Download result",
    symptomDownloaded: "Your symptom assessment has been downloaded.",
    symptomResultInvalid: "The assessment was incomplete. Please try again.",
    symptomConversationPrefix: "Symptom checker assessment",
    symptomConversationTitle: "Symptom check: {symptoms}",
    pageLogin: "Log in",
    pageRegister: "Create account",
    authConnecting: "Connecting to your secure HealthBot account…",
    loginKicker: "YOUR PRIVATE HEALTHBOT SPACE",
    registerKicker: "A SUPPORTIVE SPACE, JUST FOR YOU",
    loginHeading: "Welcome back",
    loginDescription: "Sign in to continue to your HealthBot dashboard.",
    registerHeading: "Create your account",
    registerDescription: "Save your HealthBot conversations privately in this browser.",
    fullNameLabel: "Full name",
    emailAddressLabel: "Email address",
    passwordLabel: "Password",
    confirmPasswordLabel: "Confirm password",
    loginButton: "Log in",
    registerButton: "Create account",
    forgotPassword: "Forgot password?",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    registerLink: "Register",
    loginLink: "Log in",
    privacyNote: "Your conversations are saved in this browser under your account.",
    dashboardGreeting: "Welcome back, {name}",
    logout: "Log out",
    profileFallback: "Your account",
    authSetupWarning: "Firebase Authentication isn't configured. Add your Firebase web app settings in public/firebase-config.js, then reload.",
    authUnavailable: "Firebase Authentication couldn't be loaded. Check your connection and reload.",
    authNameRequired: "Enter your full name.",
    authEmailRequired: "Enter your email address.",
    authInvalidEmail: "Enter a valid email address.",
    authPasswordRequired: "Enter your password.",
    authPasswordTooShort: "Your password must be at least 6 characters.",
    authPasswordMismatch: "The passwords don't match.",
    authEmailInUse: "An account already exists for this email.",
    authInvalidCredentials: "The email or password is incorrect.",
    authTooManyRequests: "Too many attempts. Wait a little and try again.",
    authNetworkError: "Couldn't connect to Firebase. Check your internet connection and try again.",
    authOperationNotAllowed: "Email and password sign-in isn't enabled in Firebase Authentication.",
    authResetSent: "If an account exists for this address, a password reset email has been sent.",
    authResetEmailRequired: "Enter a valid email address above before requesting a reset link.",
    authProfileUpdateFailed: "Your account was created, but the profile name couldn't be saved.",
    authGenericError: "Authentication failed. Please try again.",
    authLogoutFailed: "Couldn't log out. Please try again.",
    chatTitle: "Your health, understood.",
    chatSubtitle: "Ask me anything about general health and wellbeing.",
    language: "Language",
    switchToDarkMode: "Switch to dark mode",
    switchToLightMode: "Switch to light mode",
    themeSaveError: "Your theme preference couldn't be saved.",
    clearChat: "Clear chat",
    chatNotice: "I’m an AI assistant, not a doctor. I can share general information, but can’t diagnose or prescribe.",
    welcome: "Hi there! 👋 I’m HealthBot, your friendly healthcare assistant. I’m here to help make health information a little easier to understand.\n\nWhat would you like to know today?",
    inputLabel: "Your health question",
    inputPlaceholder: "Ask a health question...",
    send: "Send",
    speak: "Speak",
    stopRecording: "Stop",
    readWelcome: "Read welcome message aloud",
    readResponse: "Read response aloud",
    stopSpeaking: "Stop speaking",
    voiceOn: "Voice on",
    muted: "Muted",
    muteOutput: "Mute voice output",
    unmuteOutput: "Unmute voice output",
    composerHint: "Health information, made a little clearer.",
    historyDescription: "Pick up where you left off. Your conversations are saved only in this browser.",
    historyEmptyTitle: "No conversations yet",
    historyEmptyDescription: "Your chats will appear here when you start talking with HealthBot.",
    startConversation: "Start a conversation",
    listening: "Listening... Speak your question.",
    processing: "Processing your question...",
    speaking: "Speaking...",
    voiceReady: "Voice text is ready to edit.",
    thinking: "is thinking…",
    languageChanged: "Language changed.",
    voiceUnsupported: "Voice typing isn't supported in this browser. Try a current Chrome or Edge browser; you can still type your question.",
    playbackUnsupported: "Voice playback isn't supported in this browser.",
    speechVoiceUnavailable: "A voice for the selected language is not available on this device.",
    clearConfirm: "Clear this conversation? This will remove it from your chat history.",
    alreadyEmpty: "This conversation is already empty.",
    cleared: "Conversation cleared.",
    downloadEmpty: "There’s no conversation to download yet.",
    downloadedTxt: "Your TXT transcript has been downloaded.",
    downloadedPdf: "Your PDF transcript has been downloaded.",
    downloadFailed: "The conversation couldn't be downloaded. Please try again.",
    pdfFontFailed: "The PDF font couldn't be loaded. Check your connection and try again.",
    downloadTitle: "Download conversation",
    downloadTxt: "Download as TXT",
    downloadPdf: "Download as PDF",
    conversationLabel: "Conversation",
    dateTimeLabel: "Date and time",
    languageLabel: "Language",
    pageLabel: "Page {page} of {total}",
    savedOn: "Saved on",
    you: "You",
    transcriptReminder: "Reminder: HealthBot shares general information and is not a substitute for professional medical advice.",
    noConversation: "No messages yet",
    stopBeforeSend: "Stop voice recording before sending your message.",
    serverNotConfigured: "The chatbot is not configured yet. Please contact the site administrator.",
    invalidRequest: "Your message couldn't be processed. Please check it and try again.",
    apiFailure: "HealthBot couldn't get a response right now. Please try again in a moment.",
    emptyResponse: "HealthBot received an empty response. Please try again.",
    networkError: "HealthBot is temporarily unavailable. Check your connection and try again.",
    requestError: "Something went wrong. Please try again.",
    processingError: "Couldn't process your question. Please try again.",
    voiceGenericError: "Voice recording couldn't start. Check microphone permissions or type your question.",
    secureContext: "Voice recognition requires a secure page. Open HealthBot over HTTPS or localhost.",
    mutedPlayback: "Voice output is muted. Turn it back on to hear this response.",
    storageError: "Couldn't save chat history in this browser.",
    speechError: "Speech playback stopped unexpectedly. Please try again.",
    voiceErrors: {
      "not-allowed": "Microphone access was blocked. Allow microphone access in your browser settings and try again.",
      "service-not-allowed": "Speech recognition is blocked by this browser. Check your permissions or type your question.",
      "audio-capture": "No microphone was found. Connect a microphone or type your question.",
      "no-speech": "No speech was detected. Try again or type your question.",
      network: "Speech recognition needs a network connection. Check your connection or type your question.",
      "language-not-supported": "This browser doesn't support the selected speech language. Choose another language or type your question.",
    },
    suggestions: [
      { title: "Common symptoms", question: "What are some common symptoms and when should I seek medical help?" },
      { title: "Healthy lifestyle", question: "How can I maintain a healthy lifestyle?" },
      { title: "Understanding blood pressure", question: "Explain blood pressure in simple words." },
      { title: "First-aid information", question: "Share general first-aid information for a minor cut, and explain when emergency help is needed." },
    ],
    quickSuggestions: ["🔎 Common symptoms", "🌱 Healthy lifestyle", "♡ Blood pressure"],
  },
  kn: {
    newChat: "ಹೊಸ ಸಂಭಾಷಣೆ",
    recentChats: "ಚಾಟ್ ಇತಿಹಾಸ",
    searchConversations: "ಸಂಭಾಷಣೆಗಳನ್ನು ಹುಡುಕಿ...",
    clearAll: "ಎಲ್ಲವನ್ನೂ ಅಳಿಸಿ",
    clearAllHistory: "ಎಲ್ಲಾ ಇತಿಹಾಸ ಅಳಿಸಿ",
    today: "ಇಂದು",
    older: "ಹಳೆಯವು",
    rename: "ಹೆಸರು ಬದಲಾಯಿಸಿ",
    delete: "ಅಳಿಸಿ",
    renamePrompt: "ಈ ಸಂಭಾಷಣೆಗೆ ಹೊಸ ಹೆಸರನ್ನು ನಮೂದಿಸಿ:",
    renameEmpty: "ಸಂಭಾಷಣೆಯ ಹೆಸರು ಖಾಲಿಯಾಗಿರಬಾರದು.",
    confirmDelete: "“{title}” ಸಂಭಾಷಣೆಯನ್ನು ಅಳಿಸಬೇಕೇ? ಇದನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುವುದಿಲ್ಲ.",
    confirmClearAll: "ಉಳಿಸಿದ ಎಲ್ಲಾ ಸಂಭಾಷಣೆಗಳನ್ನು ಅಳಿಸಬೇಕೇ? ಇದನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುವುದಿಲ್ಲ.",
    historyCleared: "ಉಳಿಸಿದ ಎಲ್ಲಾ ಸಂಭಾಷಣೆಗಳನ್ನು ಅಳಿಸಲಾಗಿದೆ.",
    conversationDeleted: "ಸಂಭಾಷಣೆಯನ್ನು ಅಳಿಸಲಾಗಿದೆ.",
    conversationRenamed: "ಸಂಭಾಷಣೆಯ ಹೆಸರನ್ನು ಬದಲಾಯಿಸಲಾಗಿದೆ.",
    noSearchResults: "ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಸಂಭಾಷಣೆಗಳಿಲ್ಲ.",
    conversationCount: "{count} ಸಂಭಾಷಣೆಗಳು",
    navHome: "ಮುಖಪುಟ",
    navChat: "HealthBot ಅನ್ನು ಕೇಳಿ",
    navHistory: "ಚಾಟ್ ಇತಿಹಾಸ",
    navAbout: "HealthBot ಬಗ್ಗೆ",
    navSymptomChecker: "ಲಕ್ಷಣ ಪರಿಶೀಲನೆ",
    pageHome: "ಮುಖಪುಟ",
    homeEyebrow: "ಪ್ರತಿದಿನ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಇನ್ನಷ್ಟು ಸ್ಪಷ್ಟತೆ",
    homeHeadingFirst: "ನಿಮ್ಮ ಆರೋಗ್ಯ, ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು,",
    homeHeadingSecond: "ನಿಮ್ಮ HealthBot.",
    homeDescription: "ದೈನಂದಿನ ಆರೋಗ್ಯದ ಪ್ರಶ್ನೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಮತ್ತು ನಿಮ್ಮ ಕ್ಷೇಮದ ಬಗ್ಗೆ ವಿಶ್ವಾಸ ಬೆಳೆಸಲು HealthBot ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸುತ್ತದೆ.",
    homeNoteTopTitle: "ನಾವು ಸದಾ ನಿಮ್ಮೊಂದಿಗಿದ್ದೇವೆ",
    homeNoteTopCopy: "ಇದನ್ನು ಒಟ್ಟಿಗೆ ಅರ್ಥಮಾಡಿಕೊಳ್ಳೋಣ",
    homeNoteBottomTitle: "ವಿಶ್ವಾಸಾರ್ಹ ಆರೋಗ್ಯ ಮಾರ್ಗದರ್ಶನ",
    homeNoteBottomCopy: "ಸರಳ, ಕಾಳಜಿಯುತ ಮತ್ತು ಸುರಕ್ಷಿತ ಮಾಹಿತಿ",
    homeCta: "ಸಂಭಾಷಣೆ ಪ್ರಾರಂಭಿಸಿ",
    homeTrust: "ನಿಮ್ಮ ದೈನಂದಿನ ಕ್ಷೇಮಕ್ಕೆ ಸದಾ ಜೊತೆಯಾಗಿ",
    homeSectionKicker: "ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಿ",
    homeSectionHeading: "ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿ ಏನಿದೆ?",
    homeSeeAll: "ಎಲ್ಲಾ ವಿಷಯಗಳನ್ನು ನೋಡಿ",
    homeReminderHeading: "ಒಂದು ಸೌಮ್ಯ ಜ್ಞಾಪನೆ",
    homeReminderCopy: "HealthBot ಸಾಮಾನ್ಯ ಮಾಹಿತಿಯನ್ನು ನೀಡುತ್ತದೆ; ಇದು ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ. ವೈಯಕ್ತಿಕ ಕಾಳಜಿಗಳಿಗಾಗಿ ಆರೋಗ್ಯ ವೃತ್ತಿಪರರನ್ನು ಸಂಪರ್ಕಿಸಿ. ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಸ್ಥಳೀಯ ತುರ್ತು ಸೇವೆಗಳಿಗೆ ಕರೆ ಮಾಡಿ.",
    homeReminderLink: "ಸುರಕ್ಷತೆಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
    pageChat: "HealthBot ಅನ್ನು ಕೇಳಿ",
    pageHistory: "ಚಾಟ್ ಇತಿಹಾಸ",
    pageAbout: "HealthBot ಬಗ್ಗೆ",
    pageSymptomChecker: "ಲಕ್ಷಣ ಪರಿಶೀಲನೆ",
    aboutKicker: "ಸಹಾಯಕ್ಕಾಗಿ, ನಿಮ್ಮ ಮಾತು ಕೇಳಲು",
    aboutHeadingFirst: "ಆರೋಗ್ಯ ಮಾಹಿತಿ,",
    aboutHeadingSecond: "ಮಾನವೀಯ ಸ್ಪರ್ಶದೊಂದಿಗೆ.",
    aboutDescription: "HealthBot ದೈನಂದಿನ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ, ಇದರಿಂದ ನಿಮ್ಮ ಕ್ಷೇಮದ ಬಗ್ಗೆ ಹೆಚ್ಚಿನ ಅರಿವಿನೊಂದಿಗೆ ಮಾತನಾಡಬಹುದು.",
    aboutProjectHeading: "ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿಗಾಗಿ ವಿದ್ಯಾರ್ಥಿ ಯೋಜನೆ",
    aboutProjectCopy: "HealthBot ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳುವ, ಸಾಮಾನ್ಯ ಪದಗಳು ಮತ್ತು ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸುವ ವಿದ್ಯಾರ್ಥಿ ಯೋಜನೆಯಾಗಿದೆ. ಇದು ಲಕ್ಷಣ ಪರಿಶೀಲನಾ ಇಂಟರ್ಫೇಸ್ ಒದಗಿಸುತ್ತದೆ; ವೈದ್ಯಕೀಯ ನಿರ್ಣಯ ನೀಡುವುದಿಲ್ಲ.",
    aboutAccessHeading: "ಹೆಚ್ಚು ಸುಲಭವಾಗಿ ಬಳಸಬಹುದಾದ ಅನುಭವ",
    aboutAccessCopy: "ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಅಥವಾ ಕನ್ನಡ ಆಯ್ಕೆಮಾಡಿ. ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಧ್ವನಿಯಿಂದ ಪ್ರಶ್ನೆ ಕೇಳಿ; ನಿಮ್ಮ ಸಾಧನ ಬೆಂಬಲಿಸಿದರೆ ಉತ್ತರಗಳನ್ನು ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಬಹುದು.",
    aboutSafetyHeading: "ನಿಮ್ಮ ಸುರಕ್ಷತೆ ಮುಖ್ಯ",
    aboutSafetyCopy: "HealthBot AI ಸಹಾಯಕ, ವೈದ್ಯರಲ್ಲ. ಇದು ರೋಗನಿರ್ಣಯ ಮಾಡಲು ಅಥವಾ ಚಿಕಿತ್ಸೆ ಸೂಚಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಚಾಟ್‌ಬಾಟ್ ಉತ್ತರದ ಆಧಾರದ ಮೇಲೆ ಸೂಚಿಸಿದ ಔಷಧಿಯನ್ನು ಪ್ರಾರಂಭಿಸಬೇಡಿ, ನಿಲ್ಲಿಸಬೇಡಿ ಅಥವಾ ಬದಲಾಯಿಸಬೇಡಿ.",
    emergencyHeading: "ಇದು ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಾಗಿರಬಹುದೇ?",
    emergencyCopy: "ತೀವ್ರ ಅಥವಾ ಜೀವಕ್ಕೆ ಅಪಾಯಕಾರಿಯಾದ ಲಕ್ಷಣಗಳಿದ್ದರೆ ತಕ್ಷಣ ಸ್ಥಳೀಯ ತುರ್ತು ಸೇವೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ. ಆನ್‌ಲೈನ್ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ.",
    emergencyNumberLabel: "ಭಾರತದ ತುರ್ತು ಸಂಖ್ಯೆ",
    emergencyCall: "112 ಗೆ ಕರೆ ಮಾಡಿ",
    emergencyCallAria: "ಭಾರತದ ತುರ್ತು ಸಂಖ್ಯೆ 112 ಗೆ ಕರೆ ಮಾಡಿ",
    aboutFooterDisclaimer: "ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ. ವೃತ್ತಿಪರ ವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
    symptomPageKicker: "HealthBot ಆರೋಗ್ಯ ಸಾಧನಗಳು",
    symptomIntro: "ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳ ಬಗ್ಗೆ ಸಾಮಾನ್ಯ ಮಾಹಿತಿಯನ್ನು ತಿಳಿಯಿರಿ. ಈ ಸಾಧನವು ಆರೋಗ್ಯ ಸ್ಥಿತಿಯನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಅಥವಾ ತಳ್ಳಿಹಾಕಲು ಸಾಧ್ಯವಿಲ್ಲ.",
    symptomSafetyHeading: "ಎಚ್ಚರಿಕೆಯ ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ",
    symptomSafetyCopy: "HealthBot ಸಾಮಾನ್ಯ ಸಾಧ್ಯತೆಗಳು ಮತ್ತು ಕ್ಷೇಮ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬಹುದು, ಆದರೆ ವೈದ್ಯರಂತೆ ನಿಮ್ಮನ್ನು ಪರೀಕ್ಷಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
    symptomEmergencyHeading: "ತುರ್ತು ಸಹಾಯ ಬೇಕೇ?",
    symptomDescriptionLabel: "ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ",
    symptomDescriptionPlaceholder: "ನಿಮಗೆ ಏನು ತೊಂದರೆಯಾಗುತ್ತಿದೆ? ಯಾವಾಗ ಆರಂಭವಾಯಿತು ಮತ್ತು ಯಾವುದು ಕಡಿಮೆ ಅಥವಾ ಹೆಚ್ಚಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ತಿಳಿಸಿ.",
    symptomDescriptionHint: "ಅಗತ್ಯವಿರುವ ವಿವರಗಳನ್ನು ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳಿ. ಹೆಸರು, ಸಂಪರ್ಕ ವಿವರ ಅಥವಾ ಗುರುತಿಸಬಹುದಾದ ಮಾಹಿತಿಯನ್ನು ನೀಡಬೇಡಿ.",
    commonSymptomsLabel: "ಅನ್ವಯಿಸುವ ಲಕ್ಷಣಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    symptomHeadache: "ತಲೆನೋವು",
    symptomFever: "ಜ್ವರ",
    symptomCough: "ಕೆಮ್ಮು",
    symptomSoreThroat: "ಗಂಟಲು ನೋವು",
    symptomStomachDiscomfort: "ಹೊಟ್ಟೆಯ ಅಸ್ವಸ್ಥತೆ",
    symptomFatigue: "ಆಯಾಸ",
    symptomDizziness: "ತಲೆಸುತ್ತು",
    durationLabel: "ಈ ಲಕ್ಷಣಗಳು ಎಷ್ಟು ಸಮಯದಿಂದ ಇವೆ?",
    durationPrompt: "ಅವಧಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    durationLessThanDay: "ಒಂದು ದಿನಕ್ಕಿಂತ ಕಡಿಮೆ",
    durationOneToThreeDays: "1–3 ದಿನಗಳು",
    durationFourToSevenDays: "4–7 ದಿನಗಳು",
    durationMoreThanWeek: "ಒಂದು ವಾರಕ್ಕಿಂತ ಹೆಚ್ಚು",
    durationUnsure: "ಖಚಿತವಿಲ್ಲ",
    symptomMicrophone: "ಧ್ವನಿಯಲ್ಲಿ ವಿವರಿಸಿ",
    symptomListening: "ಕೇಳಲಾಗುತ್ತಿದೆ... ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ.",
    symptomAnalyze: "ಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
    symptomClear: "ಫಾರ್ಮ್ ತೆರವುಗೊಳಿಸಿ",
    symptomNeedInput: "ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ ಅಥವಾ ಕನಿಷ್ಠ ಒಂದು ಲಕ್ಷಣ ಆಯ್ಕೆಮಾಡಿ.",
    symptomNeedDuration: "ಈ ಲಕ್ಷಣಗಳು ಎಷ್ಟು ಸಮಯದಿಂದ ಇವೆ ಎಂಬುದನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    symptomStopBeforeAnalyze: "ಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸುವ ಮೊದಲು ಧ್ವನಿ ದಾಖಲಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ.",
    symptomProcessing: "ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...",
    symptomResultTitle: "ಸಾಮಾನ್ಯ ಮಾಹಿತಿ",
    symptomProvided: "ನೀವು ಹಂಚಿಕೊಂಡ ಲಕ್ಷಣಗಳು",
    symptomPossibleExplanations: "ಸಾಮಾನ್ಯ ಸಾಧ್ಯ ಕಾರಣಗಳು",
    symptomWellnessGuidance: "ಸಾಮಾನ್ಯ ಕ್ಷೇಮ ಮಾರ್ಗದರ್ಶನ",
    symptomProfessionalCare: "ಆರೋಗ್ಯ ವೃತ್ತಿಪರರನ್ನು ಯಾವಾಗ ಸಂಪರ್ಕಿಸಬೇಕು",
    symptomUrgentCare: "ತುರ್ತು ವೈದ್ಯಕೀಯ ಗಮನ",
    symptomDisclaimer: "HealthBot AI ಸಹಾಯಕ, ವೈದ್ಯರಲ್ಲ. ಇದು ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ ಮಾತ್ರ; ರೋಗನಿರ್ಣಯ ಅಥವಾ ವೃತ್ತಿಪರ ಆರೈಕೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
    symptomSafetyNote: "ಈ ಸಾಧನವು ಗಂಭೀರ ಸಮಸ್ಯೆಗಳನ್ನು ತಳ್ಳಿಹಾಕಲು ಸಾಧ್ಯವಿಲ್ಲ. ಲಕ್ಷಣಗಳು ತೀವ್ರವಾಗಿದ್ದರೆ, ವೇಗವಾಗಿ ಹದಗೆಟ್ಟರೆ ಅಥವಾ ಜೀವಕ್ಕೆ ಅಪಾಯವೆನಿಸಿದರೆ ತಕ್ಷಣ ಸ್ಥಳೀಯ ತುರ್ತು ಸೇವೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    symptomFollowUp: "ಚಾಟ್‌ನಲ್ಲಿ ಮುಂದಿನ ಪ್ರಶ್ನೆ ಕೇಳಿ",
    symptomReadAloud: "ಮೌಲ್ಯಮಾಪನವನ್ನು ಕೇಳಿ",
    symptomSaveResult: "ಫಲಿತಾಂಶವನ್ನು ಚಾಟ್ ಇತಿಹಾಸದಲ್ಲಿ ಉಳಿಸಿ",
    symptomSavedResult: "ಚಾಟ್ ಇತಿಹಾಸದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ",
    symptomDownloadResult: "ಫಲಿತಾಂಶ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    symptomDownloaded: "ಲಕ್ಷಣ ಮೌಲ್ಯಮಾಪನ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ.",
    symptomResultInvalid: "ಮೌಲ್ಯಮಾಪನ ಅಪೂರ್ಣವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    symptomConversationPrefix: "ಲಕ್ಷಣ ಪರಿಶೀಲನೆ ಮೌಲ್ಯಮಾಪನ",
    symptomConversationTitle: "ಲಕ್ಷಣ ಪರಿಶೀಲನೆ: {symptoms}",
    pageLogin: "ಲಾಗಿನ್",
    pageRegister: "ಖಾತೆ ರಚಿಸಿ",
    authConnecting: "ನಿಮ್ಮ ಸುರಕ್ಷಿತ HealthBot ಖಾತೆಗೆ ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ…",
    loginKicker: "ನಿಮ್ಮ ಖಾಸಗಿ HealthBot ಸ್ಥಳ",
    registerKicker: "ನಿಮಗಾಗಿ ಒಂದು ಬೆಂಬಲದ ಸ್ಥಳ",
    loginHeading: "ಮತ್ತೆ ಸ್ವಾಗತ",
    loginDescription: "ನಿಮ್ಮ HealthBot ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಮುಂದುವರಿಯಲು ಲಾಗಿನ್ ಮಾಡಿ.",
    registerHeading: "ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಿ",
    registerDescription: "ನಿಮ್ಮ HealthBot ಸಂಭಾಷಣೆಗಳನ್ನು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಖಾಸಗಿಯಾಗಿ ಉಳಿಸಿ.",
    fullNameLabel: "ಪೂರ್ಣ ಹೆಸರು",
    emailAddressLabel: "ಇಮೇಲ್ ವಿಳಾಸ",
    passwordLabel: "ಪಾಸ್‌ವರ್ಡ್",
    confirmPasswordLabel: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
    loginButton: "ಲಾಗಿನ್",
    registerButton: "ಖಾತೆ ರಚಿಸಿ",
    forgotPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",
    noAccount: "ಖಾತೆ ಇಲ್ಲವೇ?",
    haveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",
    registerLink: "ನೋಂದಣಿ",
    loginLink: "ಲಾಗಿನ್",
    privacyNote: "ನಿಮ್ಮ ಸಂಭಾಷಣೆಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಖಾತೆಯ ಅಡಿಯಲ್ಲಿ ಉಳಿಯುತ್ತವೆ.",
    dashboardGreeting: "ಮತ್ತೆ ಸ್ವಾಗತ, {name}",
    logout: "ಲಾಗ್ ಔಟ್",
    profileFallback: "ನಿಮ್ಮ ಖಾತೆ",
    authSetupWarning: "Firebase Authentication ಇನ್ನೂ ಹೊಂದಿಸಲಾಗಿಲ್ಲ. public/firebase-config.js ನಲ್ಲಿ ನಿಮ್ಮ Firebase ವೆಬ್ ಆ್ಯಪ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಸೇರಿಸಿ ಮತ್ತೆ ಲೋಡ್ ಮಾಡಿ.",
    authUnavailable: "Firebase Authentication ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಲೋಡ್ ಮಾಡಿ.",
    authNameRequired: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
    authEmailRequired: "ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.",
    authInvalidEmail: "ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.",
    authPasswordRequired: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.",
    authPasswordTooShort: "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು.",
    authPasswordMismatch: "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
    authEmailInUse: "ಈ ಇಮೇಲ್‌ಗೆ ಈಗಾಗಲೇ ಖಾತೆ ಇದೆ.",
    authInvalidCredentials: "ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ.",
    authTooManyRequests: "ಹಲವು ಪ್ರಯತ್ನಗಳಾಗಿವೆ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    authNetworkError: "Firebase ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    authOperationNotAllowed: "Firebase Authentication ನಲ್ಲಿ ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಲಾಗಿನ್ ಸಕ್ರಿಯವಾಗಿಲ್ಲ.",
    authResetSent: "ಈ ಇಮೇಲ್‌ಗೆ ಖಾತೆ ಇದ್ದರೆ, ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಇಮೇಲ್ ಕಳುಹಿಸಲಾಗಿದೆ.",
    authResetEmailRequired: "ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಪಡೆಯಲು ಮೇಲಿನ ಮಾನ್ಯವಾದ ಇಮೇಲ್ ನಮೂದಿಸಿ.",
    authProfileUpdateFailed: "ಖಾತೆ ರಚಿಸಲಾಗಿದೆ, ಆದರೆ ಪ್ರೊಫೈಲ್ ಹೆಸರನ್ನು ಉಳಿಸಲಾಗಲಿಲ್ಲ.",
    authGenericError: "ದೃಢೀಕರಣ ವಿಫಲವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    authLogoutFailed: "ಲಾಗ್ ಔಟ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    chatTitle: "ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",
    chatSubtitle: "ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮತ್ತು ಕ್ಷೇಮದ ಬಗ್ಗೆ ಕೇಳಿ.",
    language: "ಭಾಷೆ",
    switchToDarkMode: "ಡಾರ್ಕ್ ಮೋಡ್‌ಗೆ ಬದಲಾಯಿಸಿ",
    switchToLightMode: "ಲೈಟ್ ಮೋಡ್‌ಗೆ ಬದಲಾಯಿಸಿ",
    themeSaveError: "ಥೀಮ್ ಆಯ್ಕೆಯನ್ನು ಉಳಿಸಲಾಗಲಿಲ್ಲ.",
    clearChat: "ಚಾಟ್ ಅಳಿಸಿ",
    chatNotice: "ನಾನು AI ಸಹಾಯಕ, ವೈದ್ಯರಲ್ಲ. ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ನೀಡಬಲ್ಲೆ, ಆದರೆ ರೋಗನಿರ್ಣಯ ಅಥವಾ ಔಷಧ ಸೂಚಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
    welcome: "ನಮಸ್ಕಾರ! 👋 ನಾನು HealthBot, ನಿಮ್ಮ ಸ್ನೇಹಪರ ಆರೋಗ್ಯ ಸಹಾಯಕ. ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.\n\nಇಂದು ನೀವು ಏನು ತಿಳಿದುಕೊಳ್ಳಲು ಬಯಸುತ್ತೀರಿ?",
    inputLabel: "ನಿಮ್ಮ ಆರೋಗ್ಯದ ಪ್ರಶ್ನೆ",
    inputPlaceholder: "ಆರೋಗ್ಯದ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ...",
    send: "ಕಳುಹಿಸಿ",
    speak: "ಮಾತನಾಡಿ",
    stopRecording: "ನಿಲ್ಲಿಸಿ",
    readWelcome: "ಸ್ವಾಗತ ಸಂದೇಶವನ್ನು ಕೇಳಿ",
    readResponse: "ಉತ್ತರವನ್ನು ಕೇಳಿ",
    stopSpeaking: "ಮಾತು ನಿಲ್ಲಿಸಿ",
    voiceOn: "ಧ್ವನಿ ಸಕ್ರಿಯ",
    muted: "ಮ್ಯೂಟ್",
    muteOutput: "ಧ್ವನಿಯನ್ನು ಮ್ಯೂಟ್ ಮಾಡಿ",
    unmuteOutput: "ಧ್ವನಿಯನ್ನು ಆನ್ ಮಾಡಿ",
    composerHint: "ಆರೋಗ್ಯ ಮಾಹಿತಿ, ಇನ್ನಷ್ಟು ಸ್ಪಷ್ಟವಾಗಿ.",
    historyDescription: "ನೀವು ಹಿಂದಿನ ಸಂಭಾಷಣೆಗಳನ್ನು ಮುಂದುವರಿಸಿ. ನಿಮ್ಮ ಚಾಟ್‌ಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಷ್ಟೇ ಉಳಿಯುತ್ತವೆ.",
    historyEmptyTitle: "ಇನ್ನೂ ಸಂಭಾಷಣೆಗಳಿಲ್ಲ",
    historyEmptyDescription: "HealthBot ಜೊತೆ ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿದಾಗ ನಿಮ್ಮ ಚಾಟ್‌ಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    startConversation: "ಸಂಭಾಷಣೆ ಪ್ರಾರಂಭಿಸಿ",
    listening: "ಕೇಳುತ್ತಿದೆ... ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಹೇಳಿ.",
    processing: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಲಾಗುತ್ತಿದೆ...",
    speaking: "ಮಾತನಾಡುತ್ತಿದೆ...",
    voiceReady: "ಧ್ವನಿ ಪಠ್ಯವನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ.",
    thinking: "ಯೋಚಿಸುತ್ತಿದೆ…",
    languageChanged: "ಭಾಷೆ ಬದಲಾಗಿದೆ.",
    voiceUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಟೈಪಿಂಗ್ ಲಭ್ಯವಿಲ್ಲ. ಇತ್ತೀಚಿನ Chrome ಅಥವಾ Edge ಬಳಸಿ; ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.",
    playbackUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಓದು ಲಭ್ಯವಿಲ್ಲ.",
    speechVoiceUnavailable: "ಆಯ್ಕೆಮಾಡಿದ ಭಾಷೆಯ ಧ್ವನಿ ಈ ಸಾಧನದಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ.",
    clearConfirm: "ಈ ಸಂಭಾಷಣೆಯನ್ನು ಅಳಿಸಬೇಕೇ? ಇದು ನಿಮ್ಮ ಚಾಟ್ ಇತಿಹಾಸದಿಂದ ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ.",
    alreadyEmpty: "ಈ ಸಂಭಾಷಣೆ ಈಗಾಗಲೇ ಖಾಲಿಯಾಗಿದೆ.",
    cleared: "ಸಂಭಾಷಣೆಯನ್ನು ಅಳಿಸಲಾಗಿದೆ.",
    downloadEmpty: "ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಇನ್ನೂ ಸಂಭಾಷಣೆ ಇಲ್ಲ.",
    downloadedTxt: "ನಿಮ್ಮ TXT ಸಂಭಾಷಣೆಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲಾಗಿದೆ.",
    downloadedPdf: "ನಿಮ್ಮ PDF ಸಂಭಾಷಣೆಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲಾಗಿದೆ.",
    downloadFailed: "ಸಂಭಾಷಣೆಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    pdfFontFailed: "PDF ಅಕ್ಷರಶೈಲಿಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    downloadTitle: "ಸಂಭಾಷಣೆಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    downloadTxt: "TXT ಆಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    downloadPdf: "PDF ಆಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    conversationLabel: "ಸಂಭಾಷಣೆ",
    dateTimeLabel: "ದಿನಾಂಕ ಮತ್ತು ಸಮಯ",
    languageLabel: "ಭಾಷೆ",
    pageLabel: "ಪುಟ {page} / {total}",
    savedOn: "ಉಳಿಸಿದ ದಿನಾಂಕ",
    you: "ನೀವು",
    transcriptReminder: "ಜ್ಞಾಪನೆ: HealthBot ಸಾಮಾನ್ಯ ಮಾಹಿತಿಯನ್ನು ನೀಡುತ್ತದೆ; ಇದು ವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
    noConversation: "ಇನ್ನೂ ಸಂದೇಶಗಳಿಲ್ಲ",
    stopBeforeSend: "ಸಂದೇಶ ಕಳುಹಿಸುವ ಮೊದಲು ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ.",
    serverNotConfigured: "ಚಾಟ್ ಸೇವೆ ಇನ್ನೂ ಹೊಂದಿಸಲಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಸೈಟ್ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    invalidRequest: "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗಲಿಲ್ಲ. ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    apiFailure: "HealthBot ಈಗ ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    emptyResponse: "HealthBot ಖಾಲಿ ಉತ್ತರವನ್ನು ನೀಡಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    networkError: "HealthBot ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    requestError: "ಏನೋ ತಪ್ಪಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    processingError: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    voiceGenericError: "ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭವಾಗಲಿಲ್ಲ. ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.",
    secureContext: "ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಗೆ ಸುರಕ್ಷಿತ ಪುಟ ಅಗತ್ಯ. HealthBot ಅನ್ನು HTTPS ಅಥವಾ localhost ಮೂಲಕ ತೆರೆಯಿರಿ.",
    mutedPlayback: "ಧ್ವನಿ ಮ್ಯೂಟ್ ಆಗಿದೆ. ಉತ್ತರ ಕೇಳಲು ಧ್ವನಿಯನ್ನು ಆನ್ ಮಾಡಿ.",
    storageError: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಚಾಟ್ ಇತಿಹಾಸವನ್ನು ಉಳಿಸಲಾಗಲಿಲ್ಲ.",
    speechError: "ಧ್ವನಿ ಓದು ಅಪ್ರತೀಕ್ಷಿತವಾಗಿ ನಿಂತಿತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    voiceErrors: {
      "not-allowed": "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅನುಮತಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      "service-not-allowed": "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.",
      "audio-capture": "ಮೈಕ್ರೊಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ. ಮೈಕ್ರೊಫೋನ್ ಸಂಪರ್ಕಿಸಿ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.",
      "no-speech": "ಮಾತು ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.",
      network: "ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಗೆ ನೆಟ್‌ವರ್ಕ್ ಅಗತ್ಯವಿದೆ. ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.",
      "language-not-supported": "ಈ ಬ್ರೌಸರ್ ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ಬೇರೆ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.",
    },
    suggestions: [
      { title: "ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು", question: "ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು ಯಾವುವು ಮತ್ತು ಯಾವಾಗ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಬೇಕು?" },
      { title: "ಆರೋಗ್ಯಕರ ಜೀವನಶೈಲಿ", question: "ಆರೋಗ್ಯಕರ ಜೀವನಶೈಲಿಯನ್ನು ಹೇಗೆ ಕಾಪಾಡಿಕೊಳ್ಳಬಹುದು?" },
      { title: "ರಕ್ತದೊತ್ತಡ ತಿಳಿಯಿರಿ", question: "ರಕ್ತದೊತ್ತಡವನ್ನು ಸರಳವಾಗಿ ವಿವರಿಸಿ." },
      { title: "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಮಾಹಿತಿ", question: "ಸಣ್ಣ ಗಾಯಕ್ಕೆ ಸಾಮಾನ್ಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಮಾಹಿತಿ ನೀಡಿ ಮತ್ತು ತುರ್ತು ಸಹಾಯ ಯಾವಾಗ ಬೇಕು ಎಂದು ತಿಳಿಸಿ." },
    ],
    quickSuggestions: ["🔎 ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು", "🌱 ಆರೋಗ್ಯಕರ ಜೀವನಶೈಲಿ", "♡ ರಕ್ತದೊತ್ತಡ"],
  },
  hi: {
    newChat: "नई बातचीत",
    recentChats: "चैट इतिहास",
    searchConversations: "बातचीत खोजें...",
    clearAll: "सभी मिटाएँ",
    clearAllHistory: "पूरा इतिहास मिटाएँ",
    today: "आज",
    older: "पुरानी",
    rename: "नाम बदलें",
    delete: "मिटाएँ",
    renamePrompt: "इस बातचीत के लिए नया नाम लिखें:",
    renameEmpty: "बातचीत का नाम खाली नहीं हो सकता।",
    confirmDelete: "“{title}” बातचीत मिटाएँ? इसे वापस नहीं किया जा सकता।",
    confirmClearAll: "सभी सेव की गई बातचीत मिटाएँ? इन्हें वापस नहीं किया जा सकता।",
    historyCleared: "सभी सेव की गई बातचीत मिटा दी गई हैं।",
    conversationDeleted: "बातचीत मिटा दी गई है।",
    conversationRenamed: "बातचीत का नाम बदल दिया गया है।",
    noSearchResults: "आपकी खोज से मेल खाती बातचीत नहीं मिली।",
    conversationCount: "{count} बातचीत",
    navHome: "होम",
    navChat: "HealthBot से पूछें",
    navHistory: "चैट इतिहास",
    navAbout: "HealthBot के बारे में",
    navSymptomChecker: "लक्षण जाँच",
    pageHome: "होम",
    homeEyebrow: "हर दिन स्वास्थ्य की थोड़ी और समझ",
    homeHeadingFirst: "आपकी सेहत, आपके सवाल,",
    homeHeadingSecond: "आपका HealthBot।",
    homeDescription: "HealthBot सामान्य स्वास्थ्य जानकारी देता है, ताकि आप रोज़मर्रा के सवालों को समझें और अपनी सेहत को लेकर अधिक आश्वस्त महसूस करें।",
    homeNoteTopTitle: "हम हमेशा आपके साथ हैं",
    homeNoteTopCopy: "आइए, इसे साथ मिलकर समझें",
    homeNoteBottomTitle: "विश्वसनीय स्वास्थ्य जानकारी",
    homeNoteBottomCopy: "सरल, संवेदनशील और सुरक्षित",
    homeCta: "बातचीत शुरू करें",
    homeTrust: "आपकी रोज़मर्रा की सेहत के लिए साथ",
    homeSectionKicker: "शुरू करें",
    homeSectionHeading: "आपके मन में क्या है?",
    homeSeeAll: "सभी विषय देखें",
    homeReminderHeading: "एक छोटी-सी याद दिलाना",
    homeReminderCopy: "HealthBot सामान्य जानकारी देता है, यह चिकित्सीय सलाह नहीं है। निजी स्वास्थ्य चिंताओं के लिए स्वास्थ्य पेशेवर से बात करें। आपात स्थिति में स्थानीय आपातकालीन सेवाओं से संपर्क करें।",
    homeReminderLink: "सुरक्षित रहने के बारे में जानें",
    pageChat: "HealthBot से पूछें",
    pageHistory: "चैट इतिहास",
    pageAbout: "HealthBot के बारे में",
    pageSymptomChecker: "लक्षण जाँच",
    aboutKicker: "मदद और जानकारी, आपकी बात सुनने के लिए",
    aboutHeadingFirst: "स्वास्थ्य जानकारी,",
    aboutHeadingSecond: "एक मानवीय स्पर्श के साथ।",
    aboutDescription: "HealthBot रोज़मर्रा की स्वास्थ्य जानकारी को समझने में आसान बनाता है, ताकि आप अपनी सेहत के बारे में बेहतर जानकारी के साथ बात कर सकें।",
    aboutProjectHeading: "सामान्य स्वास्थ्य जानकारी के लिए छात्र परियोजना",
    aboutProjectCopy: "HealthBot एक छात्र-परियोजना है, जो सामान्य स्वास्थ्य जानकारी साझा करती है, आम शब्दों और लक्षणों को समझाती है, और लक्षण-जाँच इंटरफ़ेस देती है—यह चिकित्सीय निदान नहीं करती।",
    aboutAccessHeading: "अधिक सुलभ अनुभव",
    aboutAccessCopy: "अंग्रेज़ी, हिंदी या कन्नड़ चुनें। लिखकर या आवाज़ से सवाल पूछें; आपके डिवाइस के समर्थन पर बोले गए जवाब भी सुन सकते हैं।",
    aboutSafetyHeading: "आपकी सुरक्षा सबसे पहले",
    aboutSafetyCopy: "HealthBot एक AI सहायक है, डॉक्टर नहीं। यह निदान या उपचार निर्धारित नहीं कर सकता। चैटबॉट के जवाब के आधार पर निर्धारित दवाएँ शुरू, बंद या बदलें नहीं।",
    emergencyHeading: "क्या यह आपात स्थिति हो सकती है?",
    emergencyCopy: "गंभीर या जानलेवा लक्षणों में तुरंत स्थानीय आपातकालीन सेवाओं से संपर्क करें। ऑनलाइन जवाब का इंतज़ार न करें।",
    emergencyNumberLabel: "भारत का आपातकालीन नंबर",
    emergencyCall: "112 पर कॉल करें",
    emergencyCallAria: "भारत के आपातकालीन नंबर 112 पर कॉल करें",
    aboutFooterDisclaimer: "केवल सामान्य स्वास्थ्य जानकारी। पेशेवर चिकित्सीय सलाह का विकल्प नहीं।",
    symptomPageKicker: "HealthBot स्वास्थ्य उपकरण",
    symptomIntro: "आम लक्षणों के बारे में सामान्य जानकारी पाएँ। यह टूल किसी स्वास्थ्य समस्या का निदान या उसे खारिज नहीं कर सकता।",
    symptomSafetyHeading: "सावधानी से दी गई सामान्य जानकारी",
    symptomSafetyCopy: "HealthBot आम संभावनाएँ और सामान्य स्वास्थ्य सुझाव दे सकता है, लेकिन चिकित्सक की तरह आपकी जाँच नहीं कर सकता।",
    symptomEmergencyHeading: "तत्काल मदद चाहिए?",
    symptomDescriptionLabel: "अपने लक्षण बताएँ",
    symptomDescriptionPlaceholder: "आप क्या महसूस कर रहे हैं? यह कब शुरू हुआ और किससे बेहतर या बदतर होता है, बताएँ।",
    symptomDescriptionHint: "केवल ज़रूरी जानकारी साझा करें। नाम, संपर्क विवरण या पहचान बताने वाली जानकारी न दें।",
    commonSymptomsLabel: "लागू होने वाले लक्षण चुनें",
    symptomHeadache: "सिरदर्द",
    symptomFever: "बुखार",
    symptomCough: "खाँसी",
    symptomSoreThroat: "गले में खराश",
    symptomStomachDiscomfort: "पेट में परेशानी",
    symptomFatigue: "थकान",
    symptomDizziness: "चक्कर",
    durationLabel: "ये लक्षण कितने समय से हैं?",
    durationPrompt: "अवधि चुनें",
    durationLessThanDay: "एक दिन से कम",
    durationOneToThreeDays: "1–3 दिन",
    durationFourToSevenDays: "4–7 दिन",
    durationMoreThanWeek: "एक सप्ताह से अधिक",
    durationUnsure: "पक्का नहीं",
    symptomMicrophone: "बोलकर बताएँ",
    symptomListening: "सुन रहा है... अपने लक्षण बताएँ।",
    symptomAnalyze: "लक्षणों का विश्लेषण करें",
    symptomClear: "फ़ॉर्म साफ़ करें",
    symptomNeedInput: "अपने लक्षण बताएँ या कम से कम एक लक्षण चुनें।",
    symptomNeedDuration: "बताएँ कि ये लक्षण कितने समय से हैं।",
    symptomStopBeforeAnalyze: "लक्षणों का विश्लेषण करने से पहले आवाज़ रिकॉर्ड करना रोकें।",
    symptomProcessing: "सामान्य जानकारी तैयार हो रही है...",
    symptomResultTitle: "सामान्य जानकारी",
    symptomProvided: "आपके बताए लक्षण",
    symptomPossibleExplanations: "कुछ आम संभावित कारण",
    symptomWellnessGuidance: "सामान्य स्वास्थ्य सुझाव",
    symptomProfessionalCare: "स्वास्थ्य विशेषज्ञ से कब संपर्क करें",
    symptomUrgentCare: "तत्काल चिकित्सा सहायता",
    symptomDisclaimer: "HealthBot एक AI सहायक है, डॉक्टर नहीं। यह केवल जानकारी है; निदान या पेशेवर देखभाल का विकल्प नहीं।",
    symptomSafetyNote: "यह टूल गंभीर समस्या को खारिज नहीं कर सकता। लक्षण गंभीर हों, तेज़ी से बिगड़ें या जानलेवा लगें, तो तुरंत स्थानीय आपातकालीन सेवाओं से संपर्क करें।",
    symptomFollowUp: "चैट में आगे सवाल पूछें",
    symptomReadAloud: "मूल्यांकन सुनें",
    symptomSaveResult: "नतीजा चैट इतिहास में सेव करें",
    symptomSavedResult: "चैट इतिहास में सेव हो गया",
    symptomDownloadResult: "नतीजा डाउनलोड करें",
    symptomDownloaded: "लक्षणों का मूल्यांकन डाउनलोड हो गया।",
    symptomResultInvalid: "मूल्यांकन अधूरा था। फिर कोशिश करें।",
    symptomConversationPrefix: "लक्षण जाँच का मूल्यांकन",
    symptomConversationTitle: "लक्षण जाँच: {symptoms}",
    pageLogin: "लॉग इन",
    pageRegister: "खाता बनाएँ",
    authConnecting: "आपके सुरक्षित HealthBot खाते से कनेक्ट हो रहा है…",
    loginKicker: "आपका निजी HealthBot स्थान",
    registerKicker: "सिर्फ़ आपके लिए एक सहायक जगह",
    loginHeading: "वापस स्वागत है",
    loginDescription: "अपने HealthBot डैशबोर्ड पर जाने के लिए लॉग इन करें।",
    registerHeading: "अपना खाता बनाएँ",
    registerDescription: "अपनी HealthBot बातचीत इस ब्राउज़र में निजी रूप से सेव करें।",
    fullNameLabel: "पूरा नाम",
    emailAddressLabel: "ईमेल पता",
    passwordLabel: "पासवर्ड",
    confirmPasswordLabel: "पासवर्ड की पुष्टि करें",
    loginButton: "लॉग इन",
    registerButton: "खाता बनाएँ",
    forgotPassword: "पासवर्ड भूल गए?",
    noAccount: "खाता नहीं है?",
    haveAccount: "पहले से खाता है?",
    registerLink: "रजिस्टर करें",
    loginLink: "लॉग इन",
    privacyNote: "आपकी बातचीत इस ब्राउज़र में आपके खाते के अंतर्गत सेव होती हैं।",
    dashboardGreeting: "वापस स्वागत है, {name}",
    logout: "लॉग आउट",
    profileFallback: "आपका खाता",
    authSetupWarning: "Firebase Authentication सेट नहीं है। public/firebase-config.js में Firebase वेब ऐप की सेटिंग जोड़ें और फिर से लोड करें।",
    authUnavailable: "Firebase Authentication लोड नहीं हो सका। इंटरनेट जाँचें और फिर से लोड करें।",
    authNameRequired: "अपना पूरा नाम दर्ज करें।",
    authEmailRequired: "अपना ईमेल पता दर्ज करें।",
    authInvalidEmail: "मान्य ईमेल पता दर्ज करें।",
    authPasswordRequired: "अपना पासवर्ड दर्ज करें।",
    authPasswordTooShort: "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।",
    authPasswordMismatch: "दोनों पासवर्ड मेल नहीं खाते।",
    authEmailInUse: "इस ईमेल के लिए खाता पहले से मौजूद है।",
    authInvalidCredentials: "ईमेल या पासवर्ड गलत है।",
    authTooManyRequests: "बहुत प्रयास हुए। कुछ देर बाद फिर कोशिश करें।",
    authNetworkError: "Firebase से कनेक्ट नहीं हो सका। इंटरनेट जाँचें और फिर कोशिश करें।",
    authOperationNotAllowed: "Firebase Authentication में ईमेल और पासवर्ड लॉग इन चालू नहीं है।",
    authResetSent: "अगर इस ईमेल पर खाता है, तो पासवर्ड रीसेट ईमेल भेज दिया गया है।",
    authResetEmailRequired: "रीसेट लिंक पाने के लिए ऊपर मान्य ईमेल पता दर्ज करें।",
    authProfileUpdateFailed: "खाता बन गया, लेकिन प्रोफ़ाइल नाम सेव नहीं हो सका।",
    authGenericError: "प्रमाणीकरण विफल हुआ। फिर कोशिश करें।",
    authLogoutFailed: "लॉग आउट नहीं हो सका। फिर कोशिश करें।",
    chatTitle: "अपनी सेहत को बेहतर समझें।",
    chatSubtitle: "सामान्य स्वास्थ्य और सेहत के बारे में पूछें।",
    language: "भाषा",
    switchToDarkMode: "डार्क मोड चालू करें",
    switchToLightMode: "लाइट मोड चालू करें",
    themeSaveError: "थीम की पसंद सहेजी नहीं जा सकी।",
    clearChat: "चैट मिटाएँ",
    chatNotice: "मैं एक AI सहायक हूँ, डॉक्टर नहीं। मैं सामान्य जानकारी दे सकता हूँ, लेकिन निदान या दवा नहीं बता सकता।",
    welcome: "नमस्ते! 👋 मैं HealthBot हूँ, आपका मित्रवत स्वास्थ्य सहायक। मैं स्वास्थ्य संबंधी जानकारी को आसान भाषा में समझने में मदद करता हूँ।\n\nआज आप क्या जानना चाहेंगे?",
    inputLabel: "आपका स्वास्थ्य संबंधी सवाल",
    inputPlaceholder: "स्वास्थ्य से जुड़ा सवाल पूछें...",
    send: "भेजें",
    speak: "बोलें",
    stopRecording: "रोकें",
    readWelcome: "स्वागत संदेश सुनें",
    readResponse: "जवाब सुनें",
    stopSpeaking: "बोलना रोकें",
    voiceOn: "आवाज़ चालू",
    muted: "म्यूट",
    muteOutput: "आवाज़ म्यूट करें",
    unmuteOutput: "आवाज़ चालू करें",
    composerHint: "स्वास्थ्य जानकारी, थोड़ी और आसान।",
    historyDescription: "जहाँ छोड़ा था वहीं से शुरू करें। आपकी बातचीत केवल इसी ब्राउज़र में सेव होती है।",
    historyEmptyTitle: "अभी कोई बातचीत नहीं",
    historyEmptyDescription: "HealthBot से बात शुरू करने पर आपकी चैट यहाँ दिखाई देंगी।",
    startConversation: "बातचीत शुरू करें",
    listening: "सुन रहा हूँ... अपना सवाल बोलें।",
    processing: "आपके सवाल पर काम हो रहा है...",
    speaking: "बोल रहा हूँ...",
    voiceReady: "पहचाने गए शब्दों को संपादित करें।",
    thinking: "सोच रहा है…",
    languageChanged: "भाषा बदल दी गई है।",
    voiceUnsupported: "इस ब्राउज़र में वॉइस टाइपिंग उपलब्ध नहीं है। नया Chrome या Edge आज़माएँ, या सवाल टाइप करें।",
    playbackUnsupported: "इस ब्राउज़र में आवाज़ में जवाब सुनना उपलब्ध नहीं है।",
    speechVoiceUnavailable: "इस डिवाइस पर चुनी गई भाषा की आवाज़ उपलब्ध नहीं है।",
    clearConfirm: "क्या यह बातचीत मिटाएँ? इसे आपके चैट इतिहास से हटा दिया जाएगा।",
    alreadyEmpty: "यह बातचीत पहले से खाली है।",
    cleared: "बातचीत मिटा दी गई है।",
    downloadEmpty: "डाउनलोड करने के लिए अभी कोई बातचीत नहीं है।",
    downloadedTxt: "आपकी TXT बातचीत डाउनलोड हो गई है।",
    downloadedPdf: "आपकी PDF बातचीत डाउनलोड हो गई है।",
    downloadFailed: "बातचीत डाउनलोड नहीं हो सकी। फिर कोशिश करें।",
    pdfFontFailed: "PDF फ़ॉन्ट लोड नहीं हो सका। इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।",
    downloadTitle: "बातचीत डाउनलोड करें",
    downloadTxt: "TXT के रूप में डाउनलोड करें",
    downloadPdf: "PDF के रूप में डाउनलोड करें",
    conversationLabel: "बातचीत",
    dateTimeLabel: "दिनांक और समय",
    languageLabel: "भाषा",
    pageLabel: "पृष्ठ {page} / {total}",
    savedOn: "सेव करने की तारीख",
    you: "आप",
    transcriptReminder: "ध्यान दें: HealthBot सामान्य जानकारी देता है, यह डॉक्टर की सलाह का विकल्प नहीं है।",
    noConversation: "अभी कोई संदेश नहीं",
    stopBeforeSend: "सवाल भेजने से पहले वॉइस रिकॉर्डिंग रोकें।",
    serverNotConfigured: "चैट सेवा अभी सेट नहीं है। कृपया साइट व्यवस्थापक से संपर्क करें।",
    invalidRequest: "आपका संदेश प्रोसेस नहीं हो सका। जाँचें और फिर कोशिश करें।",
    apiFailure: "HealthBot अभी जवाब नहीं दे पा रहा है। थोड़ी देर बाद फिर कोशिश करें।",
    emptyResponse: "HealthBot से खाली जवाब मिला। फिर कोशिश करें।",
    networkError: "HealthBot अभी उपलब्ध नहीं है। इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।",
    requestError: "कुछ गड़बड़ हुई। फिर कोशिश करें।",
    processingError: "आपके सवाल का जवाब नहीं मिल सका। फिर कोशिश करें।",
    voiceGenericError: "वॉइस रिकॉर्डिंग शुरू नहीं हुई। माइक्रोफ़ोन की अनुमति जाँचें या सवाल टाइप करें।",
    secureContext: "वॉइस रिकग्निशन के लिए सुरक्षित पेज ज़रूरी है। HealthBot को HTTPS या localhost पर खोलें।",
    mutedPlayback: "आवाज़ म्यूट है। जवाब सुनने के लिए आवाज़ चालू करें।",
    storageError: "इस ब्राउज़र में चैट इतिहास सेव नहीं हो सका।",
    speechError: "आवाज़ में जवाब अचानक रुक गया। फिर कोशिश करें।",
    voiceErrors: {
      "not-allowed": "माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति दें और फिर कोशिश करें।",
      "service-not-allowed": "इस ब्राउज़र में स्पीच रिकग्निशन ब्लॉक है। अनुमति जाँचें या सवाल टाइप करें।",
      "audio-capture": "माइक्रोफ़ोन नहीं मिला। माइक्रोफ़ोन जोड़ें या सवाल टाइप करें।",
      "no-speech": "आवाज़ नहीं मिली। फिर कोशिश करें या सवाल टाइप करें।",
      network: "स्पीच रिकग्निशन के लिए इंटरनेट चाहिए। कनेक्शन जाँचें या सवाल टाइप करें।",
      "language-not-supported": "यह ब्राउज़र चुनी गई भाषा को सपोर्ट नहीं करता। दूसरी भाषा चुनें या सवाल टाइप करें।",
    },
    suggestions: [
      { title: "आम लक्षण", question: "आम लक्षण क्या हैं और चिकित्सा सहायता कब लेनी चाहिए?" },
      { title: "स्वस्थ जीवनशैली", question: "मैं स्वस्थ जीवनशैली कैसे बनाए रखूँ?" },
      { title: "ब्लड प्रेशर समझें", question: "ब्लड प्रेशर को आसान शब्दों में समझाएँ।" },
      { title: "प्राथमिक उपचार की जानकारी", question: "छोटे कट के लिए सामान्य प्राथमिक उपचार बताएँ और समझाएँ कि आपातकालीन मदद कब लेनी चाहिए।" },
    ],
    quickSuggestions: ["🔎 आम लक्षण", "🌱 स्वस्थ जीवनशैली", "♡ ब्लड प्रेशर"],
  },
};

const WELLNESS_COPY = {
  en: {
    kicker: "SMALL STEPS, STEADIER WELLBEING",
    heading: "Daily health tips & wellness",
    intro: "Explore simple, general ideas for caring for your wellbeing.",
    generate: "Generate Health Tip",
    generating: "Generating...",
    generatedLabel: "AI health tip",
    generatedSuccess: "A new health tip is ready.",
    generateFailed: "HealthBot couldn't generate a tip right now. Please try again.",
    shortcutGroup: "Wellness topics",
    dailyLabel: "Daily Health Tip",
    topicsKicker: "EXPLORE BY TOPIC",
    topicsHeading: "Health categories",
    savedKicker: "YOUR SAVED IDEAS",
    favoritesHeading: "Favorite health tips",
    favoritesEmpty: "Save a tip with the heart button and it will appear here.",
    tipsEmpty: "There are no tips in this category yet.",
    saveFavorite: "Save as favorite",
    removeFavorite: "Remove from favorites",
    favoriteAdded: "Health tip saved to favorites.",
    favoriteRemoved: "Health tip removed from favorites.",
    storageError: "Couldn't save your health tip favorites in this browser.",
    categories: {
      general: "General Wellness",
      nutrition: "Nutrition",
      sleep: "Sleep",
      fitness: "Fitness",
      hygiene: "Personal Hygiene",
    },
    shortcuts: [
      { title: "Daily Health Tip", description: "A fresh idea for today" },
      { title: "Healthy Lifestyle", description: "Build small, steady habits" },
      { title: "Nutrition", description: "Everyday food and hydration" },
      { title: "Sleep and Rest", description: "Make room for restful routines" },
      { title: "Physical Activity", description: "Find movement that suits you" },
      { title: "Mental Wellness", description: "Pause and check in with yourself" },
    ],
  },
  kn: {
    kicker: "ಸಣ್ಣ ಹೆಜ್ಜೆಗಳು, ಉತ್ತಮ ಕ್ಷೇಮ",
    heading: "ದೈನಂದಿನ ಆರೋಗ್ಯ ಸಲಹೆಗಳು ಮತ್ತು ಕ್ಷೇಮ",
    intro: "ನಿಮ್ಮ ಕ್ಷೇಮವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಲು ಸರಳವಾದ ಸಾಮಾನ್ಯ ವಿಚಾರಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
    generate: "ಆರೋಗ್ಯ ಸಲಹೆ ರಚಿಸಿ",
    generating: "ರಚಿಸಲಾಗುತ್ತಿದೆ...",
    generatedLabel: "AI ಆರೋಗ್ಯ ಸಲಹೆ",
    generatedSuccess: "ಹೊಸ ಆರೋಗ್ಯ ಸಲಹೆ ಸಿದ್ಧವಾಗಿದೆ.",
    generateFailed: "ಈಗ ಸಲಹೆ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    shortcutGroup: "ಕ್ಷೇಮದ ವಿಷಯಗಳು",
    dailyLabel: "ಇಂದಿನ ಆರೋಗ್ಯ ಸಲಹೆ",
    topicsKicker: "ವಿಷಯದ ಪ್ರಕಾರ ಅನ್ವೇಷಿಸಿ",
    topicsHeading: "ಆರೋಗ್ಯ ವಿಭಾಗಗಳು",
    savedKicker: "ನೀವು ಉಳಿಸಿದ ವಿಚಾರಗಳು",
    favoritesHeading: "ಮೆಚ್ಚಿನ ಆರೋಗ್ಯ ಸಲಹೆಗಳು",
    favoritesEmpty: "ಹೃದಯದ ಗುರುತನ್ನು ಒತ್ತಿ ಸಲಹೆ ಉಳಿಸಿ; ಅದು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",
    tipsEmpty: "ಈ ವಿಭಾಗದಲ್ಲಿ ಇನ್ನೂ ಸಲಹೆಗಳಿಲ್ಲ.",
    saveFavorite: "ಮೆಚ್ಚಿನದಾಗಿ ಉಳಿಸಿ",
    removeFavorite: "ಮೆಚ್ಚಿನವುಗಳಿಂದ ತೆಗೆದುಹಾಕಿ",
    favoriteAdded: "ಆರೋಗ್ಯ ಸಲಹೆಯನ್ನು ಮೆಚ್ಚಿನವುಗಳಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.",
    favoriteRemoved: "ಆರೋಗ್ಯ ಸಲಹೆಯನ್ನು ಮೆಚ್ಚಿನವುಗಳಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.",
    storageError: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮೆಚ್ಚಿನ ಆರೋಗ್ಯ ಸಲಹೆಗಳನ್ನು ಉಳಿಸಲಾಗಲಿಲ್ಲ.",
    categories: {
      general: "ಸಾಮಾನ್ಯ ಕ್ಷೇಮ",
      nutrition: "ಪೋಷಣೆ",
      sleep: "ನಿದ್ರೆ",
      fitness: "ವ್ಯಾಯಾಮ",
      hygiene: "ವೈಯಕ್ತಿಕ ಸ್ವಚ್ಛತೆ",
    },
    shortcuts: [
      { title: "ಇಂದಿನ ಆರೋಗ್ಯ ಸಲಹೆ", description: "ಇಂದಿಗಾಗಿ ಹೊಸ ವಿಚಾರ" },
      { title: "ಆರೋಗ್ಯಕರ ಜೀವನಶೈಲಿ", description: "ಸಣ್ಣ, ಸ್ಥಿರ ಅಭ್ಯಾಸಗಳನ್ನು ಬೆಳೆಸಿ" },
      { title: "ಪೋಷಣೆ", description: "ದೈನಂದಿನ ಆಹಾರ ಮತ್ತು ನೀರು" },
      { title: "ನಿದ್ರೆ ಮತ್ತು ವಿಶ್ರಾಂತಿ", description: "ವಿಶ್ರಾಂತಿಯ ದಿನಚರಿಗೆ ಸಮಯ ನೀಡಿ" },
      { title: "ದೈಹಿಕ ಚಟುವಟಿಕೆ", description: "ನಿಮಗೆ ಹೊಂದುವ ಚಲನೆಯನ್ನು ಆರಿಸಿ" },
      { title: "ಮಾನಸಿಕ ಕ್ಷೇಮ", description: "ಸ್ವಲ್ಪ ನಿಂತು ನಿಮ್ಮನ್ನು ಗಮನಿಸಿ" },
    ],
  },
  hi: {
    kicker: "छोटे कदम, बेहतर सेहत",
    heading: "रोज़ के स्वास्थ्य सुझाव और सेहत",
    intro: "अपनी सेहत का ध्यान रखने के सरल, सामान्य तरीके जानें।",
    generate: "स्वास्थ्य सुझाव बनाएँ",
    generating: "बनाया जा रहा है...",
    generatedLabel: "AI स्वास्थ्य सुझाव",
    generatedSuccess: "नया स्वास्थ्य सुझाव तैयार है।",
    generateFailed: "अभी सुझाव नहीं बन सका। कृपया फिर कोशिश करें।",
    shortcutGroup: "सेहत के विषय",
    dailyLabel: "आज का स्वास्थ्य सुझाव",
    topicsKicker: "विषय के अनुसार देखें",
    topicsHeading: "स्वास्थ्य श्रेणियाँ",
    savedKicker: "आपके सहेजे हुए सुझाव",
    favoritesHeading: "पसंदीदा स्वास्थ्य सुझाव",
    favoritesEmpty: "दिल के बटन से कोई सुझाव सहेजें; वह यहाँ दिखाई देगा।",
    tipsEmpty: "इस श्रेणी में अभी कोई सुझाव नहीं है।",
    saveFavorite: "पसंदीदा में सहेजें",
    removeFavorite: "पसंदीदा से हटाएँ",
    favoriteAdded: "स्वास्थ्य सुझाव पसंदीदा में सहेजा गया।",
    favoriteRemoved: "स्वास्थ्य सुझाव पसंदीदा से हटाया गया।",
    storageError: "इस ब्राउज़र में पसंदीदा स्वास्थ्य सुझाव सहेजे नहीं जा सके।",
    categories: {
      general: "सामान्य सेहत",
      nutrition: "पोषण",
      sleep: "नींद",
      fitness: "व्यायाम",
      hygiene: "व्यक्तिगत स्वच्छता",
    },
    shortcuts: [
      { title: "आज का स्वास्थ्य सुझाव", description: "आज के लिए एक नया विचार" },
      { title: "स्वस्थ जीवनशैली", description: "छोटी, नियमित आदतें अपनाएँ" },
      { title: "पोषण", description: "रोज़मर्रा का भोजन और पानी" },
      { title: "नींद और आराम", description: "आरामदायक दिनचर्या के लिए समय" },
      { title: "शारीरिक गतिविधि", description: "अपने अनुसार चलने-फिरने का तरीका" },
      { title: "मानसिक सेहत", description: "रुककर अपनी भावनाओं पर ध्यान दें" },
    ],
  },
};

const WELLNESS_TIPS = {
  en: [
    { id: "study-breaks", category: "general", icon: "☕", title: "Take regular study breaks", explanation: "A short pause between study sessions can give your eyes and attention a rest. Stand, stretch gently, or look away from your screen." },
    { id: "colorful-meals", category: "nutrition", icon: "🥗", title: "Add color to your meals", explanation: "When available, include a variety of fruits or vegetables across meals. Different choices can make meals enjoyable and provide a range of nutrients." },
    { id: "sleep-routine", category: "sleep", icon: "☾", title: "Keep a steady sleep routine", explanation: "Going to bed and waking up at similar times can support a regular sleep rhythm. Choose a routine that fits your life and feels sustainable." },
    { id: "move-gently", category: "fitness", icon: "↗", title: "Make room for gentle movement", explanation: "A brief walk or comfortable stretch can add movement to your day. Choose an activity that suits your abilities and stop if you feel unwell." },
    { id: "wash-hands", category: "hygiene", icon: "✧", title: "Wash your hands at key times", explanation: "Clean your hands with soap and water before eating and after using the restroom. This everyday habit helps support personal hygiene." },
    { id: "drink-regularly", category: "general", icon: "◌", title: "Drink water regularly", explanation: "Keep water nearby and sip throughout the day, using thirst as a guide. Fluid needs vary with activity, climate, and individual health." },
    { id: "mental-check-in", category: "general", icon: "♡", title: "Pause for a mental check-in", explanation: "Take a quiet moment to notice how you are feeling. A brief pause, slow breathing, or reaching out to someone you trust may help you feel supported." },
  ],
  kn: [
    { id: "study-breaks", category: "general", icon: "☕", title: "ಓದುವಾಗ ನಿಯಮಿತ ವಿರಾಮ ತೆಗೆದುಕೊಳ್ಳಿ", explanation: "ಓದುವ ಅವಧಿಗಳ ನಡುವೆ ಸ್ವಲ್ಪ ವಿರಾಮವು ಕಣ್ಣು ಮತ್ತು ಗಮನಕ್ಕೆ ವಿಶ್ರಾಂತಿ ನೀಡಬಹುದು. ಎದ್ದು ನಿಲ್ಲಿ, ನಿಧಾನವಾಗಿ ಹಿಗ್ಗಿಸಿ ಅಥವಾ ಪರದೆಯಿಂದ ದೃಷ್ಟಿ ಬೇರೆಡೆಗೆ ಹರಿಸಿ." },
    { id: "colorful-meals", category: "nutrition", icon: "🥗", title: "ಊಟದಲ್ಲಿ ಬಣ್ಣಬಣ್ಣದ ಆಹಾರ ಸೇರಿಸಿ", explanation: "ಲಭ್ಯವಿದ್ದಾಗ ವಿವಿಧ ಹಣ್ಣುಗಳು ಅಥವಾ ತರಕಾರಿಗಳನ್ನು ಊಟದಲ್ಲಿ ಸೇರಿಸಿ. ಇವು ಊಟವನ್ನು ರುಚಿಕರಗೊಳಿಸಿ, ವಿವಿಧ ಪೋಷಕಾಂಶಗಳನ್ನು ಒದಗಿಸಬಹುದು." },
    { id: "sleep-routine", category: "sleep", icon: "☾", title: "ನಿದ್ರೆಯ ಸಮಯವನ್ನು ನಿಯಮಿತವಾಗಿಡಿ", explanation: "ಪ್ರತಿದಿನ ಒಂದೇ ಸಮಯಕ್ಕೆ ಮಲಗುವುದು ಮತ್ತು ಏಳುವುದು ನಿದ್ರೆಯ ಕ್ರಮಕ್ಕೆ ಸಹಾಯ ಮಾಡಬಹುದು. ನಿಮ್ಮ ಜೀವನಕ್ಕೆ ಹೊಂದುವ ಮತ್ತು ಮುಂದುವರಿಸಬಹುದಾದ ದಿನಚರಿಯನ್ನು ಆರಿಸಿ." },
    { id: "move-gently", category: "fitness", icon: "↗", title: "ನಿಧಾನವಾದ ಚಲನೆಗೆ ಸಮಯ ನೀಡಿ", explanation: "ಸ್ವಲ್ಪ ನಡೆದುಬರುವುದು ಅಥವಾ ಆರಾಮದಾಯಕವಾಗಿ ಹಿಗ್ಗಿಸುವುದು ದಿನದ ಚಲನೆಯನ್ನು ಹೆಚ್ಚಿಸಬಹುದು. ನಿಮ್ಮ ಸಾಮರ್ಥ್ಯಕ್ಕೆ ಹೊಂದುವ ಚಟುವಟಿಕೆಯನ್ನು ಆರಿಸಿ; ಅಸ್ವಸ್ಥವಾದರೆ ನಿಲ್ಲಿಸಿ." },
    { id: "wash-hands", category: "hygiene", icon: "✧", title: "ಮುಖ್ಯ ಸಮಯಗಳಲ್ಲಿ ಕೈ ತೊಳೆಯಿರಿ", explanation: "ಊಟಕ್ಕೂ ಮೊದಲು ಮತ್ತು ಶೌಚಾಲಯ ಬಳಸಿದ ನಂತರ ಸಾಬೂನು ಮತ್ತು ನೀರಿನಿಂದ ಕೈಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ. ಈ ದೈನಂದಿನ ಅಭ್ಯಾಸ ವೈಯಕ್ತಿಕ ಸ್ವಚ್ಛತೆಗೆ ಸಹಾಯಕ." },
    { id: "drink-regularly", category: "general", icon: "◌", title: "ನಿಯಮಿತವಾಗಿ ನೀರು ಕುಡಿಯಿರಿ", explanation: "ನೀರನ್ನು ಹತ್ತಿರದಲ್ಲಿಟ್ಟುಕೊಂಡು ದಿನವಿಡೀ ಸ್ವಲ್ಪಸ್ವಲ್ಪವಾಗಿ ಕುಡಿಯಿರಿ; ಬಾಯಾರಿಕೆಯನ್ನು ಗಮನಿಸಿ. ಚಟುವಟಿಕೆ, ಹವಾಮಾನ ಮತ್ತು ಆರೋಗ್ಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಅಗತ್ಯ ಬದಲಾಗುತ್ತದೆ." },
    { id: "mental-check-in", category: "general", icon: "♡", title: "ಮನಸ್ಸಿನ ಸ್ಥಿತಿಯನ್ನು ಗಮನಿಸಲು ವಿರಾಮ ನೀಡಿ", explanation: "ನಿಮ್ಮ ಭಾವನೆಗಳನ್ನು ಗಮನಿಸಲು ಶಾಂತವಾದ ಕ್ಷಣ ತೆಗೆದುಕೊಳ್ಳಿ. ಸ್ವಲ್ಪ ವಿರಾಮ, ನಿಧಾನ ಉಸಿರಾಟ ಅಥವಾ ನಂಬಿಕೆಯ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಮಾತನಾಡುವುದು ಬೆಂಬಲ ನೀಡಬಹುದು." },
  ],
  hi: [
    { id: "study-breaks", category: "general", icon: "☕", title: "पढ़ाई के बीच नियमित विराम लें", explanation: "पढ़ाई के सत्रों के बीच छोटा विराम आँखों और ध्यान को आराम दे सकता है। खड़े हों, हल्का खिंचाव करें या स्क्रीन से नज़र हटाएँ।" },
    { id: "colorful-meals", category: "nutrition", icon: "🥗", title: "खाने में रंग-बिरंगे विकल्प जोड़ें", explanation: "उपलब्ध होने पर अलग-अलग फल और सब्ज़ियाँ भोजन में शामिल करें। इससे भोजन रोचक बन सकता है और कई तरह के पोषक तत्व मिल सकते हैं।" },
    { id: "sleep-routine", category: "sleep", icon: "☾", title: "सोने-जागने का समय नियमित रखें", explanation: "लगभग एक ही समय पर सोना और जागना नियमित नींद की लय बनाने में मदद कर सकता है। ऐसी दिनचर्या चुनें जिसे निभाना आसान हो।" },
    { id: "move-gently", category: "fitness", icon: "↗", title: "हल्की गतिविधि के लिए समय निकालें", explanation: "थोड़ी देर टहलना या आराम से खिंचाव करना दिन में गतिविधि जोड़ सकता है। अपनी क्षमता के अनुसार चुनें और अस्वस्थ महसूस हो तो रुक जाएँ।" },
    { id: "wash-hands", category: "hygiene", icon: "✧", title: "ज़रूरी समय पर हाथ धोएँ", explanation: "खाने से पहले और शौचालय के बाद साबुन-पानी से हाथ साफ़ करें। यह रोज़ की आदत व्यक्तिगत स्वच्छता बनाए रखने में मदद करती है।" },
    { id: "drink-regularly", category: "general", icon: "◌", title: "दिनभर नियमित रूप से पानी पिएँ", explanation: "पानी पास रखें और दिनभर थोड़ा-थोड़ा पिएँ; प्यास को संकेत मानें। गतिविधि, मौसम और व्यक्तिगत स्वास्थ्य के अनुसार ज़रूरत बदल सकती है।" },
    { id: "mental-check-in", category: "general", icon: "♡", title: "मन की स्थिति जानने के लिए रुकें", explanation: "कुछ पल शांत होकर अपनी भावनाओं पर ध्यान दें। छोटा विराम, धीमी साँसें या भरोसेमंद व्यक्ति से बात करना सहारा दे सकता है।" },
  ],
};

const views = [...document.querySelectorAll("[data-view]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const messageList = document.getElementById("message-list");
const messageInput = document.getElementById("message-input");
const chatForm = document.getElementById("chat-form");
const sendButton = document.getElementById("send-button");
const microphoneButton = document.getElementById("microphone-button");
const languageSelector = document.getElementById("chat-language");
const themeToggle = document.getElementById("theme-toggle");
const voiceStatus = document.getElementById("voice-status");
const voiceSupportHint = document.getElementById("voice-support-hint");
const voiceOutputToggle = document.getElementById("voice-output-toggle");
const downloadButton = document.getElementById("download-button");
const downloadMenu = document.getElementById("download-menu");
const toast = document.getElementById("toast");
const appShell = document.getElementById("app-shell");
const symptomForm = document.getElementById("symptom-checker-form");
const symptomDescription = document.getElementById("symptom-description");
const symptomDuration = document.getElementById("symptom-duration");
const symptomMicrophoneButton = document.getElementById("symptom-microphone-button");
const symptomVoiceStatus = document.getElementById("symptom-voice-status");
const symptomVoiceSupportHint = document.getElementById("symptom-voice-support-hint");
const symptomProcessingStatus = document.getElementById("symptom-processing-status");
const symptomResult = document.getElementById("symptom-result");
const symptomReadButton = document.getElementById("symptom-read-button");
const symptomSpeechStatus = document.getElementById("symptom-speech-status");
const symptomCheckboxes = [...document.querySelectorAll("#symptom-checker-form input[name='symptoms']")];
const wellnessGenerateButton = document.getElementById("wellness-generate-button");
const wellnessStatus = document.getElementById("wellness-status");
const SpeechRecognitionApi = window.SpeechRecognition || window.webkitSpeechRecognition;
const speechSynthesisApi = window.speechSynthesis;
let selectedLanguage = loadLanguagePreference();
let selectedTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
let conversations = [];
let activeConversationId = null;
let currentUser = null;
let firebaseAuth = null;
let authResolved = false;
let authReady = false;
let authInitialized = false;
let authWarningKey = "authSetupWarning";
let historySearchQuery = "";
let toastTimer;
let voiceStatusTimer;
let recognition = null;
let isListening = false;
let activeRecognitionButton = microphoneButton;
let recognitionBaseText = "";
let recognizedFinalText = "";
let recognitionErrorCode = "";
let activeSpeechButton = null;
let speechRunId = 0;
let voiceOutputMuted = false;
let symptomAssessmentState = null;
let symptomRequestId = 0;
let wellnessFavorites = [];
let selectedWellnessCategory = "general";
let generatedHealthTip = null;
let isGeneratingHealthTip = false;
let wellnessRequestId = 0;
const pdfFontPromises = new Map();

function loadLanguagePreference() {
  try {
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return Object.hasOwn(LANGUAGE_SETTINGS, savedLanguage) ? savedLanguage : "en";
  } catch (error) {
    console.error("Unable to read the saved language preference:", error);
    return "en";
  }
}

function text(key) {
  return TRANSLATIONS[selectedLanguage][key];
}

function showAuthMessage(elementId, message, isError = true) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  element.hidden = !message;
  element.classList.toggle("success", Boolean(message) && !isError);
}

function updateAccountDetails(user = currentUser) {
  const name = user?.displayName?.trim() || user?.email || "";
  document.getElementById("profile-name").textContent = name || "HealthBot";
  document.getElementById("profile-email").textContent = user?.email || text("profileFallback");
  document.getElementById("profile-avatar").textContent = name ? Array.from(name)[0].toUpperCase() : "H";
  document.getElementById("logout-button").hidden = !user;
  document.getElementById("dashboard-greeting").textContent = user
    ? text("dashboardGreeting").replace("{name}", name)
    : "";
}

function setAuthenticationAvailability(available, warningKey = "authSetupWarning") {
  authReady = available;
  authWarningKey = warningKey;
  document.querySelectorAll(".auth-form input, .auth-form button[type='submit']").forEach((control) => {
    control.disabled = !available;
  });
  document.getElementById("forgot-password-button").disabled = !available;
  ["login-setup-warning", "register-setup-warning"].forEach((elementId) => {
    const element = document.getElementById(elementId);
    element.textContent = text(authWarningKey);
    element.hidden = available;
  });
}

function authErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "authEmailInUse",
    "auth/invalid-email": "authInvalidEmail",
    "auth/weak-password": "authPasswordTooShort",
    "auth/invalid-credential": "authInvalidCredentials",
    "auth/wrong-password": "authInvalidCredentials",
    "auth/user-not-found": "authInvalidCredentials",
    "auth/user-disabled": "authInvalidCredentials",
    "auth/too-many-requests": "authTooManyRequests",
    "auth/network-request-failed": "authNetworkError",
    "auth/operation-not-allowed": "authOperationNotAllowed",
    "auth/invalid-api-key": "authUnavailable",
    "auth/app-not-authorized": "authUnavailable",
  };
  return text(messages[error?.code] || "authGenericError");
}

function handleAuthenticationState(user) {
  const nextUserId = user?.uid || null;
  const userChanged = currentUser?.uid !== nextUserId;
  if (userChanged) {
    if (isListening) recognition?.stop();
    stopSpeech();
    clearSymptomForm();
    activeConversationId = null;
    conversations = user ? loadConversations(user.uid) : [];
    wellnessFavorites = user ? loadWellnessFavorites(user.uid) : [];
  }

  currentUser = user;
  authResolved = true;
  appShell.classList.remove("auth-pending");
  appShell.classList.toggle("authenticated", Boolean(user));
  updateAccountDetails(user);
  applyLanguage();
  renderMessages();
  renderSidebarHistory();
  renderHistory();

  if (!authInitialized || userChanged) {
    const requestedPage = location.hash.slice(1);
    const authenticatedPages = ["home", "chat", "history", "about", "symptom-checker"];
    const initialPage = authenticatedPages.includes(requestedPage) ? requestedPage : "home";
    const targetPage = user
      ? authInitialized
        ? "home"
        : initialPage
      : !authInitialized && requestedPage === "register"
        ? "register"
        : "login";
    navigate(targetPage);
  }
  authInitialized = true;
}

function handleAuthenticationStateError(error) {
  console.error("Firebase authentication state failed:", error?.code || "unknown");
  currentUser = null;
  conversations = [];
  wellnessFavorites = [];
  activeConversationId = null;
  authResolved = true;
  appShell.classList.remove("auth-pending", "authenticated");
  setAuthenticationAvailability(false, "authUnavailable");
  applyLanguage();
  renderMessages();
  renderSidebarHistory();
  renderHistory();
  navigate("login");
  authInitialized = true;
  showAuthMessage("login-message", text("authNetworkError"));
}

function initializeFirebaseAuthentication() {
  const config = window.HEALTHBOT_FIREBASE_CONFIG;
  const hasPublicConfig =
    config &&
    ["apiKey", "authDomain", "projectId", "appId"].every(
      (key) => typeof config[key] === "string" && config[key].trim() && !config[key].includes("YOUR_"),
    );
  if (!hasPublicConfig) {
    authResolved = true;
    appShell.classList.remove("auth-pending", "authenticated");
    setAuthenticationAvailability(false);
    applyLanguage();
    navigate("login");
    authInitialized = true;
    return;
  }
  if (!window.firebase?.auth) {
    authResolved = true;
    appShell.classList.remove("auth-pending", "authenticated");
    setAuthenticationAvailability(false, "authUnavailable");
    applyLanguage();
    navigate("login");
    authInitialized = true;
    return;
  }

  try {
    const app = window.firebase.apps.length
      ? window.firebase.app()
      : window.firebase.initializeApp(config);
    firebaseAuth = app.auth();
    setAuthenticationAvailability(true);
    firebaseAuth.onAuthStateChanged(handleAuthenticationState, handleAuthenticationStateError);
  } catch (error) {
    console.error("Unable to initialize Firebase Authentication:", error?.code || "unknown");
    authResolved = true;
    appShell.classList.remove("auth-pending", "authenticated");
    setAuthenticationAvailability(false, "authUnavailable");
    applyLanguage();
    navigate("login");
    authInitialized = true;
  }
}

function updateVoiceSupportHint() {
  const messages = [];
  if (!SpeechRecognitionApi) messages.push(text("voiceUnsupported"));
  if (!speechSynthesisApi || typeof SpeechSynthesisUtterance === "undefined") {
    messages.push(text("playbackUnsupported"));
  }
  voiceSupportHint.hidden = messages.length === 0;
  voiceSupportHint.textContent = messages.join(" ");
}

function updateSymptomVoiceSupportHint() {
  symptomVoiceSupportHint.hidden = Boolean(SpeechRecognitionApi);
  symptomVoiceSupportHint.textContent = SpeechRecognitionApi ? "" : text("voiceUnsupported");
}

function saveLanguagePreference() {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, selectedLanguage);
  } catch (error) {
    console.error("Unable to save the language preference:", error);
    showToast(text("storageError"), true);
  }
}

function updateThemeToggle() {
  const isDarkMode = selectedTheme === "dark";
  const label = text(isDarkMode ? "switchToLightMode" : "switchToDarkMode");
  document.documentElement.dataset.theme = selectedTheme;
  themeToggle.setAttribute("aria-pressed", String(isDarkMode));
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
  document.querySelector('meta[name="theme-color"]').content = isDarkMode ? "#101b29" : "#f3f8f8";
}

function saveThemePreference() {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);
  } catch (error) {
    console.error("Unable to save the theme preference:", error);
    showToast(text("themeSaveError"), true);
  }
}

function applyLanguage() {
  const pageTitles = {
    home: text("pageHome"),
    chat: text("pageChat"),
    history: text("pageHistory"),
    about: text("pageAbout"),
    "symptom-checker": text("pageSymptomChecker"),
    login: text("pageLogin"),
    register: text("pageRegister"),
  };
  document.documentElement.lang = selectedLanguage;
  document.getElementById("page-title").textContent =
    pageTitles[document.querySelector(".page-view.active")?.dataset.view] || pageTitles.home;
  document.getElementById("home-eyebrow").textContent = text("homeEyebrow");
  document.getElementById("home-heading-first").textContent = text("homeHeadingFirst");
  document.getElementById("home-heading-second").textContent = text("homeHeadingSecond");
  document.getElementById("home-description").textContent = text("homeDescription");
  document.getElementById("home-note-top-title").textContent = text("homeNoteTopTitle");
  document.getElementById("home-note-top-copy").textContent = text("homeNoteTopCopy");
  document.getElementById("home-note-bottom-title").textContent = text("homeNoteBottomTitle");
  document.getElementById("home-note-bottom-copy").textContent = text("homeNoteBottomCopy");
  document.getElementById("home-cta-label").textContent = text("homeCta");
  document.getElementById("home-trust").textContent = text("homeTrust");
  document.getElementById("home-section-kicker").textContent = text("homeSectionKicker");
  document.getElementById("home-section-heading").textContent = text("homeSectionHeading");
  document.getElementById("home-see-all-label").textContent = text("homeSeeAll");
  document.getElementById("home-reminder-heading").textContent = text("homeReminderHeading");
  document.getElementById("home-reminder-copy").textContent = text("homeReminderCopy");
  document.getElementById("home-reminder-link").textContent = text("homeReminderLink");
  document.getElementById("auth-loading-screen").textContent = text("authConnecting");
  document.getElementById("login-kicker").textContent = text("loginKicker");
  document.getElementById("register-kicker").textContent = text("registerKicker");
  document.getElementById("login-heading").textContent = text("loginHeading");
  document.getElementById("login-description").textContent = text("loginDescription");
  document.getElementById("register-heading").textContent = text("registerHeading");
  document.getElementById("register-description").textContent = text("registerDescription");
  document.getElementById("login-email-label").textContent = text("emailAddressLabel");
  document.getElementById("login-password-label").textContent = text("passwordLabel");
  document.getElementById("register-name-label").textContent = text("fullNameLabel");
  document.getElementById("register-email-label").textContent = text("emailAddressLabel");
  document.getElementById("register-password-label").textContent = text("passwordLabel");
  document.getElementById("register-confirm-password-label").textContent = text("confirmPasswordLabel");
  document.getElementById("login-submit").textContent = text("loginButton");
  document.getElementById("register-submit").textContent = text("registerButton");
  document.getElementById("forgot-password-button").textContent = text("forgotPassword");
  document.getElementById("login-switch-prompt").textContent = text("noAccount");
  document.getElementById("login-switch-link").textContent = text("registerLink");
  document.getElementById("register-switch-prompt").textContent = text("haveAccount");
  document.getElementById("register-switch-link").textContent = text("loginLink");
  document.getElementById("login-privacy-note").textContent = text("privacyNote");
  document.getElementById("logout-button").title = text("logout");
  document.getElementById("logout-button").setAttribute("aria-label", text("logout"));
  updateAccountDetails(currentUser);
  ["login-setup-warning", "register-setup-warning"].forEach((elementId) => {
    const warning = document.getElementById(elementId);
    warning.textContent = text(authWarningKey);
    warning.hidden = authReady;
  });
  document.getElementById("new-chat-button").querySelector(".new-chat-label").textContent = text("newChat");
  document.getElementById("nav-home").textContent = text("navHome");
  document.getElementById("nav-chat").textContent = text("navChat");
  document.getElementById("nav-history").textContent = text("navHistory");
  document.getElementById("nav-about").textContent = text("navAbout");
  document.getElementById("nav-symptom-checker").textContent = text("navSymptomChecker");
  document.getElementById("about-kicker").textContent = text("aboutKicker");
  document.getElementById("about-heading-first").textContent = text("aboutHeadingFirst");
  document.getElementById("about-heading-second").textContent = text("aboutHeadingSecond");
  document.getElementById("about-description").textContent = text("aboutDescription");
  document.getElementById("about-project-heading").textContent = text("aboutProjectHeading");
  document.getElementById("about-project-copy").textContent = text("aboutProjectCopy");
  document.getElementById("about-access-heading").textContent = text("aboutAccessHeading");
  document.getElementById("about-access-copy").textContent = text("aboutAccessCopy");
  document.getElementById("about-safety-heading").textContent = text("aboutSafetyHeading");
  document.getElementById("about-safety-copy").textContent = text("aboutSafetyCopy");
  document.getElementById("emergency-heading").textContent = text("emergencyHeading");
  document.getElementById("emergency-copy").textContent = text("emergencyCopy");
  document.getElementById("emergency-number-label").textContent = text("emergencyNumberLabel");
  document.getElementById("emergency-call-label").textContent = text("emergencyCall");
  document.getElementById("emergency-call-button").setAttribute("aria-label", text("emergencyCallAria"));
  document.getElementById("about-footer-disclaimer").textContent = text("aboutFooterDisclaimer");
  document.getElementById("sidebar-history-title").textContent = text("recentChats");
  document.getElementById("sidebar-clear-all").textContent = text("clearAllHistory");
  document.getElementById("sidebar-clear-all").setAttribute("aria-label", text("clearAllHistory"));
  document.getElementById("sidebar-clear-all").title = text("clearAllHistory");
  document.getElementById("chat-title").textContent = text("chatTitle");
  document.getElementById("chat-subtitle").textContent = text("chatSubtitle");
  document.getElementById("chat-language-label").textContent = text("language");
  languageSelector.setAttribute("aria-label", text("language"));
  languageSelector.value = selectedLanguage;
  updateThemeToggle();
  document.getElementById("clear-button-label").textContent = text("clearChat");
  document.getElementById("chat-notice-text").textContent = text("chatNotice");
  document.getElementById("symptom-page-heading").textContent = text("pageSymptomChecker");
  document.getElementById("symptom-page-kicker").textContent = text("symptomPageKicker");
  document.getElementById("symptom-intro").textContent = text("symptomIntro");
  document.getElementById("common-symptoms-label").textContent = text("commonSymptomsLabel");
  SYMPTOM_OPTIONS.forEach(({ id, translationKey }) => {
    document.getElementById(`symptom-option-${id}`).textContent = text(translationKey);
  });
  document.getElementById("symptom-description-label").textContent = text("symptomDescriptionLabel");
  symptomDescription.placeholder = text("symptomDescriptionPlaceholder");
  document.getElementById("symptom-description-hint").textContent = text("symptomDescriptionHint");
  document.getElementById("symptom-duration-label").textContent = text("durationLabel");
  document.getElementById("duration-prompt").textContent = text("durationPrompt");
  SYMPTOM_DURATIONS.forEach(({ id, translationKey }) => {
    document.getElementById(`duration-${id.replaceAll("_", "-")}`).textContent = text(translationKey);
  });
  document.getElementById("symptom-microphone-label").textContent = text("symptomMicrophone");
  document.getElementById("symptom-analyze-label").textContent = text("symptomAnalyze");
  document.getElementById("symptom-clear-button").textContent = text("symptomClear");
  document.getElementById("symptom-safety-heading").textContent = text("symptomSafetyHeading");
  document.getElementById("symptom-safety-copy").textContent = text("symptomSafetyCopy");
  document.getElementById("symptom-emergency-heading").textContent = text("symptomEmergencyHeading");
  document.getElementById("symptom-safety-note").textContent = text("symptomSafetyNote");
  document.getElementById("symptom-result-title").textContent = text("symptomResultTitle");
  document.getElementById("symptom-provided-label").textContent = text("symptomProvided");
  document.getElementById("symptom-possible-heading").textContent = text("symptomPossibleExplanations");
  document.getElementById("symptom-wellness-heading").textContent = text("symptomWellnessGuidance");
  document.getElementById("symptom-professional-heading").textContent = text("symptomProfessionalCare");
  document.getElementById("symptom-urgent-heading").textContent = text("symptomUrgentCare");
  document.getElementById("symptom-result-disclaimer").textContent = text("symptomDisclaimer");
  document.getElementById("symptom-follow-up-label").textContent = text("symptomFollowUp");
  document.getElementById("symptom-download-button").textContent = text("symptomDownloadResult");
  document.getElementById("symptom-save-button").textContent =
    symptomAssessmentState?.savedConversationId ? text("symptomSavedResult") : text("symptomSaveResult");
  document.getElementById("symptom-save-button").disabled = Boolean(symptomAssessmentState?.savedConversationId);
  symptomReadButton.setAttribute("aria-label", text("symptomReadAloud"));
  symptomReadButton.title = text("symptomReadAloud");
  symptomMicrophoneButton.setAttribute(
    "aria-label",
    isListening && activeRecognitionButton === symptomMicrophoneButton ? text("stopRecording") : text("symptomMicrophone"),
  );
  symptomMicrophoneButton.title =
    isListening && activeRecognitionButton === symptomMicrophoneButton ? text("stopRecording") : text("symptomMicrophone");
  messageInput.placeholder = text("inputPlaceholder");
  messageInput.setAttribute("aria-label", text("inputLabel"));
  sendButton.querySelector("span").textContent = text("send");
  sendButton.setAttribute("aria-label", text("send"));
  document.getElementById("composer-hint").textContent = text("composerHint");
  document.getElementById("history-heading").textContent = text("pageHistory");
  document.getElementById("history-description").textContent = text("historyDescription");
  document.getElementById("history-empty-title").textContent = text("historyEmptyTitle");
  document.getElementById("history-empty-description").textContent = text("historyEmptyDescription");
  document.getElementById("history-start-label").textContent = text("startConversation");
  document.getElementById("history-clear-all").textContent = text("clearAllHistory");
  document.getElementById("sidebar-history-search").placeholder = text("searchConversations");
  document.getElementById("sidebar-history-search").setAttribute("aria-label", text("searchConversations"));
  document.getElementById("history-search-input").placeholder = text("searchConversations");
  document.getElementById("history-search-input").setAttribute("aria-label", text("searchConversations"));
  document.getElementById("download-button").title = text("downloadTitle");
  document.getElementById("download-button").setAttribute("aria-label", text("downloadTitle"));
  document.getElementById("download-txt-label").textContent = text("downloadTxt");
  document.getElementById("download-pdf-label").textContent = text("downloadPdf");
  voiceOutputToggle.querySelector("span").textContent = voiceOutputMuted ? text("muted") : text("voiceOn");
  voiceOutputToggle.classList.toggle("muted", voiceOutputMuted);
  voiceOutputToggle.setAttribute("aria-pressed", String(voiceOutputMuted));
  voiceOutputToggle.setAttribute("aria-label", voiceOutputMuted ? text("unmuteOutput") : text("muteOutput"));
  voiceOutputToggle.title = voiceOutputMuted ? text("unmuteOutput") : text("muteOutput");
  microphoneButton.querySelector(".microphone-label").textContent = isListening
    ? text("stopRecording")
    : text("speak");
  microphoneButton.setAttribute(
    "aria-label",
    isListening ? text("stopRecording") : text("speak"),
  );
  microphoneButton.title = isListening ? text("stopRecording") : text("speak");
  updateMicrophoneButton(microphoneButton);
  updateMicrophoneButton(symptomMicrophoneButton);
  if (!SpeechRecognitionApi) {
    symptomMicrophoneButton.title = text("voiceUnsupported");
    symptomMicrophoneButton.setAttribute("aria-label", text("voiceUnsupported"));
  }

  document.querySelectorAll(".suggestion-card").forEach((card, index) => {
    const suggestion = text("suggestions")[index];
    if (!suggestion) return;
    card.dataset.question = suggestion.question;
    card.querySelector("strong").textContent = suggestion.title;
    card.querySelector("small").textContent = suggestion.question;
  });
  document.querySelectorAll("#quick-prompts [data-question]").forEach((button, index) => {
    const suggestion = text("suggestions")[index];
    if (!suggestion) return;
    button.dataset.question = suggestion.question;
    button.textContent = text("quickSuggestions")[index];
  });
  updateVoiceSupportHint();
  updateSymptomVoiceSupportHint();
  if (document.getElementById("typing-indicator")) {
    updateSpeechButtonAvailability();
  } else {
    renderMessages();
  }
  renderSidebarHistory();
  renderHistory();
  renderWellnessDashboard();
}

function loadConversations(userId) {
  if (!userId) return [];
  try {
    const userStorageKey = `${STORAGE_KEY}.${encodeURIComponent(userId)}`;
    const saved = JSON.parse(localStorage.getItem(userStorageKey) || "[]");
    return Array.isArray(saved)
      ? saved
          .filter(
            (item) =>
              item &&
              typeof item.id === "string" &&
              Array.isArray(item.messages) &&
              item.messages.every(
                (message) =>
                  message &&
                  ["user", "assistant"].includes(message.role) &&
                  typeof message.content === "string",
              ),
          )
          .map((item) => {
            const firstUserMessage = item.messages.find((message) => message.role === "user");
            const fallbackTime = new Date().toISOString();
            const createdAt =
              typeof item.createdAt === "string" && Number.isFinite(Date.parse(item.createdAt))
                ? item.createdAt
                : fallbackTime;
            const updatedAt =
              typeof item.updatedAt === "string" && Number.isFinite(Date.parse(item.updatedAt))
                ? item.updatedAt
                : createdAt;
            return {
              id: item.id,
              title:
                typeof item.title === "string" && item.title.trim()
                  ? item.title
                  : firstUserMessage
                    ? getConversationTitle(firstUserMessage.content)
                    : TRANSLATIONS.en.newChat,
              createdAt,
              updatedAt,
              language: Object.hasOwn(LANGUAGE_SETTINGS, item.language) ? item.language : selectedLanguage,
              messages: item.messages,
            };
          })
      : [];
  } catch (error) {
    console.error("Unable to read saved conversations:", error);
    return [];
  }
}

function persistConversations() {
  if (!currentUser?.uid) return;
  try {
    const userStorageKey = `${STORAGE_KEY}.${encodeURIComponent(currentUser.uid)}`;
    localStorage.setItem(userStorageKey, JSON.stringify(conversations));
    renderSidebarHistory();
    renderHistory();
  } catch (error) {
    console.error("Unable to save conversations:", error);
    showToast(text("storageError"), true);
  }
}

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function getWellnessDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatWellnessDate(dateKey, language = selectedLanguage) {
  const date = new Date(`${dateKey}T12:00:00`);
  const dateLocale = LANGUAGE_SETTINGS[language]?.dateLocale || LANGUAGE_SETTINGS[selectedLanguage].dateLocale;
  return new Intl.DateTimeFormat(dateLocale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function loadWellnessFavorites(userId) {
  if (!userId) return [];
  try {
    const saved = JSON.parse(
      localStorage.getItem(`${WELLNESS_STORAGE_KEY}.${encodeURIComponent(userId)}`) || "[]",
    );
    if (
      !Array.isArray(saved) ||
      saved.some(
        (tip) =>
          !tip ||
          typeof tip.id !== "string" ||
          typeof tip.title !== "string" ||
          typeof tip.explanation !== "string" ||
          typeof tip.category !== "string" ||
          typeof tip.language !== "string",
      )
    ) {
      throw new TypeError("Saved wellness favorites have an invalid format.");
    }
    return saved;
  } catch (error) {
    console.error("Unable to load health tip favorites:", error);
    showToast(WELLNESS_COPY[selectedLanguage].storageError, true);
    return [];
  }
}

function persistWellnessFavorites(favorites) {
  if (!currentUser?.uid) return false;
  try {
    localStorage.setItem(
      `${WELLNESS_STORAGE_KEY}.${encodeURIComponent(currentUser.uid)}`,
      JSON.stringify(favorites),
    );
    return true;
  } catch (error) {
    console.error("Unable to save health tip favorites:", error);
    showToast(WELLNESS_COPY[selectedLanguage].storageError, true);
    return false;
  }
}

function getDailyWellnessTip(date = new Date()) {
  const tips = WELLNESS_TIPS[selectedLanguage];
  const dayNumber = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  const tip = tips[dayNumber % tips.length];
  return { ...tip, date: getWellnessDateKey(date), language: selectedLanguage };
}

function isWellnessFavorite(tipId) {
  return wellnessFavorites.some((tip) => tip.id === tipId);
}

function updateWellnessFavoriteButton(button, tip) {
  const isFavorite = isWellnessFavorite(tip.id);
  const label = WELLNESS_COPY[selectedLanguage][isFavorite ? "removeFavorite" : "saveFavorite"];
  button.textContent = isFavorite ? "♥" : "♡";
  button.title = label;
  button.setAttribute("aria-label", label);
  button.setAttribute("aria-pressed", String(isFavorite));
}

function toggleWellnessFavorite(tip) {
  const isFavorite = isWellnessFavorite(tip.id);
  const nextFavorites = isFavorite
    ? wellnessFavorites.filter((favorite) => favorite.id !== tip.id)
    : [
        ...wellnessFavorites,
        {
          ...tip,
          date: tip.date || getWellnessDateKey(),
          language: tip.language || selectedLanguage,
        },
      ];
  if (!persistWellnessFavorites(nextFavorites)) return;
  wellnessFavorites = nextFavorites;
  renderWellnessDashboard();
  showToast(
    WELLNESS_COPY[selectedLanguage][isFavorite ? "favoriteRemoved" : "favoriteAdded"],
  );
}

function createWellnessTipCard(tip, isSavedView = false) {
  const copy = WELLNESS_COPY[selectedLanguage];
  const article = document.createElement("article");
  article.className = "wellness-tip-item";

  const icon = document.createElement("span");
  icon.className = "wellness-tip-item-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = tip.icon || "✳";

  const content = document.createElement("div");
  content.className = "wellness-tip-item-content";
  const meta = document.createElement("div");
  meta.className = "wellness-tip-item-meta";
  const category = document.createElement("span");
  category.className = "wellness-category-tag";
  category.textContent = copy.categories[tip.category] || copy.categories.general;
  meta.append(category);
  if (tip.date) {
    const date = document.createElement("time");
    date.dateTime = tip.date;
    date.textContent = formatWellnessDate(tip.date, tip.language || selectedLanguage);
    meta.append(date);
  }

  const heading = document.createElement("h4");
  heading.textContent = tip.title;
  const explanation = document.createElement("p");
  explanation.textContent = tip.explanation;
  content.append(meta, heading, explanation);

  const favoriteButton = document.createElement("button");
  favoriteButton.className = "wellness-item-favorite";
  favoriteButton.type = "button";
  updateWellnessFavoriteButton(favoriteButton, tip);
  if (isSavedView) {
    favoriteButton.textContent = "×";
    favoriteButton.title = copy.removeFavorite;
    favoriteButton.setAttribute("aria-label", copy.removeFavorite);
  }
  favoriteButton.addEventListener("click", () => toggleWellnessFavorite(tip));
  article.append(icon, content, favoriteButton);
  return article;
}

function renderWellnessTipList() {
  const container = document.getElementById("wellness-tip-list");
  const copy = WELLNESS_COPY[selectedLanguage];
  const tips = WELLNESS_TIPS[selectedLanguage].filter(
    (tip) => tip.category === selectedWellnessCategory,
  );
  document.querySelectorAll("[data-wellness-category]").forEach((button) => {
    const active = button.dataset.wellnessCategory === selectedWellnessCategory;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  container.replaceChildren();
  if (!tips.length) {
    const empty = document.createElement("p");
    empty.className = "wellness-empty-state";
    empty.textContent = copy.tipsEmpty;
    container.append(empty);
    return;
  }
  tips.forEach((tip) => container.append(createWellnessTipCard(tip)));
}

function renderWellnessFavorites() {
  const container = document.getElementById("wellness-favorites-list");
  const copy = WELLNESS_COPY[selectedLanguage];
  container.replaceChildren();
  if (!wellnessFavorites.length) {
    const empty = document.createElement("p");
    empty.className = "wellness-empty-state";
    empty.textContent = copy.favoritesEmpty;
    container.append(empty);
    return;
  }
  wellnessFavorites.forEach((favorite) => {
    const localizedTip = WELLNESS_TIPS[selectedLanguage].find((tip) => tip.id === favorite.id);
    const tip = localizedTip
      ? { ...localizedTip, date: favorite.date, language: selectedLanguage }
      : favorite;
    container.append(createWellnessTipCard(tip, true));
  });
}

function setWellnessStatus(state = "") {
  const copy = WELLNESS_COPY[selectedLanguage];
  wellnessStatus.dataset.state = state;
  wellnessStatus.textContent =
    state === "loading"
      ? copy.generating
      : state === "success"
        ? copy.generatedSuccess
        : state === "error"
          ? copy.generateFailed
          : "";
}

function renderWellnessDashboard() {
  const copy = WELLNESS_COPY[selectedLanguage];
  document.getElementById("wellness-kicker").textContent = copy.kicker;
  document.getElementById("wellness-heading").textContent = copy.heading;
  document.getElementById("wellness-intro").textContent = copy.intro;
  document.getElementById("wellness-generate-label").textContent =
    isGeneratingHealthTip ? copy.generating : copy.generate;
  wellnessGenerateButton.disabled = isGeneratingHealthTip;
  document.getElementById("wellness-daily-label").textContent = copy.dailyLabel;
  document.getElementById("wellness-topics-kicker").textContent = copy.topicsKicker;
  document.getElementById("wellness-tips-heading").textContent = copy.topicsHeading;
  document.getElementById("wellness-saved-kicker").textContent = copy.savedKicker;
  document.getElementById("wellness-favorites-heading").textContent = copy.favoritesHeading;
  document.getElementById("wellness-shortcut-grid").setAttribute("aria-label", copy.shortcutGroup);
  document.getElementById("wellness-category-filters").setAttribute("aria-label", copy.topicsHeading);
  const shortcutIds = ["daily", "lifestyle", "nutrition", "sleep", "activity", "mental"];
  copy.shortcuts.forEach((shortcut, index) => {
    document.getElementById(`wellness-shortcut-${shortcutIds[index]}-title`).textContent = shortcut.title;
    document.getElementById(`wellness-shortcut-${shortcutIds[index]}-copy`).textContent =
      shortcut.description;
  });
  ["general", "nutrition", "sleep", "fitness", "hygiene"].forEach((category) => {
    document.getElementById(`wellness-filter-${category}`).textContent = copy.categories[category];
  });

  const dailyTip = getDailyWellnessTip();
  document.getElementById("wellness-daily-date").textContent = formatWellnessDate(dailyTip.date);
  document.getElementById("wellness-daily-date").dateTime = dailyTip.date;
  document.getElementById("wellness-daily-title").textContent = dailyTip.title;
  document.getElementById("wellness-daily-explanation").textContent = dailyTip.explanation;
  updateWellnessFavoriteButton(document.getElementById("wellness-daily-favorite"), dailyTip);

  const generatedCard = document.getElementById("generated-health-tip");
  generatedCard.hidden = !generatedHealthTip;
  if (generatedHealthTip) {
    document.getElementById("wellness-generated-label").textContent = copy.generatedLabel;
    document.getElementById("wellness-generated-date").textContent =
      formatWellnessDate(generatedHealthTip.date, generatedHealthTip.language);
    document.getElementById("wellness-generated-date").dateTime = generatedHealthTip.date;
    document.getElementById("wellness-generated-title").textContent = generatedHealthTip.title;
    document.getElementById("wellness-generated-explanation").textContent =
      generatedHealthTip.explanation;
    updateWellnessFavoriteButton(
      document.getElementById("wellness-generated-favorite"),
      generatedHealthTip,
    );
  }
  setWellnessStatus(wellnessStatus.dataset.state);
  renderWellnessTipList();
  renderWellnessFavorites();
}

function setWellnessCategory(category) {
  if (!Object.hasOwn(WELLNESS_COPY[selectedLanguage].categories, category)) return;
  selectedWellnessCategory = category;
  renderWellnessTipList();
}

async function generateHealthTip() {
  if (isGeneratingHealthTip) return;
  const requestId = ++wellnessRequestId;
  const category = selectedWellnessCategory;
  const language = selectedLanguage;
  isGeneratingHealthTip = true;
  setWellnessStatus("loading");
  wellnessGenerateButton.disabled = true;
  wellnessGenerateButton.querySelector("#wellness-generate-label").textContent =
    WELLNESS_COPY[selectedLanguage].generating;

  try {
    const response = await fetch("/api/health-tip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category, language }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Health tip request failed.");
    if (
      typeof result.tip?.title !== "string" ||
      !result.tip.title.trim() ||
      typeof result.tip?.explanation !== "string" ||
      !result.tip.explanation.trim()
    ) {
      throw new Error("Health tip response was incomplete.");
    }

    generatedHealthTip = {
      id: `ai-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      category,
      icon: "✦",
      title: result.tip.title.trim(),
      explanation: result.tip.explanation.trim(),
      date: getWellnessDateKey(),
      language,
    };
    setWellnessStatus("success");
    renderWellnessDashboard();
  } catch (error) {
    console.error("Unable to generate a health tip:", error.message);
    setWellnessStatus("error");
  } finally {
    if (requestId === wellnessRequestId) {
      isGeneratingHealthTip = false;
      wellnessGenerateButton.disabled = false;
      wellnessGenerateButton.querySelector("#wellness-generate-label").textContent =
        WELLNESS_COPY[selectedLanguage].generate;
    }
  }
}

function handleWellnessShortcut(event) {
  const shortcut = event.currentTarget.dataset.wellnessShortcut;
  if (shortcut === "daily") {
    document.getElementById("daily-health-tip").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  setWellnessCategory(shortcut);
  document.getElementById("wellness-tip-list").scrollIntoView({ behavior: "smooth", block: "start" });
}

function getCurrentConversation() {
  return conversations.find((item) => item.id === activeConversationId) || null;
}

function makeConversation() {
  const conversation = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: text("newChat"),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    language: selectedLanguage,
    messages: [],
  };
  conversations.unshift(conversation);
  activeConversationId = conversation.id;
  persistConversations();
  renderMessages();
  return conversation;
}

function startNewConversation() {
  if (isListening) recognition?.stop();
  stopSpeech();
  activeConversationId = null;
  renderSidebarHistory();
  renderMessages();
  navigate("chat");
  messageInput.focus();
}

function navigate(page) {
  if (!authResolved) return;
  let validPage = views.some((view) => view.dataset.view === page) ? page : "home";
  if (currentUser && ["login", "register"].includes(validPage)) validPage = "home";
  if (!currentUser && !["login", "register"].includes(validPage)) validPage = "login";
  const voiceInputPage = activeRecognitionButton === symptomMicrophoneButton ? "symptom-checker" : "chat";
  if (isListening && validPage !== voiceInputPage) recognition?.stop();
  views.forEach((view) => view.classList.toggle("active", view.dataset.view === validPage));
  navLinks.forEach((link) => link.classList.toggle("active", link.dataset.page === validPage));
  document.getElementById("page-title").textContent =
    {
      home: text("pageHome"),
      chat: text("pageChat"),
      history: text("pageHistory"),
      about: text("pageAbout"),
      "symptom-checker": text("pageSymptomChecker"),
      login: text("pageLogin"),
      register: text("pageRegister"),
    }[validPage];
  history.replaceState(null, "", `#${validPage}`);
  if (validPage === "history") renderHistory();
  closeMobileMenu();
  if (validPage === "chat") scrollMessagesToBottom();
}

function addParagraphs(container, text) {
  const appendInlineFormatting = (element, value) => {
    value.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).forEach((part) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        const strong = document.createElement("strong");
        strong.textContent = part.slice(2, -2);
        element.append(strong);
      } else if (part.startsWith("*") && part.endsWith("*")) {
        const emphasis = document.createElement("em");
        emphasis.textContent = part.slice(1, -1);
        element.append(emphasis);
      } else {
        element.append(document.createTextNode(part));
      }
    });
  };

  text.split(/\n\s*\n/).filter(Boolean).forEach((part) => {
    const lines = part.split("\n");
    let index = 0;
    while (index < lines.length) {
      const heading = lines[index].match(/^#{1,4}\s+(.+)$/);
      if (heading) {
        const element = document.createElement("h3");
        appendInlineFormatting(element, heading[1]);
        container.append(element);
        index += 1;
        continue;
      }

      const listItem = lines[index].match(/^\s*(?:[-*]\s+|\d+[.)]\s+)(.+)$/);
      if (listItem) {
        const ordered = /^\s*\d+[.)]\s+/.test(lines[index]);
        const list = document.createElement(ordered ? "ol" : "ul");
        while (index < lines.length) {
          const itemMatch = lines[index].match(/^\s*(?:[-*]\s+|\d+[.)]\s+)(.+)$/);
          if (!itemMatch || ordered !== /^\s*\d+[.)]\s+/.test(lines[index])) break;
          const item = document.createElement("li");
          appendInlineFormatting(item, itemMatch[1]);
          list.append(item);
          index += 1;
        }
        container.append(list);
        continue;
      }

      const paragraph = document.createElement("p");
      while (index < lines.length && !/^#{1,4}\s+/.test(lines[index]) &&
        !/^\s*(?:[-*]\s+|\d+[.)]\s+)/.test(lines[index])) {
        if (paragraph.childNodes.length) paragraph.append(document.createElement("br"));
        appendInlineFormatting(paragraph, lines[index]);
        index += 1;
      }
      container.append(paragraph);
    }
  });
}

function formatMessageTime(timestamp) {
  const date = new Date(timestamp);
  if (!Number.isFinite(date.getTime())) return "";
  return new Intl.DateTimeFormat(LANGUAGE_SETTINGS[selectedLanguage].dateLocale, {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function updateMessageTimestamp(row, timestamp) {
  const time = row.querySelector(".message-meta span");
  if (!time) return;
  time.textContent = formatMessageTime(timestamp);
  time.setAttribute("aria-label", text("dateTimeLabel"));
  time.title = new Date(timestamp).toLocaleString(LANGUAGE_SETTINGS[selectedLanguage].dateLocale);
}

function renderMessages() {
  const conversation = getCurrentConversation();
  messageList.replaceChildren();

  const messages = conversation?.messages || [];
  if (!messages.length) {
    const welcome = document.createElement("div");
    welcome.className = "welcome-message";
    welcome.innerHTML = '<div class="assistant-avatar">✳</div><div class="message-content"><div class="message-meta"><strong>HealthBot</strong><span>Just now</span><button class="speech-button" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/></svg></button></div><div class="message-bubble assistant-bubble"></div></div>';
    const speechButton = welcome.querySelector(".speech-button");
    speechButton.setAttribute("aria-label", text("readWelcome"));
    speechButton.title = text("readWelcome");
    addParagraphs(welcome.querySelector(".message-bubble"), text("welcome"));
    updateMessageTimestamp(welcome, new Date().toISOString());
    messageList.append(welcome);
    updateSpeechButtonAvailability();
    return;
  }

  messages.forEach((message) => {
    const row = document.createElement("div");
    row.className = `message-row ${message.role}`;
    if (message.role === "assistant") {
      row.innerHTML = '<div class="assistant-avatar">✳</div><div class="message-content"><div class="message-meta"><strong>HealthBot</strong><span>Just now</span><button class="speech-button" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/></svg></button></div><div class="message-bubble assistant-bubble"></div></div>';
      const speechButton = row.querySelector(".speech-button");
      speechButton.setAttribute("aria-label", text("readResponse"));
      speechButton.title = text("readResponse");
      addParagraphs(row.querySelector(".message-bubble"), message.content);
      updateMessageTimestamp(row, message.createdAt || conversation.updatedAt || conversation.createdAt);
    } else {
      const content = document.createElement("div");
      content.className = "message-content";
      const meta = document.createElement("div");
      meta.className = "message-meta";
      const author = document.createElement("strong");
      author.textContent = text("you");
      const time = document.createElement("span");
      meta.append(author, time);
      const bubble = document.createElement("div");
      bubble.className = "message-bubble user-bubble";
      bubble.textContent = message.content;
      content.append(meta, bubble);
      row.append(content);
      updateMessageTimestamp(row, message.createdAt || conversation.updatedAt || conversation.createdAt);
    }
    messageList.append(row);
  });
  updateSpeechButtonAvailability();
  scrollMessagesToBottom();
}

function scrollMessagesToBottom() {
  requestAnimationFrame(() => {
    messageList.scrollTop = messageList.scrollHeight;
  });
}

function showTypingIndicator() {
  const row = document.createElement("div");
  row.className = "message-row assistant";
  row.id = "typing-indicator";
  row.setAttribute("role", "status");
  row.setAttribute("aria-live", "polite");
  row.setAttribute("aria-atomic", "true");
  row.innerHTML = `<div class="assistant-avatar" aria-hidden="true">✳</div><div class="message-content"><div class="message-meta"><strong>HealthBot</strong><span>${text("thinking")}</span></div><div class="message-bubble typing-dots" aria-hidden="true"><i></i><i></i><i></i></div></div>`;
  messageList.append(row);
  scrollMessagesToBottom();
}

function removeTypingIndicator() {
  document.getElementById("typing-indicator")?.remove();
}

function getConversationTitle(text) {
  return text.length > 58 ? `${text.slice(0, 55).trimEnd()}…` : text;
}

async function sendMessage(messageText) {
  const content = messageText.trim();
  if (!content || sendButton.disabled) return;
  if (isListening) {
    showToast(text("stopBeforeSend"));
    return;
  }

  stopSpeech();
  const conversation = getCurrentConversation() || makeConversation();
  conversation.messages.push({ role: "user", content, createdAt: new Date().toISOString() });
  if (conversation.messages.filter((message) => message.role === "user").length === 1) {
    conversation.title = getConversationTitle(content);
  }
  conversation.updatedAt = new Date().toISOString();
  persistConversations();
  messageInput.value = "";
  resizeInput(messageInput);
  renderMessages();
  sendButton.disabled = true;
  showTypingIndicator();
  setVoiceStatus(text("processing"), "processing");
  let requestFailed = false;
  let localizedFailure = "";

  try {
    const response = await fetch("https://healthbot-6hbm.onrender.com/api/chat", { {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: conversation.messages.slice(-20).map(({ role, content }) => ({ role, content })),
        language: selectedLanguage,
      }),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok) {
      localizedFailure =
        response.status === 503
          ? text("serverNotConfigured")
          : response.status === 400
            ? text("invalidRequest")
            : text("apiFailure");
      throw new Error(localizedFailure);
    }
    if (typeof result?.answer !== "string" || !result.answer.trim()) {
      localizedFailure = text("emptyResponse");
      throw new Error(localizedFailure);
    }
    if (activeConversationId !== conversation.id) return;

    conversation.messages.push({ role: "assistant", content: result.answer, createdAt: new Date().toISOString() });
    conversation.updatedAt = new Date().toISOString();
    persistConversations();
    renderMessages();
  } catch (error) {
    if (activeConversationId === conversation.id) {
      const errorMessage = localizedFailure || text("networkError");
      showToast(errorMessage, true);
      setVoiceStatus(text("processingError"), "error");
      requestFailed = true;
    }
  } finally {
    removeTypingIndicator();
    sendButton.disabled = false;
    if (!requestFailed) setVoiceStatus("");
    messageInput.focus();
  }
}

function symptomText(state, key) {
  return (TRANSLATIONS[state.language] || TRANSLATIONS.en)[key];
}

function symptomSummary(state) {
  const selected = state.symptoms
    .map((id) => SYMPTOM_OPTIONS.find((option) => option.id === id))
    .filter(Boolean)
    .map((option) => symptomText(state, option.translationKey));
  const details = [];
  if (state.description) details.push(state.description);
  if (selected.length) details.push(`${symptomText(state, "commonSymptomsLabel")}: ${selected.join(", ")}`);
  return details.join("\n");
}

function symptomDurationLabel(state) {
  const option = SYMPTOM_DURATIONS.find((item) => item.id === state.duration);
  return option ? symptomText(state, option.translationKey) : "";
}

function buildSymptomTranscript(state) {
  const labels = (key) => symptomText(state, key);
  const assessment = state.assessment;
  return [
    `HealthBot — ${labels("symptomResultTitle")}`,
    "",
    `${labels("symptomProvided")}:`,
    symptomSummary(state),
    `${labels("durationLabel")}: ${symptomDurationLabel(state)}`,
    "",
    `${labels("symptomPossibleExplanations")}:`,
    ...assessment.possibleExplanations.map((item) => `- ${item}`),
    "",
    `${labels("symptomWellnessGuidance")}:`,
    ...assessment.wellnessGuidance.map((item) => `- ${item}`),
    "",
    `${labels("symptomProfessionalCare")}:`,
    ...assessment.professionalCare.map((item) => `- ${item}`),
    "",
    `${labels("symptomUrgentCare")}:`,
    assessment.urgentCareGuidance,
    "",
    labels("symptomSafetyNote"),
    labels("symptomDisclaimer"),
  ].join("\n");
}

function renderSymptomList(elementId, items) {
  const list = document.getElementById(elementId);
  list.replaceChildren();
  items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    list.append(listItem);
  });
}

function isValidSymptomAssessment(assessment) {
  return (
    assessment &&
    Array.isArray(assessment.possibleExplanations) &&
    assessment.possibleExplanations.every((item) => typeof item === "string" && item.trim()) &&
    Array.isArray(assessment.wellnessGuidance) &&
    assessment.wellnessGuidance.every((item) => typeof item === "string" && item.trim()) &&
    Array.isArray(assessment.professionalCare) &&
    assessment.professionalCare.every((item) => typeof item === "string" && item.trim()) &&
    typeof assessment.urgentCareGuidance === "string" &&
    assessment.urgentCareGuidance.trim()
  );
}

function renderSymptomAssessment(state) {
  document.getElementById("symptom-summary").textContent = symptomSummary(state);
  document.getElementById("symptom-duration-summary").textContent =
    `${symptomText(state, "durationLabel")} ${symptomDurationLabel(state)}`;
  renderSymptomList("symptom-possible-list", state.assessment.possibleExplanations);
  renderSymptomList("symptom-wellness-list", state.assessment.wellnessGuidance);
  renderSymptomList("symptom-professional-list", state.assessment.professionalCare);
  document.getElementById("symptom-urgent-guidance").textContent = state.assessment.urgentCareGuidance;
  symptomResult.hidden = false;
  document.getElementById("symptom-save-button").disabled = Boolean(state.savedConversationId);
  document.getElementById("symptom-save-button").textContent = state.savedConversationId
    ? text("symptomSavedResult")
    : text("symptomSaveResult");
  updateSpeechButtonAvailability();
}

async function analyzeSymptoms(event) {
  event.preventDefault();
  document.getElementById("symptom-form-error").hidden = true;
  if (isListening) {
    showToast(text("symptomStopBeforeAnalyze"));
    return;
  }

  const description = symptomDescription.value.trim();
  const symptoms = symptomCheckboxes.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);
  const duration = symptomDuration.value;
  if (!description && symptoms.length === 0) {
    const error = document.getElementById("symptom-form-error");
    error.textContent = text("symptomNeedInput");
    error.hidden = false;
    symptomDescription.focus();
    return;
  }
  if (!duration) {
    const error = document.getElementById("symptom-form-error");
    error.textContent = text("symptomNeedDuration");
    error.hidden = false;
    symptomDuration.focus();
    return;
  }

  const requestId = ++symptomRequestId;
  const requestLanguage = selectedLanguage;
  const analyzeButton = document.getElementById("symptom-analyze-button");
  analyzeButton.disabled = true;
  symptomResult.hidden = true;
  symptomProcessingStatus.textContent = text("symptomProcessing");
  symptomProcessingStatus.dataset.state = "processing";
  symptomAssessmentState = null;
  try {
    const response = await fetch("/api/symptom-check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description, symptoms, duration, language: requestLanguage }),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok) {
      const errorMessage =
        response.status === 503
          ? text("serverNotConfigured")
          : response.status === 400
            ? text("invalidRequest")
            : text("apiFailure");
      throw new Error(errorMessage);
    }
    if (!isValidSymptomAssessment(result?.assessment)) {
      throw new Error(text("symptomResultInvalid"));
    }
    if (requestId !== symptomRequestId) return;

    symptomAssessmentState = {
      description,
      symptoms,
      duration,
      language: requestLanguage,
      assessment: result.assessment,
      createdAt: new Date().toISOString(),
      savedConversationId: null,
    };
    renderSymptomAssessment(symptomAssessmentState);
    symptomResult.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    if (requestId === symptomRequestId) {
      showToast(error.message || text("networkError"), true);
    }
  } finally {
    if (requestId === symptomRequestId) {
      analyzeButton.disabled = false;
      symptomProcessingStatus.textContent = "";
      symptomProcessingStatus.dataset.state = "";
    }
  }
}

function clearSymptomForm() {
  symptomRequestId += 1;
  if (isListening && activeRecognitionButton === symptomMicrophoneButton) recognition?.stop();
  if (activeSpeechButton === symptomReadButton) stopSpeech();
  symptomDescription.value = "";
  symptomDescription.style.height = "";
  symptomCheckboxes.forEach((checkbox) => {
    checkbox.checked = false;
  });
  symptomDuration.value = "";
  symptomAssessmentState = null;
  symptomResult.hidden = true;
  document.getElementById("symptom-form-error").hidden = true;
  symptomProcessingStatus.textContent = "";
  document.getElementById("symptom-summary").textContent = "";
  document.getElementById("symptom-duration-summary").textContent = "";
  document.getElementById("symptom-urgent-guidance").textContent = "";
  ["symptom-possible-list", "symptom-wellness-list", "symptom-professional-list"].forEach((id) => {
    document.getElementById(id).replaceChildren();
  });
  const analyzeButton = document.getElementById("symptom-analyze-button");
  analyzeButton.disabled = false;
  setVoiceStatus("", "", symptomVoiceStatus);
}

function symptomHistoryUserMessage(state) {
  return [
    symptomText(state, "symptomConversationPrefix"),
    `${symptomText(state, "symptomProvided")}: ${symptomSummary(state)}`,
    `${symptomText(state, "durationLabel")} ${symptomDurationLabel(state)}`,
  ].join("\n");
}

function saveSymptomAssessmentToHistory() {
  if (!symptomAssessmentState) return null;
  if (symptomAssessmentState.savedConversationId) {
    const savedConversation = conversations.find((item) => item.id === symptomAssessmentState.savedConversationId);
    if (savedConversation) return savedConversation;
    symptomAssessmentState.savedConversationId = null;
  }

  const state = symptomAssessmentState;
  const selectedNames = state.symptoms
    .map((id) => SYMPTOM_OPTIONS.find((option) => option.id === id))
    .filter(Boolean)
    .map((option) => symptomText(state, option.translationKey));
  const titleDetail = selectedNames[0] || state.description.slice(0, 40);
  const conversation = makeConversation();
  conversation.title = symptomText(state, "symptomConversationTitle").replace("{symptoms}", titleDetail);
  conversation.createdAt = state.createdAt;
  conversation.updatedAt = new Date().toISOString();
  conversation.language = state.language;
  conversation.messages = [
    { role: "user", content: symptomHistoryUserMessage(state) },
    { role: "assistant", content: buildSymptomTranscript(state) },
  ];
  state.savedConversationId = conversation.id;
  persistConversations();
  renderMessages();
  document.getElementById("symptom-save-button").disabled = true;
  document.getElementById("symptom-save-button").textContent = text("symptomSavedResult");
  showToast(text("symptomSavedResult"));
  return conversation;
}

function continueSymptomConversation() {
  const conversation = saveSymptomAssessmentToHistory();
  if (!conversation) return;
  selectedLanguage = conversation.language;
  saveLanguagePreference();
  applyLanguage();
  activeConversationId = conversation.id;
  renderMessages();
  navigate("chat");
  setVoiceStatus("");
  messageInput.focus();
}

function downloadSymptomAssessment() {
  if (!symptomAssessmentState) return;
  const state = symptomAssessmentState;
  const locale = LANGUAGE_SETTINGS[state.language].dateLocale;
  const savedAt = new Date(state.createdAt).toLocaleString(locale);
  const contents = `\uFEFFHealthBot — Your Healthcare Assistant\n${symptomText(state, "savedOn")}: ${savedAt}\n\n${buildSymptomTranscript(state)}`;
  const filename = `healthbot-symptom-check-${state.createdAt.slice(0, 10)}.txt`;
  triggerDownload(new Blob([contents], { type: "text/plain;charset=utf-8" }), filename);
  showToast(text("symptomDownloaded"));
}

function setVoiceStatus(message, state = "", statusTarget = voiceStatus) {
  clearTimeout(voiceStatusTimer);
  statusTarget.textContent = message;
  statusTarget.dataset.state = state;
  if (state === "error") {
    voiceStatusTimer = setTimeout(() => setVoiceStatus("", "", statusTarget), 5000);
  }
}

function updateMicrophoneButton(button = activeRecognitionButton) {
  const idleLabel = button === symptomMicrophoneButton ? text("symptomMicrophone") : text("speak");
  const label = isListening && button === activeRecognitionButton ? text("stopRecording") : idleLabel;
  button.classList.toggle("listening", isListening && button === activeRecognitionButton);
  button.setAttribute("aria-pressed", String(isListening && button === activeRecognitionButton));
  button.setAttribute(
    "aria-label",
    label,
  );
  button.title = label;
  button.querySelector(".microphone-label").textContent = label;
}

function recognitionErrorMessage(code) {
  return TRANSLATIONS[selectedLanguage].voiceErrors[code] || text("voiceGenericError");
}

function startVoiceRecognition(targetInput = messageInput, statusTarget = voiceStatus, button = microphoneButton) {
  if (!SpeechRecognitionApi) {
    showToast(text("voiceUnsupported"), true);
    return;
  }
  if (!window.isSecureContext && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
    showToast(text("secureContext"), true);
    return;
  }
  if (isListening) {
    recognition?.stop();
    return;
  }

  activeRecognitionButton = button;
  recognition = new SpeechRecognitionApi();
  recognition.lang = LANGUAGE_SETTINGS[selectedLanguage].recognitionLocale;
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognitionBaseText =
  typeof targetInput?.value === "string"
    ? targetInput.value.trim()
    : "";
  recognizedFinalText = "";
  recognitionErrorCode = "";

  recognition.onstart = () => {
    isListening = true;
    updateMicrophoneButton(button);
    setVoiceStatus(
      targetInput === symptomDescription ? text("symptomListening") : text("listening"),
      "listening",
      statusTarget,
    );
  };
  recognition.onresult = (event) => {
    let interimText = "";
    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      const transcript = event.results[index][0].transcript.trim();
      if (event.results[index].isFinal) {
        recognizedFinalText = `${recognizedFinalText} ${transcript}`.trim();
      } else {
        interimText = `${interimText} ${transcript}`.trim();
      }
    }
    targetInput.value = [recognitionBaseText, recognizedFinalText, interimText]
      .filter(Boolean)
      .join(" ");
    resizeInput(targetInput);
  };
  recognition.onerror = (event) => {
    recognitionErrorCode = event.error;
    const message = recognitionErrorMessage(event.error);
    showToast(message, true);
    setVoiceStatus(message, "error", statusTarget);
  };
  recognition.onend = () => {
    isListening = false;
    updateMicrophoneButton(button);
    if (!recognitionErrorCode && targetInput.value.trim()) {
      setVoiceStatus(text("voiceReady"), "", statusTarget);
    } else if (!recognitionErrorCode) {
      setVoiceStatus("", "", statusTarget);
    }
    recognition = null;
  };

  try {
    recognition.start();
  } catch (error) {
    recognition = null;
    isListening = false;
    updateMicrophoneButton(button);
    console.error("Unable to start speech recognition:", error);
    showToast(text("voiceGenericError"), true);
  }
}

function stopSpeech() {
  speechRunId += 1;
  if (speechSynthesisApi?.speaking || speechSynthesisApi?.pending) {
    speechSynthesisApi.cancel();
  }
  activeSpeechButton?.classList.remove("speaking");
  activeSpeechButton = null;
  updateSpeechButtonAvailability();
  if (voiceStatus.dataset.state === "speaking") setVoiceStatus("");
  if (symptomSpeechStatus.dataset.state === "speaking") setVoiceStatus("", "", symptomSpeechStatus);
}

function matchingSpeechVoice(voices, language) {
  const normalizedLanguage = language.toLowerCase();

  const exactVoices = voices.filter(
    (voice) =>
      typeof voice.lang === "string" &&
      voice.lang.toLowerCase() === normalizedLanguage,
  );

  const sameLanguageVoices = voices.filter(
    (voice) =>
      typeof voice.lang === "string" &&
      voice.lang.toLowerCase().split("-")[0] ===
        normalizedLanguage.split("-")[0],
  );

  const availableVoices = exactVoices.length
    ? exactVoices
    : sameLanguageVoices;

  // Prefer a female English voice when available
  if (normalizedLanguage.startsWith("en")) {
    const femaleVoiceNames =
      /zira|aria|jenny|sara|samantha|victoria|ava|emma|michelle|female/i;

    const femaleVoices = availableVoices.filter((voice) =>
      femaleVoiceNames.test(voice.name),
    );

    if (femaleVoices.length) {
      return femaleVoices.sort(
        (first, second) =>
          Number(second.localService) - Number(first.localService),
      )[0];
    }
  }

  // Keep the existing voice selection for other languages
  return availableVoices.sort(
    (first, second) =>
      Number(second.localService) - Number(first.localService),
  )[0];
}
function findSpeechVoice(language) {
  const availableVoice = matchingSpeechVoice(speechSynthesisApi.getVoices(), language);
  if (availableVoice) return Promise.resolve(availableVoice);

  return new Promise((resolve) => {
    let timeoutId;
    let finished = false;
    const finish = (voice) => {
      if (finished) return;
      finished = true;
      clearTimeout(timeoutId);
      speechSynthesisApi.removeEventListener("voiceschanged", checkVoices);
      resolve(voice);
    };
    const checkVoices = () => {
      const voice = matchingSpeechVoice(speechSynthesisApi.getVoices(), language);
      if (voice) finish(voice);
    };

    speechSynthesisApi.addEventListener("voiceschanged", checkVoices);
    timeoutId = setTimeout(() => finish(null), 5000);
    checkVoices();
  });
}

function speakMessage(button) {
  const speechText = button.closest(".message-content")?.querySelector(".message-bubble")?.innerText.trim();
  if (speechText) speakText(speechText, button, languageSelector.value);
}

async function speakText(speechText, button, preferredLanguage = selectedLanguage) {
  if (!speechSynthesisApi || typeof SpeechSynthesisUtterance === "undefined") {
    showToast(text("playbackUnsupported"), true);
    return;
  }
  if (voiceOutputMuted) {
    showToast(text("mutedPlayback"));
    return;
  }
  if (activeSpeechButton === button && speechSynthesisApi.speaking) {
    stopSpeech();
    return;
  }

  if (!speechText) return;

  stopSpeech();
  const runId = speechRunId;
  const language = LANGUAGE_SETTINGS[preferredLanguage].speechLocale;
  const statusTarget = button.closest("#symptom-result") ? symptomSpeechStatus : voiceStatus;
  const voice = await findSpeechVoice(language);
  if (runId !== speechRunId) return;
  if (!voice) {
    showToast(text("speechVoiceUnavailable"), true);
    return;
  }

  const utterance = new SpeechSynthesisUtterance(speechText);
  utterance.lang = language;
  utterance.rate = 0.96;
  utterance.pitch = 1;
  utterance.voice = voice;

  activeSpeechButton = button;
  button.classList.add("speaking");
  button.setAttribute("aria-label", text("stopSpeaking"));
  button.setAttribute("title", text("stopSpeaking"));
  utterance.onstart = () => {
    if (runId === speechRunId) setVoiceStatus(text("speaking"), "speaking", statusTarget);
  };
  utterance.onend = () => {
    if (runId !== speechRunId) return;
    stopSpeech();
  };
  utterance.onerror = (event) => {
    if (runId !== speechRunId || event.error === "canceled" || event.error === "interrupted") return;
    stopSpeech();
    showToast(text("speechError"), true);
  };
  speechSynthesisApi.speak(utterance);
}

function updateSpeechButtonAvailability() {
  const unavailable = !speechSynthesisApi || typeof SpeechSynthesisUtterance === "undefined";
  document.querySelectorAll("#message-list .speech-button, #symptom-result .speech-button").forEach((button) => {
    button.disabled = unavailable;
    const active = button === activeSpeechButton;
    const welcome = Boolean(button.closest(".welcome-message"));
    const symptomResultButton = button === symptomReadButton;
    const label = active
      ? text("stopSpeaking")
      : welcome
        ? text("readWelcome")
        : symptomResultButton
          ? text("symptomReadAloud")
        : text("readResponse");
    button.setAttribute("aria-label", label);
    button.title = unavailable ? text("playbackUnsupported") : label;
  });
}

function setupVoiceControls() {
  if (!SpeechRecognitionApi) {
    microphoneButton.disabled = true;
    microphoneButton.title = text("voiceUnsupported");
    symptomMicrophoneButton.disabled = true;
    symptomMicrophoneButton.title = text("voiceUnsupported");
  }
  if (!speechSynthesisApi || typeof SpeechSynthesisUtterance === "undefined") {
    voiceOutputToggle.disabled = true;
    voiceOutputToggle.title = text("playbackUnsupported");
  }
  updateVoiceSupportHint();

  microphoneButton.addEventListener("click", () => {
  startVoiceRecognition(messageInput, voiceStatus, microphoneButton);
});
  voiceOutputToggle.addEventListener("click", () => {
    voiceOutputMuted = !voiceOutputMuted;
    voiceOutputToggle.classList.toggle("muted", voiceOutputMuted);
    voiceOutputToggle.setAttribute("aria-pressed", String(voiceOutputMuted));
    voiceOutputToggle.setAttribute(
      "aria-label",
      voiceOutputMuted ? text("unmuteOutput") : text("muteOutput"),
    );
    voiceOutputToggle.title = voiceOutputMuted ? text("unmuteOutput") : text("muteOutput");
    voiceOutputToggle.querySelector("span").textContent = voiceOutputMuted
      ? text("muted")
      : text("voiceOn");
    if (voiceOutputMuted) stopSpeech();
  });
  messageList.addEventListener("click", (event) => {
    const button = event.target.closest(".speech-button");
    if (button && !button.disabled) speakMessage(button);
  });
  symptomReadButton.addEventListener("click", () => {
    if (!symptomAssessmentState || symptomReadButton.disabled) return;
    speakText(
      buildSymptomTranscript(symptomAssessmentState),
      symptomReadButton,
      symptomAssessmentState.language,
    );
  });
  updateSpeechButtonAvailability();
}

function renderHistory() {
  const list = document.getElementById("history-list");
  const empty = document.getElementById("history-empty");
  const visibleConversations = getVisibleConversations();
  empty.hidden = conversations.length > 0;
  document.getElementById("history-count").textContent = text("conversationCount").replace(
    "{count}",
    String(visibleConversations.length),
  );
  document.getElementById("history-clear-all").disabled = conversations.length === 0;
  renderConversationGroups(list, visibleConversations, false);
  if (conversations.length > 0 && visibleConversations.length === 0) {
    appendHistoryEmptyMessage(list);
  }
}

function renderSidebarHistory() {
  const list = document.getElementById("sidebar-conversation-list");
  if (!list) return;
  const visibleConversations = getVisibleConversations();
  document.getElementById("sidebar-clear-all").disabled = conversations.length === 0;
  renderConversationGroups(list, visibleConversations, true);
  if (visibleConversations.length === 0) {
    appendHistoryEmptyMessage(list);
  }
}

function getVisibleConversations() {
  const query = historySearchQuery.trim().toLowerCase();
  return [...conversations]
    .filter((conversation) => {
      if (!query) return true;
      const searchableText = [
        conversation.title,
        ...conversation.messages.map((message) => message.content),
      ]
        .join(" ")
        .toLowerCase();
      return searchableText.includes(query);
    })
    .sort((first, second) => new Date(second.updatedAt) - new Date(first.updatedAt));
}

function appendHistoryEmptyMessage(container) {
  const message = document.createElement("p");
  message.className = "history-list-empty";
  message.textContent = conversations.length ? text("noSearchResults") : text("historyEmptyTitle");
  container.append(message);
}

function renderConversationGroups(container, items, compact) {
  container.replaceChildren();
  const today = [];
  const older = [];
  items.forEach((conversation) => {
    (isToday(conversation.updatedAt) ? today : older).push(conversation);
  });
  [
    { title: text("today"), conversations: today },
    { title: text("older"), conversations: older },
  ].forEach((group) => {
    if (!group.conversations.length) return;
    const section = document.createElement("section");
    section.className = "history-group";
    const heading = document.createElement("h2");
    heading.className = "history-group-heading";
    heading.textContent = group.title;
    section.append(heading);
    group.conversations.forEach((conversation) => {
      section.append(createConversationRow(conversation, compact));
    });
    container.append(section);
  });
}

function createConversationRow(conversation, compact) {
  const item = document.createElement("article");
  item.className = `history-item${conversation.id === activeConversationId ? " selected" : ""}`;
  const openButton = document.createElement("button");
  openButton.className = "history-open";
  openButton.type = "button";
  openButton.dataset.conversationId = conversation.id;
  openButton.setAttribute("aria-current", conversation.id === activeConversationId ? "true" : "false");

  const icon = document.createElement("span");
  icon.className = "history-item-icon";
  icon.textContent = "✳";
  const copy = document.createElement("span");
  copy.className = "history-item-copy";
  const title = document.createElement("strong");
  title.textContent = conversation.title;
  const preview = document.createElement("p");
  preview.textContent = conversation.messages.at(-1)?.content || text("noConversation");
  const time = document.createElement("time");
  time.dateTime = conversation.updatedAt;
  time.textContent = formatDateTime(conversation.updatedAt);
  copy.append(title, preview, time);
  openButton.append(icon, copy);

  const actions = document.createElement("div");
  actions.className = "history-item-actions";
  [
    { action: "rename", label: text("rename"), icon: "✎" },
    { action: "delete", label: text("delete"), icon: "×" },
  ].forEach(({ action, label, icon: actionIcon }) => {
    const button = document.createElement("button");
    button.className = `history-action ${action}`;
    button.type = "button";
    button.dataset.conversationAction = action;
    button.dataset.conversationId = conversation.id;
    button.title = `${label}: ${conversation.title}`;
    button.setAttribute("aria-label", `${label}: ${conversation.title}`);
    button.textContent = compact ? actionIcon : label;
    actions.append(button);
  });
  item.append(openButton, actions);
  return item;
}

function isToday(value) {
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toDateString() === new Date().toDateString();
}

function formatDateTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(LANGUAGE_SETTINGS[selectedLanguage].dateLocale, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function openConversation(conversationId) {
  const conversation = conversations.find((item) => item.id === conversationId);
  if (!conversation) return;
  if (isListening) recognition?.stop();
  stopSpeech();
  activeConversationId = conversation.id;
  selectedLanguage = Object.hasOwn(LANGUAGE_SETTINGS, conversation.language)
    ? conversation.language
    : selectedLanguage;
  saveLanguagePreference();
  applyLanguage();
  renderMessages();
  navigate("chat");
  messageInput.focus();
}

function renameConversation(conversationId) {
  const conversation = conversations.find((item) => item.id === conversationId);
  if (!conversation) return;
  const title = window.prompt(text("renamePrompt"), conversation.title);
  if (title === null) return;
  const normalizedTitle = title.trim().slice(0, 100);
  if (!normalizedTitle) {
    showToast(text("renameEmpty"), true);
    return;
  }
  conversation.title = normalizedTitle;
  conversation.updatedAt = new Date().toISOString();
  persistConversations();
  showToast(text("conversationRenamed"));
}

function deleteConversation(conversationId) {
  const conversation = conversations.find((item) => item.id === conversationId);
  if (!conversation) return;
  const confirmation = text("confirmDelete").replace("{title}", conversation.title);
  if (!window.confirm(confirmation)) return;
  if (conversation.id === activeConversationId) {
    if (isListening) recognition?.stop();
    stopSpeech();
    activeConversationId = null;
    renderMessages();
  }
  conversations = conversations.filter((item) => item.id !== conversationId);
  persistConversations();
  showToast(text("conversationDeleted"));
}

function clearAllHistory() {
  if (!conversations.length) return;
  if (!window.confirm(text("confirmClearAll"))) return;
  if (isListening) recognition?.stop();
  stopSpeech();
  conversations = [];
  activeConversationId = null;
  historySearchQuery = "";
  document.getElementById("sidebar-history-search").value = "";
  document.getElementById("history-search-input").value = "";
  renderMessages();
  persistConversations();
  showToast(text("historyCleared"));
}

function handleHistoryListClick(event) {
  const actionButton = event.target.closest("[data-conversation-action]");
  if (actionButton) {
    const { conversationAction, conversationId } = actionButton.dataset;
    if (conversationAction === "rename") renameConversation(conversationId);
    if (conversationAction === "delete") deleteConversation(conversationId);
    return;
  }
  const openButton = event.target.closest(".history-open");
  if (openButton) openConversation(openButton.dataset.conversationId);
}

function clearCurrentConversation() {
  const conversation = getCurrentConversation();
  if (!conversation) {
    showToast(text("alreadyEmpty"));
    return;
  }
  if (!window.confirm(text("clearConfirm"))) return;
  stopSpeech();
  conversations = conversations.filter((item) => item.id !== conversation.id);
  activeConversationId = null;
  persistConversations();
  renderMessages();
  showToast(text("cleared"));
}

function downloadFilename(conversation, extension) {
  const safeTitle = conversation.title
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
  return `healthbot-${safeTitle || "conversation"}.${extension}`;
}

function triggerDownload(file, filename) {
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function languageDisplayName(language) {
  return {
    en: "English",
    kn: "ಕನ್ನಡ (Kannada)",
    hi: "हिन्दी (Hindi)",
  }[language] || "English";
}

function buildTextTranscript(conversation) {
  const labels = TRANSLATIONS[conversation.language] || TRANSLATIONS.en;
  const dateLocale = LANGUAGE_SETTINGS[conversation.language]?.dateLocale || "en-US";
  return [
    "HealthBot — Your Healthcare Assistant",
    `${labels.conversationLabel}: ${conversation.title}`,
    `${labels.dateTimeLabel}: ${new Date(conversation.updatedAt).toLocaleString(dateLocale)}`,
    `${labels.languageLabel}: ${languageDisplayName(conversation.language)}`,
    "------------------------------------------------------------",
    "",
    ...conversation.messages.flatMap((message) => [
      `${message.role === "user" ? labels.you : "HealthBot"}:`,
      message.content,
      "",
    ]),
    labels.transcriptReminder,
  ].join("\n");
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

async function loadPdfFont(language) {
  const font = PDF_FONT_PATHS[language];
  if (!font) return null;
  if (!pdfFontPromises.has(language)) {
    const fontPromise = fetch(font.path)
      .then((response) => {
        if (!response.ok) throw new Error(`Font request failed: ${response.status}`);
        return response.arrayBuffer();
      })
      .then(arrayBufferToBase64)
      .catch((error) => {
        pdfFontPromises.delete(language);
        console.error("Unable to load the PDF font:", error);
        throw new Error("pdf-font-load");
      });
    pdfFontPromises.set(language, fontPromise);
  }
  return pdfFontPromises.get(language);
}

async function createConversationPdf(conversation) {
  const JsPdf = window.jspdf?.jsPDF;
  if (typeof JsPdf !== "function") throw new Error("pdf-library-unavailable");

  const font = PDF_FONT_PATHS[conversation.language];
  const fontData = await loadPdfFont(conversation.language);
  const doc = new JsPdf({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
  const fontFamily = font ? font.familyName : "helvetica";
  if (font && fontData) {
    doc.addFileToVFS(font.fileName, fontData);
    doc.addFont(font.fileName, fontFamily, "normal");
  }
  doc.setFont(fontFamily, "normal");
  doc.setProperties({
    title: `HealthBot - ${conversation.title}`,
    author: "HealthBot",
    subject: "HealthBot conversation transcript",
    creator: "HealthBot",
  });

  const labels = TRANSLATIONS[conversation.language] || TRANSLATIONS.en;
  const dateLocale = LANGUAGE_SETTINGS[conversation.language]?.dateLocale || "en-US";
  const languageName = languageDisplayName(conversation.language);
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const textWidth = pageWidth - margin * 2;
  const footerY = pageHeight - 14;
  let cursorY = 0;

  function drawLogo() {
    doc.setFillColor(232, 245, 239);
    doc.roundedRect(margin, 13, 13, 13, 2.5, 2.5, "F");
    doc.setDrawColor(85, 160, 123);
    doc.setLineWidth(1.2);
    doc.line(margin + 6.5, 16, margin + 6.5, 23);
    doc.line(margin + 3, 19.5, margin + 10, 19.5);
  }

  function drawContinuationHeader() {
    drawLogo();
    doc.setFont(fontFamily, "normal");
    doc.setTextColor(45, 70, 82);
    doc.setFontSize(12);
    doc.text("HealthBot", margin + 18, 19);
    doc.setFontSize(9);
    doc.setTextColor(105, 127, 137);
    doc.text(conversation.title, margin + 18, 24);
    doc.setDrawColor(220, 232, 234);
    doc.line(margin, 32, pageWidth - margin, 32);
    cursorY = 42;
  }

  function drawFirstPageHeader() {
    drawLogo();
    doc.setFont(fontFamily, "normal");
    doc.setTextColor(45, 70, 82);
    doc.setFontSize(15);
    doc.text("HealthBot", margin + 18, 19);
    doc.setFontSize(9);
    doc.setTextColor(105, 127, 137);
    doc.text("Your Healthcare Assistant", margin + 18, 24);
    cursorY = 40;
    doc.setFontSize(17);
    doc.setTextColor(39, 68, 87);
    const titleLines = doc.splitTextToSize(conversation.title, textWidth);
    titleLines.forEach((line) => {
      doc.text(line, margin, cursorY);
      cursorY += 8;
    });
    doc.setFontSize(9);
    doc.setTextColor(103, 124, 134);
    doc.text(
      `${labels.dateTimeLabel}: ${new Date(conversation.updatedAt).toLocaleString(dateLocale)}`,
      margin,
      cursorY + 1,
    );
    doc.text(`${labels.languageLabel}: ${languageName}`, margin, cursorY + 7);
    cursorY += 15;
    doc.setDrawColor(220, 232, 234);
    doc.line(margin, cursorY, pageWidth - margin, cursorY);
    cursorY += 9;
  }

  function addPageIfNeeded(height) {
    if (cursorY + height <= footerY - 5) return;
    doc.addPage();
    drawContinuationHeader();
  }

  function addBodyLine(line) {
    addPageIfNeeded(6);
    doc.setFont(fontFamily, "normal");
    doc.setFontSize(10);
    doc.setTextColor(62, 82, 91);
    doc.text(line, margin + 2, cursorY);
    cursorY += 5.2;
  }

  drawFirstPageHeader();
  conversation.messages.forEach((message) => {
    addPageIfNeeded(14);
    doc.setFont(fontFamily, "normal");
    doc.setFontSize(10);
    const roleColor = message.role === "user" ? [61, 132, 170] : [83, 155, 121];
    doc.setTextColor(...roleColor);
    doc.text(message.role === "user" ? labels.you : "HealthBot", margin, cursorY);
    cursorY += 6;

    message.content.split(/\r?\n/).forEach((paragraph) => {
      if (!paragraph) {
        cursorY += 3;
        return;
      }
      doc.setFont(fontFamily, "normal");
      doc.setFontSize(10);
      doc.splitTextToSize(paragraph, textWidth - 2).forEach(addBodyLine);
    });

    cursorY += 3;
    addPageIfNeeded(2);
    doc.setDrawColor(232, 239, 241);
    doc.line(margin, cursorY, pageWidth - margin, cursorY);
    cursorY += 6;
  });

  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page += 1) {
    doc.setPage(page);
    doc.setDrawColor(225, 234, 237);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
    doc.setFont(fontFamily, "normal");
    doc.setFontSize(8);
    doc.setTextColor(133, 151, 158);
    doc.text(
      labels.pageLabel.replace("{page}", String(page)).replace("{total}", String(totalPages)),
      pageWidth - margin,
      pageHeight - 7,
      { align: "right" },
    );
  }

  return doc.output("blob");
}

function closeDownloadMenu() {
  downloadMenu.hidden = true;
  downloadButton.setAttribute("aria-expanded", "false");
}

async function downloadConversation(format) {
  closeDownloadMenu();
  const conversation = getCurrentConversation();
  if (!conversation || conversation.messages.length === 0) {
    showToast(text("downloadEmpty"));
    return;
  }
  try {
    if (format === "txt") {
      const transcript = `\uFEFF${buildTextTranscript(conversation)}`;
      triggerDownload(
        new Blob([transcript], { type: "text/plain;charset=utf-8" }),
        downloadFilename(conversation, "txt"),
      );
      showToast(text("downloadedTxt"));
      return;
    }
    if (format === "pdf") {
      const pdf = await createConversationPdf(conversation);
      triggerDownload(pdf, downloadFilename(conversation, "pdf"));
      showToast(text("downloadedPdf"));
      return;
    }
    throw new Error(`Unknown conversation format: ${format}`);
  } catch (error) {
    console.error("Unable to download the current conversation:", error);
    showToast(
      error.message === "pdf-font-load" ? text("pdfFontFailed") : text("downloadFailed"),
      true,
    );
  }
}

function validateEmailInput(input) {
  const email = input.value.trim();
  if (!email) return text("authEmailRequired");
  if (!input.validity.valid) return text("authInvalidEmail");
  return "";
}

async function submitLogin(event) {
  event.preventDefault();
  const emailInput = document.getElementById("login-email");
  const passwordInput = document.getElementById("login-password");
  const submitButton = document.getElementById("login-submit");
  showAuthMessage("login-message", "");

  const emailError = validateEmailInput(emailInput);
  if (emailError) {
    showAuthMessage("login-message", emailError);
    emailInput.focus();
    return;
  }
  if (!passwordInput.value) {
    showAuthMessage("login-message", text("authPasswordRequired"));
    passwordInput.focus();
    return;
  }
  if (!authReady || !firebaseAuth) {
    showAuthMessage("login-message", text(authWarningKey));
    return;
  }

  submitButton.disabled = true;
  try {
    await firebaseAuth.signInWithEmailAndPassword(emailInput.value.trim(), passwordInput.value);
    passwordInput.value = "";
  } catch (error) {
    console.error("Firebase sign-in failed:", error?.code || "unknown");
    showAuthMessage("login-message", authErrorMessage(error));
  } finally {
    submitButton.disabled = !authReady;
  }
}

async function submitRegistration(event) {
  event.preventDefault();
  const nameInput = document.getElementById("register-name");
  const emailInput = document.getElementById("register-email");
  const passwordInput = document.getElementById("register-password");
  const confirmInput = document.getElementById("register-confirm-password");
  const submitButton = document.getElementById("register-submit");
  showAuthMessage("register-message", "");

  if (!nameInput.value.trim()) {
    showAuthMessage("register-message", text("authNameRequired"));
    nameInput.focus();
    return;
  }
  const emailError = validateEmailInput(emailInput);
  if (emailError) {
    showAuthMessage("register-message", emailError);
    emailInput.focus();
    return;
  }
  if (!passwordInput.value) {
    showAuthMessage("register-message", text("authPasswordRequired"));
    passwordInput.focus();
    return;
  }
  if (passwordInput.value.length < 6) {
    showAuthMessage("register-message", text("authPasswordTooShort"));
    passwordInput.focus();
    return;
  }
  if (passwordInput.value !== confirmInput.value) {
    showAuthMessage("register-message", text("authPasswordMismatch"));
    confirmInput.focus();
    return;
  }
  if (!authReady || !firebaseAuth) {
    showAuthMessage("register-message", text(authWarningKey));
    return;
  }

  submitButton.disabled = true;
  try {
    const credential = await firebaseAuth.createUserWithEmailAndPassword(
      emailInput.value.trim(),
      passwordInput.value,
    );
    try {
      await credential.user.updateProfile({ displayName: nameInput.value.trim().slice(0, 100) });
      currentUser = credential.user;
      updateAccountDetails(currentUser);
    } catch (error) {
      console.error("Firebase profile update failed:", error?.code || "unknown");
      showToast(text("authProfileUpdateFailed"), true);
    }
    passwordInput.value = "";
    confirmInput.value = "";
  } catch (error) {
    console.error("Firebase registration failed:", error?.code || "unknown");
    showAuthMessage("register-message", authErrorMessage(error));
  } finally {
    submitButton.disabled = !authReady;
  }
}

async function sendPasswordReset() {
  const emailInput = document.getElementById("login-email");
  const emailError = validateEmailInput(emailInput);
  showAuthMessage("login-message", "");
  if (emailError) {
    showAuthMessage("login-message", emailError);
    emailInput.focus();
    return;
  }
  if (!authReady || !firebaseAuth) {
    showAuthMessage("login-message", text(authWarningKey));
    return;
  }

  const resetButton = document.getElementById("forgot-password-button");
  resetButton.disabled = true;
  try {
    await firebaseAuth.sendPasswordResetEmail(emailInput.value.trim());
    showAuthMessage("login-message", text("authResetSent"), false);
  } catch (error) {
    console.error("Firebase password reset failed:", error?.code || "unknown");
    const message = error?.code === "auth/user-not-found"
      ? text("authResetSent")
      : authErrorMessage(error);
    showAuthMessage("login-message", message, error?.code !== "auth/user-not-found");
  } finally {
    resetButton.disabled = !authReady;
  }
}

function resizeInput(input = messageInput) {
  if (!input || !input.style) {
    return;
  }

  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
}

function closeMobileMenu() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("mobile-scrim").classList.remove("visible");
}

document.querySelectorAll("[data-page]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navigate(link.dataset.page);
  });
});

document.getElementById("login-form").addEventListener("submit", (event) => {
  void submitLogin(event);
});
document.getElementById("register-form").addEventListener("submit", (event) => {
  void submitRegistration(event);
});
symptomForm.addEventListener("submit", (event) => {
  void analyzeSymptoms(event);
});
symptomForm.addEventListener("reset", (event) => {
  event.preventDefault();
  clearSymptomForm();
});
symptomDescription.addEventListener("input", () => resizeInput(symptomDescription));
document.getElementById("symptom-follow-up-button").addEventListener("click", continueSymptomConversation);
document.getElementById("symptom-save-button").addEventListener("click", saveSymptomAssessmentToHistory);
document.getElementById("symptom-download-button").addEventListener("click", downloadSymptomAssessment);
document.getElementById("forgot-password-button").addEventListener("click", () => {
  void sendPasswordReset();
});
document.getElementById("logout-button").addEventListener("click", async () => {
  if (!firebaseAuth) return;
  try {
    await firebaseAuth.signOut();
  } catch (error) {
    console.error("Firebase sign-out failed:", error?.code || "unknown");
    showToast(text("authLogoutFailed"), true);
  }
});

document.getElementById("new-chat-button").addEventListener("click", startNewConversation);
document.getElementById("hero-chat-button").addEventListener("click", startNewConversation);
document.getElementById("history-start-button").addEventListener("click", startNewConversation);
document.getElementById("see-all-button").addEventListener("click", () => {
  startNewConversation();
  messageInput.focus();
});
document.getElementById("clear-button").addEventListener("click", clearCurrentConversation);
downloadButton.addEventListener("click", () => {
  downloadMenu.hidden = !downloadMenu.hidden;
  downloadButton.setAttribute("aria-expanded", String(!downloadMenu.hidden));
});
downloadMenu.addEventListener("click", (event) => {
  const option = event.target.closest("[data-download-format]");
  if (option) void downloadConversation(option.dataset.downloadFormat);
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".download-control")) closeDownloadMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !downloadMenu.hidden) {
    closeDownloadMenu();
    downloadButton.focus();
    return;
  }
  if (downloadMenu.hidden || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
  const options = [...downloadMenu.querySelectorAll("[data-download-format]")];
  const focusedIndex = options.indexOf(document.activeElement);
  const offset = event.key === "ArrowDown" ? 1 : -1;
  const nextIndex = (focusedIndex + offset + options.length) % options.length;
  event.preventDefault();
  options[nextIndex].focus();
});
document.getElementById("sidebar-conversation-list").addEventListener("click", handleHistoryListClick);
document.getElementById("history-list").addEventListener("click", handleHistoryListClick);
document.getElementById("sidebar-clear-all").addEventListener("click", clearAllHistory);
document.getElementById("history-clear-all").addEventListener("click", clearAllHistory);
[
  document.getElementById("sidebar-history-search"),
  document.getElementById("history-search-input"),
].forEach((input) => {
  input.addEventListener("input", () => {
    historySearchQuery = input.value;
    document.getElementById("sidebar-history-search").value = historySearchQuery;
    document.getElementById("history-search-input").value = historySearchQuery;
    renderSidebarHistory();
    renderHistory();
  });
});
languageSelector.addEventListener("change", () => {
  const language = languageSelector.value;
  if (!Object.hasOwn(LANGUAGE_SETTINGS, language) || language === selectedLanguage) return;
  if (isListening) recognition?.stop();
  stopSpeech();
  selectedLanguage = language;
  saveLanguagePreference();
  const conversation = getCurrentConversation();
  if (conversation) {
    conversation.language = selectedLanguage;
    persistConversations();
  }
  applyLanguage();
  setVoiceStatus(text("languageChanged"));
});
document.getElementById("mobile-menu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("mobile-scrim").classList.add("visible");
});
document.getElementById("mobile-scrim").addEventListener("click", closeMobileMenu);
wellnessGenerateButton.addEventListener("click", () => {
  void generateHealthTip();
});
document.querySelectorAll(".wellness-shortcut-card").forEach((button) => {
  button.addEventListener("click", handleWellnessShortcut);
});
document.querySelectorAll("[data-wellness-category]").forEach((button) => {
  button.addEventListener("click", () => setWellnessCategory(button.dataset.wellnessCategory));
});
themeToggle.addEventListener("click", () => {
  selectedTheme = selectedTheme === "dark" ? "light" : "dark";
  updateThemeToggle();
  saveThemePreference();
});
document.getElementById("wellness-daily-favorite").addEventListener("click", () => {
  toggleWellnessFavorite(getDailyWellnessTip());
});
document.getElementById("wellness-generated-favorite").addEventListener("click", () => {
  if (generatedHealthTip) toggleWellnessFavorite(generatedHealthTip);
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!getCurrentConversation()) {
      activeConversationId = null;
      renderMessages();
    }
    navigate("chat");
    sendMessage(button.dataset.question);
  });
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(messageInput.value);
});
messageInput.addEventListener("input", () => resizeInput(messageInput));
messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    chatForm.requestSubmit();
  }
});

setupVoiceControls();
applyLanguage();
renderMessages();
renderSidebarHistory();
renderHistory();
window.addEventListener("hashchange", () => navigate(location.hash.slice(1)));
initializeFirebaseAuthentication();
