const CONFIG = {
  // Replace with your deployed Google Apps Script Web App URL
  API_URL: "https://script.google.com/macros/s/AKfycbwXAwa5lX-jBlOkjhP_ObZUUk5AT9BjlpEvcWfjoov_-HQuYZIijNFzaRztr7tFEkS-/exec",

  // Shown automatically if the Google Sheet News tab is empty or API_URL is not set yet
  FALLBACK_NEWS: [
    {
      date: "19 Mar 2026",
      title: "Admissions Open for 2026–2027",
      summary: "Families are invited to book a campus tour and begin the application process for the upcoming academic year.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
    },
    {
      date: "22 Feb 2026",
      title: "Model United Nations Conference",
      summary: "Middle and High School delegates represented our campus in debates on global sustainability and diplomacy.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80"
    },
    {
      date: "07 Feb 2026",
      title: "Annual Spelling Bee & STEM Showcase",
      summary: "Congratulations to our Primary and Middle School winners for an inspiring week of literacy and robotics.",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
    }
  ]
};
