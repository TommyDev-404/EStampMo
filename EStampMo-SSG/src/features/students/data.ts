export type SyncStatus = "synced" | "pending";

export type Student = {
  id: string;
  name: string;
  course: string;
  year: string;
  dept: string;
  status: SyncStatus;
  updated: string;
  image: string;
};

export const departments = ["All", "CITE", "COHM", "COT", "CCJE", "COTE"];

export const students: Student[] = [
  {
    id: "2021-CS-1042",
    name: "Maria Santos",
    course: "BS Computer Science",
    year: "4th Year",
    dept: "CCS",
    status: "synced",
    updated: "6:48 AM",
    image: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: "2022-EN-0381",
    name: "John dela Cruz",
    course: "BS Electronics Engineering",
    year: "3rd Year",
    dept: "COE",
    status: "synced",
    updated: "6:48 AM",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: "2020-BA-2210",
    name: "Ana Reyes",
    course: "BS Business Administration",
    year: "4th Year",
    dept: "CBA",
    status: "pending",
    updated: "Yesterday",
    image: "https://i.pravatar.cc/150?img=44",
  },
  {
    id: "2023-CS-0098",
    name: "Carlos Bautista",
    course: "BS Information Technology",
    year: "1st Year",
    dept: "CCS",
    status: "synced",
    updated: "6:48 AM",
    image: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: "2021-NU-1774",
    name: "Grace Fernandez",
    course: "BS Nursing",
    year: "4th Year",
    dept: "CON",
    status: "synced",
    updated: "6:48 AM",
    image: "https://i.pravatar.cc/150?img=32",
  },
  {
    id: "2022-AR-0455",
    name: "Miguel Torres",
    course: "BS Architecture",
    year: "3rd Year",
    dept: "COA",
    status: "synced",
    updated: "6:48 AM",
    image: "https://i.pravatar.cc/150?img=13",
  },
  {
    id: "2020-ED-1103",
    name: "Rose Villanueva",
    course: "BS Education",
    year: "4th Year",
    dept: "COEd",
    status: "pending",
    updated: "2 days ago",
    image: "https://i.pravatar.cc/150?img=45",
  },
  {
    id: "2023-CS-0201",
    name: "Daniel Lim",
    course: "BS Computer Science",
    year: "2nd Year",
    dept: "CCS",
    status: "synced",
    updated: "6:48 AM",
    image: "https://i.pravatar.cc/150?img=68",
  },
  {
    id: "2021-EN-0876",
    name: "Jasmine Cruz",
    course: "BS Civil Engineering",
    year: "4th Year",
    dept: "COE",
    status: "synced",
    updated: "6:48 AM",
    image: "https://i.pravatar.cc/150?img=48",
  },
  {
    id: "2022-BA-0931",
    name: "Kevin Uy",
    course: "BS Accountancy",
    year: "3rd Year",
    dept: "CBA",
    status: "synced",
    updated: "6:48 AM",
    image: "https://i.pravatar.cc/150?img=69",
  },
];