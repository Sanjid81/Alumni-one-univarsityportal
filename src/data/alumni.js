/**
 * @typedef {object} ApplicantTab
 * @property {string} id
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {object} AlumniStat
 * @property {string} id
 * @property {string} label
 * @property {string} value
 * @property {string} trend
 * @property {"up"|"down"} trendDirection
 * @property {string} iconKey
 * @property {string} trendColor
 */

/**
 * @typedef {object} AlumniApplicant
 * @property {string} id
 * @property {string} name
 * @property {string} phone
 * @property {string} email
 * @property {string} department
 * @property {string} graduationYear
 * @property {string} batch
 * @property {"pending"|"active"|"rejected"} status
 */

/**
 * @typedef {object} ApplicantsPagination
 * @property {number} total
 * @property {number} pageSize
 */

/** @type {ApplicantTab[]} */
export const applicantTabs = [
    { id: "tab-all", value: "all", label: "All Applications" },
    { id: "tab-pending", value: "pending", label: "Pending Application" },
    { id: "tab-active", value: "active", label: "Active" },
    { id: "tab-rejected", value: "rejected", label: "Rejected" },
];
export const alumniStats = [
    {
        id: "stat-total-alumni",
        label: "Total Alumni",
        value: "3602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "alumni",
        trendColor: "green",
        href: "/alumni-directory?tab=all",
    },
    {
        id: "stat-active-alumni",
        label: "Active Alumni",
        value: "602",
        trend: "-15.7 %",
        trendDirection: "down",
        iconKey: "active",
        trendColor: "red",
        href: "/alumni-directory?tab=active",
    },
    {
        id: "stat-pending-applications",
        label: "Pending Applications",
        value: "3602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "pending",
        trendColor: "green",
        href: "/alumni-directory?tab=pending",
    },
    {
        id: "stat-upcoming-events",
        label: "Upcoming Events",
        value: "3602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "events",
        trendColor: "green",
        href: "/event-center",
    },
];
const pendingApplicantBase = {
    phone: "012 34567890",
    email: "BRACU Alumni Directory",
    department: "EEE",
    graduationYear: "2020",
    batch: "Batch 45",
    status: "pending",
};
/** @type {AlumniApplicant[]} */
export const alumniApplicants = [
    { id: "EEE4542", name: "Moinul Hasan", phone: "+880 1687 234 567", email: "alex.perez1990@webmail.co", department: "Engineering & Technology", graduationYear: "2019", batch: "47 (2000 - 2004)", status: "pending" },
    { id: "ABC1239", name: "Taslima Akter", phone: "+880 1823 987 654", email: "julia_ross89@mailservice.org", department: "Arts, Humanities & Social Sciences", graduationYear: "2017", batch: "50 (2005 - 2009)", status: "pending" },
    { id: "ZXY9876", name: "Anika Rahman", phone: "+880 1908 456 321", email: "tech.guru2023@domain.net", department: "Business & Economics", graduationYear: "2015", batch: "52 (2015 - 2019)", status: "pending" },
    { id: "LMN5643", name: "Sabbir Hosen", phone: "+880 1754 123 789", email: "sarah.connor@example.com", department: "Science", graduationYear: "2018", batch: "48 (2019 - 2023)", status: "pending" },
    { id: "QRT8520", name: "Fahim Chowdhury", phone: "+880 1635 050 360", email: "moinul124@gmail.com", department: "Health & Medicine", graduationYear: "2016", batch: "45 (2010 - 2014)", status: "active" },
    { id: "PLM3098", name: "Nusrat Jahan", phone: "+880 1789 654 321", email: "chloe.bennett75@inbox.com", department: "Law & Political Science", graduationYear: "2020", batch: "49 (1995 - 1999)", status: "active" },
    { id: "VBN7412", name: "Riaz Uddin", phone: "+880 1923 741 852", email: "markus_feldman42@fastmail.net", department: "Education & Pedagogy", graduationYear: "2021", batch: "53 (2020 - 2024)", status: "active" },
    { id: "HJK6754", name: "Sadia Islam", phone: "+880 1856 963 258", email: "nina.lawson@proemail.org", department: "Environmental Studies", graduationYear: "2022", batch: "46 (1985 - 1989)", status: "active" },
    { id: "DSA2387", name: "Arifur Rahman", phone: "+880 1742 357 951", email: "derek.jameson@webmail.co.uk", department: "Mathematics & Statistics", graduationYear: "2023", batch: "51 (1990 - 1994)", status: "active" },
    { id: "FGH1290", name: "Lamia Chowdhury", phone: "+880 1699 284 673", email: "emily_zhang2021@mailcity.com", department: "Psychology & Cognitive Sciences", graduationYear: "2024", batch: "44 (1980 - 1984)", status: "active" },
    { id: "TUV5631", name: "Jannat Ara", phone: "+880 1742 357 951", email: "derek.jameson@webmail.co.uk", department: "Mathematics & Statistics", graduationYear: "2023", batch: "51 (1990 - 1994)", status: "active" },
    { id: "JKL9087", name: "Kamrul Hasan", phone: "+880 1699 284 673", email: "emily_zhang2021@mailcity.com", department: "Psychology & Cognitive Sciences", graduationYear: "2024", batch: "44 (1980 - 1984)", status: "active" },
    { id: "REJ8822", name: "Zahid Hasan", phone: "+880 1522 987 654", email: "zahid.hasan@webmail.com", department: "Science", graduationYear: "2016", batch: "45 (2010 - 2014)", status: "rejected" }
];
export const applicantsPagination = {
    total: 100,
    pageSize: 12,
};
