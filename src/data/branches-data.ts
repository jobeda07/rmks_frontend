export interface BranchStaffMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  phone: string;
  imageSrc: string;
  imageAlt: string;
}

export interface BranchItem {
  id: string;
  eyebrow: string;
  division: string;
  name: string;
  address: string;
  phone: string;
  staff: BranchStaffMember[];
}

export interface BranchesPageContent {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  filters: {
    searchLabel: string;
    searchPlaceholder: string;
    branchFilterLabel: string;
    allBranchesLabel: string;
    resetLabel: string;
    noResultsTitle: string;
    noResultsDescription: string;
    previousLabel: string;
    nextLabel: string;
  };
  branches: BranchItem[];
}

const PORTRAITS = ["/images/member-placeholder.png"];

function portrait(index: number): string {
  return PORTRAITS[index % PORTRAITS.length];
}

export const branchesContentEn: BranchesPageContent = {
  hero: {
    eyebrow: "RMKS Network • All Branches",
    title: "Our Branches & Officer Contacts",
    description:
      "Every branch and its 3 key officers shown side by side. Tap any green Call button to speak directly.",
  },
  filters: {
    searchLabel: "Search by branch name",
    searchPlaceholder: "Search area or branch (e.g. Gulshan, Banasree, Kotalipara)...",
    branchFilterLabel: "Filter from branch list",
    allBranchesLabel: "All Branches",
    resetLabel: "Reset",
    noResultsTitle: "No matching branches found",
    noResultsDescription:
      "Try a different branch name or clear the branch filter to view all locations.",
    previousLabel: "Previous",
    nextLabel: "Next",
  },
  branches: [
    {
      id: "gulshan-1-head-office",
      eyebrow: "DHAKA DIVISION - HEAD OFFICE",
      division: "Dhaka",
      name: "Gulshan-1 Head Office Branch",
      address: "House No. 15, Flat No. 501, Road No. 128, Gulshan-1, Dhaka-1212",
      phone: "+8801700000000",
      staff: [
        {
          id: "gulshan-1",
          name: "Md. Mahmudul Hasan",
          role: "Branch Manager",
          experience: "14 yrs exp.",
          phone: "+8801700000000",
          imageSrc: portrait(0),
          imageAlt: "Md. Mahmudul Hasan, Branch Manager",
        },
        {
          id: "gulshan-2",
          name: "Farhana Yasmin",
          role: "Senior Loan Officer",
          experience: "9 yrs exp.",
          phone: "+8801700000000",
          imageSrc: portrait(1),
          imageAlt: "Farhana Yasmin, Senior Loan Officer",
        },
        {
          id: "gulshan-3",
          name: "Tanvir Ahmed",
          role: "SME Desk Lead",
          experience: "7 yrs exp.",
          phone: "+8801700000000",
          imageSrc: portrait(2),
          imageAlt: "Tanvir Ahmed, SME Desk Lead",
        },
      ],
    },
    {
      id: "banasree-corporate",
      eyebrow: "DHAKA DIVISION - CORPORATE OFFICE",
      division: "Dhaka",
      name: "Banasree Corporate Branch",
      address: "Mun Tower, 3rd Floor, Main Road, Banasree, Dhaka-1219",
      phone: "+8801700000000",
      staff: [
        {
          id: "banasree-1",
          name: "Mr. Anup Kumar Nath",
          role: "Manager, Corporate Office",
          experience: "12 yrs exp.",
          phone: "+8801700000000",
          imageSrc: portrait(0),
          imageAlt: "Mr. Anup Kumar Nath, Manager, Corporate Office",
        },
        {
          id: "banasree-2",
          name: "Mr. Sheikh Shadi",
          role: "Assistant Manager Corporate Office",
          experience: "8 yrs exp.",
          phone: "+8801700000000",
          imageSrc: portrait(1),
          imageAlt: "Mr. Sheikh Shadi, Assistant Manager Corporate Office",
        },
        {
          id: "banasree-3",
          name: "Ms. Jobeda Khatun Liza",
          role: "Software Engineer",
          experience: "7 yrs exp.",
          phone: "+8801700000000",
          imageSrc: portrait(2),
          imageAlt: "Ms. Jobeda Khatun Liza, Software Engineer",
        },
        {
          id: "banasree-4",
          name: "Ms. Nusrat Jahan Jerin",
          role: "Office Assistant & Cash",
          experience: "4 yrs exp.",
          phone: "+8801700000000",
          imageSrc: portrait(3),
          imageAlt: "Ms. Nusrat Jahan Jerin, Office Assistant & Cash",
        },
      ],
    },
    {
      id: "kotalipara",
      eyebrow: "DHAKA DIVISION - GOPALGONJ",
      division: "Dhaka",
      name: "Kotalipara Branch",
      address: "Pouro Market, Kotalipara, Gopalgonj",
      phone: "+8801700000000",
      staff: [
        {
          id: "kotalipara-1",
          name: "Kamrul Hasan",
          role: "Branch Manager",
          experience: "11 yrs exp.",
          phone: "+8801700000000",
          imageSrc: portrait(6),
          imageAlt: "Kamrul Hasan, Branch Manager",
        },
        {
          id: "kotalipara-2",
          name: "Nusrat Jahan",
          role: "Loan Officer",
          experience: "6 yrs exp.",
          phone: "+8801700000000",
          imageSrc: portrait(7),
          imageAlt: "Nusrat Jahan, Loan Officer",
        },
        {
          id: "kotalipara-3",
          name: "Shafiqul Alam",
          role: "Field Coordinator",
          experience: "9 yrs exp.",
          phone: "+8801700000000",
          imageSrc: portrait(8),
          imageAlt: "Shafiqul Alam, Field Coordinator",
        },
      ],
    },
  ],
};

export const branchesContentBn: BranchesPageContent = {
  hero: {
    eyebrow: "আরএমকেএস নেটওয়ার্ক • সকল শাখা",
    title: "আমাদের শাখা ও কর্মকর্তাদের যোগাযোগ",
    description:
      "প্রতিটি শাখা ও এর ৩ জন প্রধান কর্মকর্তার তথ্য পাশাপাশি দেওয়া হয়েছে। সরাসরি কথা বলতে যেকোনো সবুজ কল বাটনে ট্যাপ করুন।",
  },
  filters: {
    searchLabel: "শাখার নাম দিয়ে খুঁজুন",
    searchPlaceholder: "এলাকা বা শাখার নাম লিখুন (যেমন: গুলশান, বনশ্রী, কোটালীপাড়া)...",
    branchFilterLabel: "শাখা তালিকা থেকে ফিল্টার করুন",
    allBranchesLabel: "সকল শাখা",
    resetLabel: "রিসেট",
    noResultsTitle: "কোনো শাখা পাওয়া যায়নি",
    noResultsDescription:
      "সকল শাখা দেখতে অন্য একটি নাম লিখুন অথবা শাখা ফিল্টারটি রিসেট করুন।",
    previousLabel: "পূর্ববর্তী",
    nextLabel: "পরবর্তী",
  },
  branches: [
    {
      id: "gulshan-1-head-office",
      eyebrow: "ঢাকা বিভাগ - প্রধান কার্যালয়",
      division: "ঢাকা",
      name: "গুলশান-১ প্রধান কার্যালয় শাখা",
      address: "বাসা নং ১৫, ফ্ল্যাট নং ৫০১, রোড নং ১২৮, গুলশান-১, ঢাকা-১২১২",
      phone: "+8801700000000",
      staff: [
        {
          id: "gulshan-1",
          name: "মো. মাহমুদুল হাসান",
          role: "শাখা ব্যবস্থাপক",
          experience: "১৪ বছরের অভিজ্ঞতা",
          phone: "+8801700000000",
          imageSrc: portrait(0),
          imageAlt: "মো. মাহমুদুল হাসান, শাখা ব্যবস্থাপক",
        },
        {
          id: "gulshan-2",
          name: "ফারহানা ইয়াসমিন",
          role: "সিনিয়র লোন অফিসার",
          experience: "৯ বছরের অভিজ্ঞতা",
          phone: "+8801700000000",
          imageSrc: portrait(1),
          imageAlt: "ফারহানা ইয়াসমিন, সিনিয়র লোন অফিসার",
        },
        {
          id: "gulshan-3",
          name: "তানভীর আহমেদ",
          role: "এসএমই ডেস্ক লিড",
          experience: "৭ বছরের অভিজ্ঞতা",
          phone: "+8801700000000",
          imageSrc: portrait(2),
          imageAlt: "তানভীর আহমেদ, এসএমই ডেস্ক লিড",
        },
      ],
    },
    {
      id: "banasree-corporate",
      eyebrow: "ঢাকা বিভাগ - কর্পোরেট অফিস",
      division: "ঢাকা",
      name: "বনশ্রী কর্পোরেট শাখা",
      address: "মুন টাওয়ার, ৩য় তলা, মেইন রোড, বনশ্রী, ঢাকা-১২১৯",
      phone: "+8801700000000",
      staff: [
        {
          id: "banasree-1",
          name: "জনাব অনুপ কুমার নাথ",
          role: "ম্যানেজার, কর্পোরেট অফিস",
          experience: "১২ বছরের অভিজ্ঞতা",
          phone: "+8801700000000",
          imageSrc: portrait(0),
          imageAlt: "জনাব অনুপ কুমার নাথ, ম্যানেজার, কর্পোরেট অফিস",
        },
        {
          id: "banasree-2",
          name: "জনাব শেখ শাদী",
          role: "সহকারী ম্যানেজার, কর্পোরেট অফিস",
          experience: "৮ বছরের অভিজ্ঞতা",
          phone: "+8801700000000",
          imageSrc: portrait(1),
          imageAlt: "জনাব শেখ শাদী, সহকারী ম্যানেজার, কর্পোরেট অফিস",
        },
        {
          id: "banasree-3",
          name: "মিস জোবেদা খাতুন লিজা",
          role: "সফটওয়্যার ইঞ্জিনিয়ার",
          experience: "৭ বছরের অভিজ্ঞতা",
          phone: "+8801700000000",
          imageSrc: portrait(2),
          imageAlt: "মিস জোবেদা খাতুন লিজা, সফটওয়্যার ইঞ্জিনিয়ার",
        },
        {
          id: "banasree-4",
          name: "মিস নুসরাত জাহান জেরিন",
          role: "অফিস অ্যাসিস্ট্যান্ট ও ক্যাশ",
          experience: "৪ বছরের অভিজ্ঞতা",
          phone: "+8801700000000",
          imageSrc: portrait(3),
          imageAlt: "মিস নুসরাত জাহান জেরিন, অফিস অ্যাসিস্ট্যান্ট ও ক্যাশ",
        },
      ],
    },
    {
      id: "kotalipara",
      eyebrow: "ঢাকা বিভাগ - গোপালগঞ্জ",
      division: "ঢাকা",
      name: "কোটালীপাড়া শাখা",
      address: "পৌর মার্কেট, কোটালীপাড়া, গোপালগঞ্জ",
      phone: "+8801700000000",
      staff: [
        {
          id: "kotalipara-1",
          name: "কামরুল হাসান",
          role: "শাখা ব্যবস্থাপক",
          experience: "১১ বছরের অভিজ্ঞতা",
          phone: "+8801700000000",
          imageSrc: portrait(6),
          imageAlt: "কামরুল হাসান, শাখা ব্যবস্থাপক",
        },
        {
          id: "kotalipara-2",
          name: "নুসরাত জাহান",
          role: "লোন অফিসার",
          experience: "৬ বছরের অভিজ্ঞতা",
          phone: "+8801700000000",
          imageSrc: portrait(7),
          imageAlt: "নুসরাত জাহান, লোন অফিসার",
        },
        {
          id: "kotalipara-3",
          name: "শফিকুল আলম",
          role: "ফিল্ড কো-অর্ডিনেটর",
          experience: "৯ বছরের অভিজ্ঞতা",
          phone: "+8801700000000",
          imageSrc: portrait(8),
          imageAlt: "শফিকুল আলম, ফিল্ড কো-অর্ডিনেটর",
        },
      ],
    },
  ],
};
