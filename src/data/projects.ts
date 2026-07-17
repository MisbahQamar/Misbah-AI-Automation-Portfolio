export const projects = [
  {
    title: "AI Voice Appointment Scheduler",
    category: "Voice AI • Workflow Automation",
    description:
      "VAPI-powered voice agent connected to n8n that checks availability, schedules, updates, and cancels appointments through natural conversation.",
    technologies: ["VAPI", "n8n", "OpenAI", "Google Calendar", "Google Sheets", "Webhooks"],
    features: [
      "Real-time availability check",
      "Natural voice scheduling",
      "Update & cancel appointments",
      "Client detail capture",
      "Sheet-based records",
      "Voice-friendly responses",
    ],
    mockupLabel: "Voice Agent Console",
  },
  {
    title: "AI Restaurant Receptionist",
    category: "Voice AI • Hospitality",
    description:
      "Voice receptionist for restaurants that handles reservations, table availability, menu queries, and callback capture — 24/7.",
    technologies: ["VAPI", "Retell AI", "n8n", "OpenAI", "Supabase"],
    features: [
      "Reservation booking",
      "Menu & hours Q&A",
      "Call transfers",
      "Callback capture",
      "Multi-language ready",
    ],
    mockupLabel: "Reservation Flow",
  },
  {
    title: "WhatsApp AI Assistant",
    category: "Business Automation",
    description:
      "WhatsApp-based AI assistant that answers customer queries, captures leads, and hands off to humans when needed.",
    technologies: ["n8n", "OpenAI", "WhatsApp API", "Supabase", "Webhooks"],
    features: [
      "Automated replies",
      "Lead capture",
      "Human handoff",
      "Conversation history",
      "Structured data logging",
    ],
    mockupLabel: "Chat Automation",
  },
  {
    title: "AI Resume Generator",
    category: "AI Document Automation",
    description:
      "n8n workflow that generates and improves resumes — extracting PDFs, ATS-optimizing content, and producing polished HTML/PDF output.",
    technologies: ["n8n", "OpenAI", "PDF Extraction", "HTML", "CSS", "Google Drive"],
    features: [
      "New CV generation",
      "ATS keyword optimization",
      "PDF import & analysis",
      "One-page formatting",
      "Google Drive delivery",
    ],
    mockupLabel: "Resume Pipeline",
  },
  {
    title: "AI Knowledge Base",
    category: "RAG • Retrieval Systems",
    description:
      "Retrieval-augmented knowledge base for internal teams — ingesting docs, embedding into a vector store, and answering with cited sources.",
    technologies: ["OpenAI", "LangChain", "Pinecone", "Supabase", "n8n"],
    features: [
      "Document ingestion",
      "Vector embeddings",
      "Cited answers",
      "Role-based access",
      "Feedback loop",
    ],
    mockupLabel: "RAG Dashboard",
  },
  {
    title: "Business Workflow Automation",
    category: "Operations Automation",
    description:
      "End-to-end workflow suite for small businesses — invoices, notifications, records, and status dashboards, all connected.",
    technologies: ["n8n", "Google Sheets", "Webhooks", "REST APIs", "Supabase"],
    features: [
      "Invoice automation",
      "Notification routing",
      "Status dashboards",
      "Sheet-based DB",
      "Cross-platform sync",
    ],
    mockupLabel: "Ops Console",
  },
];
