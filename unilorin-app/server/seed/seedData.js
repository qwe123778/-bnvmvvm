// ---------------------------------------------------------------------------
// DEVELOPMENT / DEMO SEED DATA
// This is sample data for local development ONLY. It is NOT verified official
// UNILORIN information. Coordinates are approximate (centered on Ilorin,
// Kwara State) for map testing — do not present this as authoritative until
// an admin has verified real locations and set verified: true / source: "official".
// ---------------------------------------------------------------------------

export const faculties = [
  { name: "Faculty of Engineering and Technology", description: "Demo data — engineering programmes." },
  { name: "Faculty of Sciences", description: "Demo data — pure and applied sciences." },
  { name: "Faculty of Arts", description: "Demo data — humanities and languages." },
  { name: "Faculty of Law", description: "Demo data — legal studies." },
  { name: "College of Health Sciences", description: "Demo data — medicine and allied health." },
];

// departments keyed by faculty name (index resolved at seed time)
export const departmentsByFaculty = {
  "Faculty of Engineering and Technology": [
    "Civil Engineering",
    "Electrical & Electronics Engineering",
    "Computer Engineering",
    "Mechanical Engineering",
  ],
  "Faculty of Sciences": ["Computer Science", "Physics", "Chemistry", "Mathematics"],
  "Faculty of Arts": ["English", "History", "Linguistics"],
  "Faculty of Law": ["Common and Islamic Law"],
  "College of Health Sciences": ["Medicine and Surgery", "Nursing Science"],
};

// Approximate campus center used only to spread demo pins around Ilorin.
const CENTER = { lat: 8.4799, lng: 4.5418 };
function jitter(base, i) {
  return base + (i % 5) * 0.0015 - 0.003;
}

export const campusLocations = [
  { name: "Main Library (Kenneth Dike Library, demo)", category: "library" },
  { name: "Faculty of Engineering Building", category: "faculty" },
  { name: "Faculty of Sciences Building", category: "faculty" },
  { name: "Senate Building", category: "administrative" },
  { name: "University Health Centre", category: "health" },
  { name: "Central Mosque", category: "religious" },
  { name: "Chapel of Light", category: "religious" },
  { name: "Sports Complex", category: "sports" },
  { name: "Post Graduate Hostel", category: "hostel" },
  { name: "Lecture Theatre Complex (LT)", category: "lecture_theatre" },
  { name: "Student Affairs Office", category: "administrative" },
  { name: "Campus Bookshop", category: "food" },
  { name: "UNILORIN Microfinance Bank / ATM Gallery", category: "bank_atm" },
  { name: "Shuttle Park", category: "transportation" },
  { name: "ICT Centre", category: "student_services" },
].map((loc, i) => ({
  ...loc,
  latitude: jitter(CENTER.lat, i),
  longitude: jitter(CENTER.lng, i + 2),
  description: "Demo location for local development — verify before treating as official.",
  verified: false,
  source: "unverified",
}));

export const announcements = [
  {
    title: "Welcome to the New Academic Session",
    description:
      "This is sample announcement content for local development. Replace with real, verified announcements before going live.",
    category: "university",
    source: "unverified",
    verified: false,
    important: true,
    publishedAt: new Date(),
  },
  {
    title: "First Semester Registration Opens Soon",
    description: "Demo announcement — confirm actual dates with the official academic calendar before publishing.",
    category: "registration",
    source: "unverified",
    verified: false,
    important: true,
    publishedAt: new Date(),
  },
  {
    title: "100 Level Orientation Programme",
    description: "Demo announcement for freshers' orientation scheduling.",
    category: "events",
    source: "unverified",
    verified: false,
    important: false,
    publishedAt: new Date(),
  },
];

export const services = [
  { name: "University Library", category: "Library", description: "Demo entry." },
  { name: "ICT Centre", category: "ICT Services", description: "Demo entry." },
  { name: "Student Affairs Division", category: "Student Affairs", description: "Demo entry." },
  { name: "University Health Centre", category: "Health", description: "Demo entry." },
  { name: "Admissions Office", category: "Admissions", description: "Demo entry." },
];

// A handful of 100-level first-semester courses students commonly encounter,
// for demoing the course manager / GPA calculator. Verify codes/units locally.
export const sampleCourses = [
  { code: "GST 101", title: "Use of English I", creditUnit: 2, level: "100", semester: "first" },
  { code: "MTH 101", title: "Elementary Mathematics I", creditUnit: 3, level: "100", semester: "first" },
  { code: "PHY 101", title: "General Physics I", creditUnit: 3, level: "100", semester: "first" },
  { code: "CHM 101", title: "General Chemistry I", creditUnit: 3, level: "100", semester: "first" },
  { code: "CSC 101", title: "Introduction to Computer Science", creditUnit: 2, level: "100", semester: "first" },
];
