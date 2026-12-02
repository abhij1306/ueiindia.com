export type Role = {
  title: string;
  department: string;
  summary: string;
  about: string;
  qualification: string;
  responsibilities: string[];
  requirements: string[];
};

export const ROLES: Role[] = [
  {
    title: "Project Engineer",
    department: "Engineering",
    summary:
      "Plan, coordinate and monitor steel fabrication and manufacturing projects for timely execution, quality, cost control and safety.",
    about:
      "The Project Engineer coordinates project activities from drawing review and material planning through fabrication, welding, assembly, surface preparation, painting, inspection and dispatch. The role works closely with design, production, quality, procurement, stores and site installation teams so that projects meet approved drawings, specifications, delivery schedules and budgets.",
    qualification: "Diploma, B.E. or B.Tech. in Mechanical Engineering",
    responsibilities: [
      "Review engineering drawings, fabrication drawings, BOMs and customer specifications.",
      "Prepare project execution plans, production schedules and delivery milestones.",
      "Coordinate with design, production, procurement, quality and stores departments.",
      "Monitor daily fabrication activities.",
      "Track material availability, consumption, manpower allocation, production progress and project costs.",
      "Ensure work follows approved drawings, welding procedures, quality standards and safety requirements.",
      "Coordinate inspections, dimensional checks, weld quality checks and documentation with quality control.",
      "Identify production bottlenecks, resolve technical and operational issues and implement corrective actions.",
      "Prepare daily and weekly progress reports for management and customers.",
      "Coordinate packing, dispatch, site delivery, erection and installation where applicable.",
      "Maintain project documentation, including inspection reports, material records and completion documents.",
    ],
    requirements: [
      "Diploma or Bachelor degree in Mechanical or Production Engineering.",
      "Ability to read engineering drawings, fabrication drawings and technical specifications.",
      "Knowledge of fabrication processes: welding, cutting, drilling, fitting, assembly and surface treatment.",
      "Familiarity with material planning, BOMs, production scheduling, quality control and project documentation.",
      "Working knowledge of MS Excel and MS Office. AutoCAD and ERP/MRP experience is an advantage.",
      "Good planning, coordination, problem solving, communication and team management skills.",
      "Ability to manage multiple activities, meet deadlines and work with shop floor personnel.",
      "Knowledge of industrial safety practices and fabrication quality standards.",
      "Willingness to visit customer sites and coordinate installation when required.",
    ],
  },
  {
    title: "Data Entry Operator",
    department: "Administration",
    summary: "Assist with company asset documentation, computer data collection and data backup.",
    about:
      "We are looking for a detail oriented and responsible person to prepare an inventory of company assets, organise asset records and copy authorised data from company computers to a central data server under supervision.",
    qualification: "12th pass, diploma or graduate with basic computer knowledge",
    responsibilities: [
      "Identify and list company assets.",
      "Record asset ID, serial number, make, model, assigned user, department, location and working condition.",
      "Identify the designated data folders and files on company computers for backup.",
      "Copy authorised files and folders to the central data server.",
      "Verify copied files and folder sizes and run the prescribed checks to confirm each backup.",
      "Keep company information confidential and follow IT security instructions.",
      "Prepare and submit the final asset inventory and backup status report.",
    ],
    requirements: [
      "Basic knowledge of Windows computers, files, folders and storage devices.",
      "Ability to use Microsoft Excel or similar spreadsheet software.",
      "Familiarity with copying files, organising folders and checking file properties.",
      "A careful, systematic and accurate approach to data entry and documentation.",
      "Ability to follow instructions and maintain records.",
      "Trustworthy handling of confidential company data.",
      "Willingness to work on site and coordinate with different departments.",
    ],
  },
];
