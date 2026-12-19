// =====================================================================
// PET Connect — EDITABLE CONTENT
// Edit this file to set public contact details and to publish journal
// entries. See README.md for step-by-step instructions.
// =====================================================================
window.SITE_CONTENT = {

  // ---- Public contact details (leave "" to hide) -------------------
  // Only add details you are happy to show to everyone on the internet.
  contactEmail: "",   // e.g. "petconnect.mohakhali@gmail.com" -> form opens the visitor's email app
  whatsapp: "",       // international format, digits only, e.g. "8801XXXXXXXXX" -> shows a WhatsApp button
  phone: "",          // e.g. "+8801XXXXXXXXX" -> shows a "Call" button

  // ---- Survey answers -> Google Sheet (see README, "Collect survey answers") ----
  // Paste the Apps Script web app URL here (starts with https://script.google.com/).
  // Leave "" and the survey still works for visitors, but answers are not saved.
  surveyEndpoint: "https://script.google.com/macros/s/AKfycbz9spRad2WaZyW3XlJplNKRcQdu_-6MwBDjMVIUdDtAXG9aRlbPAoiFGf9KdFdQubcK/exec",

  // ---- Journal entries (newest first) ------------------------------
  // category: "Project update", "Newsletter" or "Policy watch"
  // status (Policy watch only): "Background information", "Proposed policy" or "Adopted decision"
  // date: "YYYY-MM-DD" (or "" for undated background resources)
  // *_bn fields are the Bangla versions. If a Bangla field is empty, the English text is shown.
  // Use \n inside body text to start a new paragraph. Source links must start with https://
  posts: [
    {
      category: "Project update", date: "2026-11-14",
      title: "Beginning with Mohakhali",
      title_bn: "শুরুটা মহাখালী থেকে",
      summary: "A local focus for understanding how PET recovery can become easier to participate in.",
      summary_bn: "বোতল রিসাইকেলে অংশ নেওয়া কীভাবে সহজ করা যায়, তা বুঝতে আমরা কাজ শুরু করছি নিজেদের এলাকা থেকে।",
      body: "Our initiative is in development. We are preparing to understand the needs of workplaces, local sellers and collection partners in Mohakhali.\nResearch and partnership conversations will guide the next stage. No collection service has launched.",
      body_bn: "উদ্যোগটি এখনো তৈরির পর্যায়ে। মহাখালীর অফিস, দোকান আর সংগ্রাহকদের কী দরকার, তা বোঝার প্রস্তুতি চলছে।\nগবেষণা আর অংশীদারদের সঙ্গে আলোচনার ভিত্তিতেই পরের ধাপ ঠিক হবে। বোতল সংগ্রহের কোনো সেবা এখনো চালু হয়নি।"
    },
    {
      category: "Newsletter", date: "2026-11-14",
      title: "Introducing the Circular Journal",
      title_bn: "শুরু হলো সার্কুলার জার্নাল",
      summary: "A home for project notes, community perspectives and responsible recycling ideas.",
      summary_bn: "প্রকল্পের খবর, এলাকার মানুষের ভাবনা আর রিসাইক্লিংয়ের নানা আইডিয়া—সব এক জায়গায়।",
      body: "This opening edition introduces our public journal. Future editions will share approved project updates and opportunities to participate.\nDetailed research records and personal stakeholder information will remain private. Email subscriptions are not yet enabled.",
      body_bn: "প্রথম সংখ্যায় জার্নালের সঙ্গে পরিচয়। সামনের সংখ্যাগুলোতে থাকবে প্রকল্পের খবর আর যুক্ত হওয়ার সুযোগ।\nগবেষণার বিস্তারিত তথ্য আর কারও ব্যক্তিগত তথ্য প্রকাশ করা হবে না। ইমেইলে খবর পাওয়ার ব্যবস্থা এখনো চালু হয়নি।"
    },
    {
      category: "Policy watch", status: "Adopted decision", date: "2026-08-13",
      title: "Bangladesh gazettes EPR Guidelines for plastic waste",
      title_bn: "প্লাস্টিক বর্জ্যের দায় এখন কোম্পানির: EPR নির্দেশিকা জারি",
      summary: "The EPR Guidelines on Plastic Waste Management, 2026 make producers, importers and brand owners responsible for plastic after use.",
      summary_bn: "নতুন নির্দেশিকা অনুযায়ী, ব্যবহারের পর প্লাস্টিক সংগ্রহ আর রিসাইকেলের দায়িত্ব এখন উৎপাদক, আমদানিকারক ও ব্র্যান্ডগুলোর।",
      body: "The Ministry of Environment, Forest and Climate Change published the guidelines in the gazette on 13 August 2026. Obligated producers, importers and brand owners must collect at least 15% and recycle 7.5% of their plastic waste in the first two years, rising to 30% and 15% in later years. Export-only production is excluded.\nRelevance to PET Connect: organised collection from offices and workplaces may become more valuable as obligated companies look for collection partners. This is our reading, not an official position.",
      body_bn: "পরিবেশ, বন ও জলবায়ু পরিবর্তন মন্ত্রণালয় ১৩ আগস্ট ২০২৬ নির্দেশিকাটি গেজেট আকারে প্রকাশ করে। দায়বদ্ধ উৎপাদক, আমদানিকারক ও ব্র্যান্ড মালিকদের প্রথম দুই বছরে অন্তত ১৫% প্লাস্টিক বর্জ্য সংগ্রহ ও ৭.৫% রিসাইকেল করতে হবে; পরের বছরগুলোতে তা বেড়ে ৩০% ও ১৫% হবে। শুধু রপ্তানির জন্য উৎপাদন এর বাইরে।\nPET Connect-এর জন্য তাৎপর্য: দায়বদ্ধ কোম্পানিগুলো সংগ্রহ অংশীদার খুঁজলে অফিস ও কর্মস্থল থেকে সংগঠিত সংগ্রহের গুরুত্ব বাড়তে পারে। এটি আমাদের বিশ্লেষণ, দাপ্তরিক অবস্থান নয়।",
      sourceLabel: "Ministry policy & legislation directory",
      sourceLabel_bn: "পরিবেশ মন্ত্রণালয়ের নীতি ও আইন তালিকা",
      sourceUrl: "https://moef.gov.bd/pages/static-pages/6940329b35ce18e1c055f3d8"
    },
    {
      category: "Policy watch", status: "Background information", date: "",
      title: "Follow the global plastics conversation",
      title_bn: "প্লাস্টিক নিয়ে বিশ্বজুড়ে কী আলোচনা চলছে",
      summary: "Official UNEP resources on the international process addressing plastic pollution.",
      summary_bn: "প্লাস্টিক দূষণ ঠেকাতে আন্তর্জাতিক উদ্যোগ নিয়ে UNEP-এর অফিশিয়াল তথ্য।",
      body: "Background resource—not an announcement of a new or adopted decision. Follow the official UNEP process page for documents and developments. Future summaries here will include the event date, decision status and original source.",
      body_bn: "এটি পটভূমি তথ্য—নতুন কোনো সিদ্ধান্তের খবর নয়। সর্বশেষ নথি ও অগ্রগতি জানতে UNEP-এর অফিশিয়াল পাতা দেখুন। সামনে এখানে যে খবর দেওয়া হবে, তাতে তারিখ, সিদ্ধান্তের অবস্থা আর মূল সূত্র উল্লেখ থাকবে।",
      sourceLabel: "Visit UNEP’s official process page",
      sourceLabel_bn: "UNEP-এর অফিশিয়াল পাতা দেখুন",
      sourceUrl: "https://www.unep.org/inc-plastic-pollution"
    }
  ]
};
