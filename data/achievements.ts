export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon?: string;
  link?: string;
}

export const achievements: Achievement[] = [
  {
    id: "nimcet",
    title: "NIMCET 2023",
    description: "Secured AIR 818 in the national-level MCA entrance exam",
    icon: "trophy",
  },
  {
    id: "leetcode",
    title: "LeetCode",
    description: "Solved 180+ problems covering a wide range of data structures and algorithms, enhancing coding proficiency",
    icon: "code",
    link: "https://leetcode.com/u/dharmendra-nagar007/",
  },
  {
    id: "ieee-rank",
    title: "IEEE Competition",
    description: "Achieved 4th Rank in IEEE Group Discussion Competition",
    icon: "award",
  },
  {
    id: "ieee-memberships",
    title: "IEEE Memberships",
    description: "Active member of IEEE CODEFEST and NSC24",
    icon: "users",
  },
];

