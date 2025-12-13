const images = {
  campus1: "images/college-campus1.jpg",
  campus2: "images/college-campus2.jpg",
  campus3: "images/college-campus3.jpg",
  // placement: "images/college-placement.jpg"
};

export const abes = {
  name: "ABES Engineering College",
  tagline: "Excellence in technology, research & placements — Ghaziabad",
  heroImage: images.campus1,
  about: `ABES Engineering College, Ghaziabad is a premier technical institution founded to develop skilled professionals.
  It offers undergraduate and postgraduate programmes, strong industry interaction, and excellent placement opportunities.`,
  academics: [
    { title: "Computer Science", desc: "AI/ML, Data Science, Software Engineering." },
    { title: "Electronics", desc: "IoT, Embedded Systems, VLSI." },
    { title: "Mechanical", desc: "Design, Manufacturing & Robotics." },
    { title: "Computer Engineering", desc: "Software Engineering, AIOT, Data Science." },
    { title: "MBA", desc: "Marketing, Finance, HR, Operations." },
    { title: "MCA", desc: "Software Engineering, AIOT, Data Science." }
  ],
  placements: {
    rate: "90%+ (typical)",
    topCompanies: ["HCL", "TCS", "Infosys", "Wipro", "Cognizant","Capgemini"],
    highestPackage: "₹45 LPA",
    avgPackage: "₹4-6 LPA"
  },
  fees: [
    { program: "B.Tech (CSE)", tuition: "₹1,33,600", hostel: "₹1,10,000", total: "₹2,43,600" },
    { program: "B.Tech (ECE)", tuition: "₹1,33,600", hostel: "₹1,10,000", total: "₹2,43,600" },
    { program: "MBA", tuition: "₹1,50,000", hostel: "₹1,10,000", total: "₹2,30,000" },
    { program: "MCA", tuition: "₹1,20,000", hostel: "₹1,10,000", total: "₹2,30,000" }
  ],
  campusImages: [images.campus1, images.campus2, images.campus3],
};