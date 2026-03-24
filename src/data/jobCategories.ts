import {
  Coffee,
  SprayCanIcon as Spray,
  Truck,
  Package,
  HeadphonesIcon,
  Shuffle,
  type LucideIcon,
} from "lucide-react";

export type JobCategory = {
  id: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  color: string;
  summary: string;
  subCategories: string[];
  skills: string[];
  experience: string[];
  certifications: string[];
  whyFit: string;
};

export const jobCategories: JobCategory[] = [
  {
    id: "hospitality",
    title: "Hospitality / Café / Restaurant",
    shortTitle: "Hospitality",
    icon: Coffee,
    color: "accent",
    summary:
      "Certified barista with food safety training, ready for customer-facing café, restaurant, and kitchen support roles.",
    subCategories: [
      "Barista Work",
      "Café Assistant",
      "Restaurant Service Support",
      "Kitchen Assistant",
      "Dishwashing Support",
      "Food Preparation Support",
      "Front Counter Service",
    ],
    skills: [
      "Customer interaction",
      "Teamwork",
      "Food hygiene awareness",
      "Beverage preparation",
      "Shift flexibility",
      "Fast-paced work",
      "Service mindset",
    ],
    experience: [
      "Espresso preparation and milk steaming techniques",
      "Customer order handling and menu recommendations",
      "Equipment cleaning and maintenance routines",
      "Working efficiently during peak rush hours",
      "Maintaining hygiene and food safety standards",
    ],
    certifications: [
      "Certificate in Barista Skills (2025)",
      "Finnish Hygiene Passport – Hygieniapassi (2025)",
      "Food Safety Certificate – HACCP / ISO 22000 (2025)",
    ],
    whyFit:
      "Trained barista with verified hygiene credentials, strong service mindset, and ability to stay calm and efficient during busy periods.",
  },
  {
    id: "cleaning",
    title: "Cleaning / Housekeeping / Maintenance",
    shortTitle: "Cleaning",
    icon: Spray,
    color: "secondary",
    summary:
      "Detail-oriented and consistent, with strong hygiene awareness and a disciplined approach to maintaining clean environments.",
    subCategories: [
      "Office Cleaning",
      "Kitchen Cleaning",
      "Hotel Housekeeping",
      "Building Cleaning",
      "Construction Cleaning",
      "Window Cleaning",
      "Public Space Cleaning",
      "Sanitation / Hygiene Support",
    ],
    skills: [
      "Detail orientation",
      "Cleanliness standards",
      "Routine work consistency",
      "Workplace hygiene",
      "Organized process",
      "Responsible task handling",
      "Clean environment maintenance",
    ],
    experience: [
      "Thorough equipment and workspace sanitization",
      "Systematic cleaning routines and checklists",
      "Hygiene protocol adherence in food environments",
      "Maintaining consistently clean workspaces",
      "Efficient use of cleaning supplies and tools",
    ],
    certifications: [
      "Finnish Hygiene Passport – Hygieniapassi (2025)",
      "Food Safety Certificate – HACCP / ISO 22000 (2025)",
    ],
    whyFit:
      "Strong hygiene training, detail-oriented work style, and proven consistency in maintaining clean, organized environments.",
  },
  {
    id: "delivery",
    title: "Delivery / Driving-related Support",
    shortTitle: "Delivery",
    icon: Truck,
    color: "primary",
    summary:
      "Punctual, independent, and reliable for time-sensitive delivery and route-based work with early morning readiness.",
    subCategories: [
      "Newspaper Delivery",
      "Parcel Delivery Support",
      "Time-sensitive Delivery Work",
      "Route-based Work",
      "Early Morning Shift Work",
      "Independent Delivery Support",
    ],
    skills: [
      "Punctuality",
      "Route discipline",
      "Independent work",
      "Reliability",
      "Time management",
      "Consistency",
      "Physical movement readiness",
    ],
    experience: [
      "Consistent early morning availability",
      "Independent task completion without supervision",
      "Time-sensitive work with strict deadlines",
      "Physical work across varying weather conditions",
      "Reliable attendance and schedule adherence",
    ],
    certifications: [],
    whyFit:
      "Highly punctual and self-disciplined, comfortable with early hours, independent routes, and physically demanding work.",
  },
  {
    id: "warehouse",
    title: "Warehouse / General Physical Work",
    shortTitle: "Warehouse",
    icon: Package,
    color: "accent",
    summary:
      "Physically ready, disciplined, and flexible for warehouse, moving, packing, and general labour roles.",
    subCategories: [
      "Warehouse Support",
      "Moving / Lifting Support",
      "Stock Handling Support",
      "Packing / Sorting Work",
      "General Labour",
      "Operational Support Work",
    ],
    skills: [
      "Physical stamina",
      "Flexibility",
      "Teamwork",
      "Task completion",
      "Discipline",
      "Practical support ability",
      "Active work readiness",
    ],
    experience: [
      "Physical work over extended periods",
      "Team-based task coordination",
      "Consistent and reliable task completion",
      "Adaptability to changing work demands",
      "Maintaining energy and focus during long shifts",
    ],
    certifications: [],
    whyFit:
      "Strong physical stamina, disciplined work ethic, and proven reliability in demanding, hands-on environments.",
  },
  {
    id: "customer-service",
    title: "Customer Service / Frontline Support",
    shortTitle: "Customer Service",
    icon: HeadphonesIcon,
    color: "secondary",
    summary:
      "Friendly, patient, and professional in customer-facing interactions with a positive service attitude.",
    subCategories: [
      "Front Desk Support",
      "Customer Interaction",
      "Service Assistance",
      "Retail-style Support",
      "Public-facing Assistance",
    ],
    skills: [
      "Positive communication",
      "Friendliness",
      "Patience",
      "Customer-first attitude",
      "Problem handling",
      "Professionalism",
    ],
    experience: [
      "Customer order handling and recommendations",
      "Creating welcoming experiences for diverse customers",
      "Resolving issues with a calm, professional approach",
      "Maintaining positive interactions during busy periods",
      "Clear communication with customers and team members",
    ],
    certifications: [
      "Certificate in Barista Skills (2025)",
    ],
    whyFit:
      "Natural communicator with genuine care for customer satisfaction, experienced in diverse, fast-paced service environments.",
  },
  {
    id: "multi-role",
    title: "Multi-role Work Readiness",
    shortTitle: "Flexible Work",
    icon: Shuffle,
    color: "primary",
    summary:
      "Versatile, quick-learning, and ready to adapt across multiple sectors with strong cross-functional capabilities.",
    subCategories: [
      "Flexible Shift Readiness",
      "Fast Learning",
      "Cross-functional Support",
      "Independent and Team Work",
      "Adaptability Across Sectors",
    ],
    skills: [
      "Willingness to work",
      "Quick learning",
      "Flexibility",
      "Reliability",
      "Versatile job fit",
      "Cross-sector adaptability",
    ],
    experience: [
      "Rapid adaptation to new environments and procedures",
      "Balancing independent and team-based responsibilities",
      "Learning new systems and workflows quickly",
      "Consistent performance across different role types",
      "Proactive approach to new challenges",
    ],
    certifications: [
      "Certificate in Barista Skills (2025)",
      "Finnish Hygiene Passport – Hygieniapassi (2025)",
      "Food Safety Certificate – HACCP / ISO 22000 (2025)",
    ],
    whyFit:
      "Highly adaptable with a proven ability to learn fast, work independently or in teams, and deliver across multiple job types.",
  },
];

export const allSkills = {
  core: [
    { name: "Reliability", categories: ["hospitality", "cleaning", "delivery", "warehouse", "customer-service", "multi-role"] },
    { name: "Punctuality", categories: ["delivery", "warehouse", "hospitality", "cleaning"] },
    { name: "Teamwork", categories: ["hospitality", "warehouse", "customer-service", "multi-role"] },
    { name: "Adaptability", categories: ["multi-role", "hospitality", "customer-service"] },
    { name: "Communication", categories: ["customer-service", "hospitality", "multi-role"] },
    { name: "Quick Learning", categories: ["multi-role", "hospitality", "warehouse"] },
    { name: "Physical Stamina", categories: ["warehouse", "delivery", "cleaning"] },
    { name: "Positive Attitude", categories: ["customer-service", "hospitality", "multi-role"] },
    { name: "Professionalism", categories: ["customer-service", "hospitality", "cleaning"] },
    { name: "Responsibility", categories: ["delivery", "cleaning", "hospitality", "warehouse"] },
    { name: "Consistency", categories: ["cleaning", "delivery", "warehouse"] },
  ],
  roleSpecific: [
    { name: "Espresso & Beverage Prep", categories: ["hospitality"] },
    { name: "Food Hygiene Awareness", categories: ["hospitality", "cleaning"] },
    { name: "Customer Interaction", categories: ["hospitality", "customer-service"] },
    { name: "Equipment Cleaning", categories: ["hospitality", "cleaning"] },
    { name: "Workspace Sanitization", categories: ["cleaning", "hospitality"] },
    { name: "Route Discipline", categories: ["delivery"] },
    { name: "Independent Work", categories: ["delivery", "multi-role"] },
    { name: "Stock Handling", categories: ["warehouse"] },
    { name: "Packing & Sorting", categories: ["warehouse"] },
    { name: "Front Counter Service", categories: ["hospitality", "customer-service"] },
    { name: "Problem Resolution", categories: ["customer-service"] },
    { name: "Early Morning Readiness", categories: ["delivery", "cleaning"] },
  ],
};

export const experiences = [
  {
    id: "barista-training",
    title: "Barista Training & Practice",
    type: "Training",
    categories: ["hospitality", "customer-service"],
    summary: "Professional barista course with hands-on espresso preparation, milk steaming, and latte art techniques.",
    details: [
      "Espresso preparation with professional equipment",
      "Milk steaming and basic latte art techniques",
      "Specialty coffee drink preparation",
      "Equipment maintenance and cleaning protocols",
    ],
    strengths: ["Technical skill", "Attention to detail", "Quality standards"],
    supports: ["Café work", "Restaurant service", "Customer-facing roles"],
  },
  {
    id: "customer-interaction",
    title: "Customer Interaction Experience",
    type: "Practical",
    categories: ["hospitality", "customer-service", "multi-role"],
    summary: "Order handling, menu recommendations, and creating positive experiences for diverse customers.",
    details: [
      "Greeting and welcoming customers warmly",
      "Taking orders accurately and offering recommendations",
      "Handling multiple customer requests simultaneously",
      "Maintaining composure during high-pressure periods",
    ],
    strengths: ["Communication", "Patience", "Multi-tasking"],
    supports: ["Front counter work", "Service assistance", "Retail support"],
  },
  {
    id: "hygiene-practice",
    title: "Hygiene & Food Safety Practice",
    type: "Training",
    categories: ["hospitality", "cleaning"],
    summary: "Workspace sanitization, food safety protocols, and equipment cleaning procedures.",
    details: [
      "Adherence to HACCP food safety protocols",
      "Systematic workspace sanitization routines",
      "Equipment cleaning and maintenance",
      "Safe food handling and storage practices",
    ],
    strengths: ["Detail orientation", "Safety awareness", "Consistency"],
    supports: ["Kitchen work", "Cleaning roles", "Hospitality positions"],
  },
  {
    id: "rush-efficiency",
    title: "Rush Hour & Peak Period Work",
    type: "Practical",
    categories: ["hospitality", "warehouse", "multi-role"],
    summary: "Efficient work during busy periods while maintaining quality and positive engagement.",
    details: [
      "Managing multiple tasks under time pressure",
      "Maintaining quality standards during peak hours",
      "Quick problem-solving without disrupting workflow",
      "Supporting team members during high-demand periods",
    ],
    strengths: ["Efficiency", "Stress management", "Teamwork"],
    supports: ["Restaurant work", "Warehouse roles", "Any high-pace environment"],
  },
  {
    id: "physical-work",
    title: "Physical & Active Work Readiness",
    type: "Practical",
    categories: ["warehouse", "delivery", "cleaning"],
    summary: "Comfortable with physically demanding work over extended periods in varying conditions.",
    details: [
      "Extended standing and movement throughout shifts",
      "Lifting and carrying supplies and materials",
      "Working in various weather and temperature conditions",
      "Maintaining energy and focus across long shifts",
    ],
    strengths: ["Stamina", "Resilience", "Discipline"],
    supports: ["Warehouse work", "Delivery roles", "Cleaning positions"],
  },
];
