import type { GalleryImage, Project } from "@/lib/types";

const A = "/case-studies/airtel";
const U = "/case-studies/schnellpe-upi-payment-analysis";

const shot = (file: string, width: number, height: number, alt: string, caption: string): GalleryImage => ({
  src: `${A}/${file}.webp`,
  alt,
  caption,
  width,
  height,
});

export const projects: Project[] = [
  {
    slug: "airtel-thanks-app-redesigned-case-study",
    title: "Airtel Thanks App - Redesigned",
    status: "published",
    order: 1,
    company: "Airtel Payments Bank | Airtel Thanks App",
    role: "Associate Product Manager (Simulated)",
    timeline: "June-October 2026 (4 months)",
    team: "Solo simulated project; user research included 8 usability observations and 3 interviews",
    tools: "Figma, Miro, GitHub, Product Documentation",
    problem:
      "The Airtel Thanks app's NCMC recharge experience presents discoverability, navigation, loading and transaction-status challenges.",
    decision:
      "Simplify recharge discovery and checkout, introduce micro-recharge options and improve payment-status visibility.",
    outcome:
      "Cut mean recharge time by 49.81% in prototype tests with 8 users, backed by a PRD, journey analysis and interactive prototype.",
    thumbnail: `${A}/banner.webp`,
    cover: `${A}/banner.webp`,
    share: `${A}/share.jpg`,
    metrics: [
      { label: "Reduction in mean recharge time, redesigned prototype vs the live app (8 users)", value: "49.81%" },
      { label: "Observed mean recharge time (live app)", value: "~267 seconds" },
      { label: "Usability observations", value: "8 users" },
      { label: "Mean recharge time in the redesigned prototype", value: "134 seconds" },
    ],
    sections: [
      {
        heading: "TL;DR",
        body: "An independent product teardown and redesign of the Airtel Payments Bank RuPay NCMC recharge experience within the Airtel Thanks app. The project focused on reducing recharge friction through better discoverability, fewer navigation steps and clearer payment feedback.",
      },
      {
        heading: "Context",
        body: "National Common Mobility Cards (NCMC) enable users to make transit payments across compatible transport networks. Recharging these cards should be quick and straightforward, particularly for frequent commuters making small, recurring top-ups.\n\nThis project examined the existing Airtel Thanks app experience to identify usability gaps and propose a more efficient recharge journey.",
      },
      {
        heading: "Problem",
        body: "The existing experience presented several friction points: users struggled to discover the NCMC recharge feature, encountered excessive navigation, experienced slow loading or screen freezing, and received inconsistent feedback during payment processing.\n\nThese issues created uncertainty around transaction status and made a routine recharge unnecessarily time-consuming.",
      },
      {
        heading: "My role",
        body: "I independently conducted the product teardown, user research, journey mapping, competitor analysis, requirement prioritisation and proposed UX redesign. The project was not commissioned by or affiliated with Airtel Payments Bank.",
      },
      {
        heading: "Users & Research",
        body: "The research combined usability observations, user interviews and secondary research. I observed 8 users (3 students, 3 working mothers and 2 senior citizens) attempting to recharge through two entry points: the homepage NCMC icon and the app's search functionality. The observed mean unassisted transaction time was approximately 267 seconds.\n\nI also interviewed 3 participants aged 18–55 and reviewed user feedback from Reddit, X and Google Play Store to identify recurring pain points.\n\nThree user profiles helped frame the requirements: Rohan, a college student and frequent commuter who values quick, affordable micro-recharges; Anitha, a working parent who prioritises transparency and planned recharges; and Ramesh, an occasional commuter who needs a simple, accessible and secure experience. Rohan was selected as the primary persona.",
      },
      {
        heading: "Proposed Solutions",
        body: "I evaluated improvements across feature discoverability, recharge effort, payment transparency and post-payment card synchronisation. Competitor experiences from DMRC Saarthi, Paytm and Pine Labs informed the evaluation.\n\nRequirements were prioritised using MoSCoW:",
        blocks: [
          {
            type: "table",
            head: ["Priority", "Requirement"],
            rows: [
              ["Must have", "Improve NCMC entry-point visibility and reduce the number of recharge steps."],
              ["Should have", "Introduce ₹50 micro-recharge suggestions and a payment progress indicator."],
              ["Could have", "Add an NFC top-up CTA after successful payment and low-balance notifications."],
              ["Won't have", "Auto-payment triggers and reminders in the initial scope."],
            ],
          },
        ],
      },
      {
        heading: "Solution",
        body: "The proposed redesign focuses on making NCMC recharge easier to find, faster to complete and more transparent.\n\nThe core changes include a more prominent homepage entry point, a streamlined recharge journey, suggested micro-recharge amounts and consistent payment-status feedback across success, processing and failure states. A post-payment NFC top-up prompt helps users understand the next step required to synchronise their card balance.",
      },
      {
        heading: "Execution",
        body: "I mapped the existing user journeys, identified friction across discovery, recharge and post-payment stages, and translated the findings into prioritised product requirements.\n\nThe proposed experience was developed through wireframes and an interactive prototype in Figma, with Miro used for journey mapping and problem structuring. The PRD documents the functional requirements, constraints, success metrics and implementation considerations.\n\nKey considerations included low connectivity in underground transit environments, transaction-state recovery, payment reliability and card synchronisation delays.",
        blocks: [
          {
            type: "gallery",
            label: "Before: the current app, home-icon flow",
            items: [
              shot("before-1-homescreen", 359, 800, "Airtel Thanks home screen before the redesign", "Home screen: the recharge entry is hard to spot."),
              shot("before-2-icon", 540, 1448, "Airtel Thanks transit card icon screen before the redesign", "Extra screen before the card details."),
              shot("before-3-card", 540, 1684, "Transit card screen before the redesign", "Card screen: crowded, with vague action labels."),
              shot("before-4-add-money", 540, 1204, "Add money screen before the redesign", "Add money: no progress indicator."),
              shot("before-5-payment-mode", 540, 1171, "Payment mode screen before the redesign", "A separate payment-mode screen."),
              shot("before-6-processing", 540, 1204, "Processing screen before the redesign", "Processing: no sense of the steps left."),
              shot("before-7-unsuccessful", 540, 1204, "Unsuccessful payment screen before the redesign", "Unsuccessful screen, inconsistent with the success state."),
            ],
          },
          {
            type: "gallery",
            label: "After: my redesign, home-icon flow",
            items: [
              shot("after-1-homescreen", 402, 874, "Redesigned Airtel Thanks home screen", "A clearer recharge entry on the home screen."),
              shot("after-2-card", 402, 945, "Redesigned card screen", "Card screen with a prominent Add Money button and renamed actions."),
              shot("after-3-add-balance", 402, 874, "Redesigned add balance screen with progress bar and quick amounts", "Progress bar at the top and ₹50, ₹100, ₹200 quick picks."),
              shot("after-4-payment", 402, 874, "Redesigned payment screen", "Payment step, with the progress bar."),
              shot("after-5-processing", 402, 874, "Redesigned processing screen", "Processing state with clear text."),
              shot("after-6-successful", 402, 874, "Redesigned successful payment screen", "Success screen."),
              shot("after-7-unsuccessful", 402, 874, "Redesigned unsuccessful payment screen", "Failure screen, consistent with success."),
            ],
          },
        ],
      },
      {
        heading: "Outcome",
        body: "The project resulted in a research-backed product redesign, prioritised feature requirements, user journey maps, a PRD and an interactive prototype.\n\nIn guerrilla usability testing across 8 users, the redesign achieved a 49.81% reduction in mean recharge time on task, from 267 seconds in the live app to 134 seconds in the prototype. The live app's slow loading and screen freezing are part of that gap, so this is early usability evidence, not a production result.\n\nProposed success measures include reducing mean transaction time, improving first-attempt payment completion and increasing returning-user engagement. The project uses a 35% transaction-time improvement target, which requires a clearly defined measurement baseline and calculation method before being treated as a formal KPI.\n\nThese are proposed targets, not measured post-launch results. The redesign has not been implemented or tested in production.",
      },
      {
        heading: "Key Takeaways & Learnings",
        body: "The project reinforced the importance of examining the complete transaction journey rather than optimising individual screens. Payment experiences require particular attention to system feedback, failure recovery and the distinction between payment completion and successful card synchronisation.\n\nWith further time, I would expand usability testing across a wider range of commuter segments, track where users drop off in the recharge journey and establish measurable baselines for each proposed success metric.",
      },
      {
        heading: "Project Artefacts",
        blocks: [
          {
            type: "tabs",
            items: [
              { label: "Product 1-Pager", url: "https://app.notion.com/p/laavanyanegi/Airtel-Thanks-App-Redesigned-2fc32b10eb07832bbd7501a56269f319" },
              { label: "User Personas, Empathy Map, and Journey Map", url: "https://miro.com/app/board/uXjVH3Fcnpw=/" },
              { label: "Figma LowFi Wireframes", url: "https://www.figma.com/proto/Le6nZ26Cj8DocknDJQYf99/Airtel-Thanks-App---Redesigned?node-id=140-5" },
              {
                label: "Figma HiFi Prototype",
                url: "https://www.figma.com/proto/Le6nZ26Cj8DocknDJQYf99/Airtel-Thanks-App---Redesigned?node-id=187-2197&t=2cbYll0f9TIUjDFo-0&scaling=scale-down&content-scaling=fixed&page-id=176%3A2&starting-point-node-id=176%3A3",
              },
              { label: "Product Requirement Document", url: "https://laavanyanegi.notion.site/Airtel-Thanks-App-Redesigned-acf32b10eb0783179aea81a2f7da090a" },
              { label: "Case Study", url: "https://canva.link/u84pr657icktx3g" },
              { label: "GitHub", url: "https://github.com/laavanyanegi/Airtel-Thanks-App-Redesigned-case-study" },
            ],
          },
        ],
      },
      {
        heading: "Project files",
        blocks: [
          {
            type: "downloads",
            items: [
              {
                label: "Case Study",
                href: `${A}/downloads/Airtel_Thanks_App_Redesigned-case_study.pdf`,
                detail: "PDF · 2.6 MB",
                icon: "case-study",
                featured: true,
              },
              { label: "Product 1-Pager", href: `${A}/downloads/Airtel_Thanks_App_Redesigned-1_Pager.pdf`, detail: "PDF · 171 KB", icon: "one-pager" },
              { label: "Product Requirement Document", href: `${A}/downloads/Airtel_Thanks_App_Redesigned-PRD.pdf`, detail: "PDF · 149 KB", icon: "prd" },
              { label: "Teardown", href: `${A}/downloads/Airtel_Thanks_App_Redesigned-Teardown.pdf`, detail: "PDF · 183 KB", icon: "teardown" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "schnellpe-upi-payment-analysis",
    title: "UPI Payment Reliability & Customer Behaviour Analysis",
    status: "published",
    order: 2,
    company: "SchnellPe (Fictional Fintech Case Study)",
    role: "Product Analyst (Simulated)",
    timeline: "2 weeks",
    team: "Simulated solo portfolio project",
    tools: "MySQL 8, Microsoft Excel, Power BI",
    problem:
      "Investigated payment failures, transaction outcomes and retry behaviour in a simulated UPI payments product.",
    decision:
      "Prioritised investigation into retry handling and payment-state communication to improve payment reliability.",
    outcome:
      "Delivered a SQL-led analysis, Excel-validated findings, an interactive two-page Power BI dashboard and a measurable product recommendation.",
    thumbnail: `${U}/banner.webp`,
    cover: `${U}/banner.webp`,
    share: `${U}/share.jpg`,
    github: "https://github.com/laavanyanegi/UPI-Customer-Behaviour-and-Transaction-Analysis",
    metrics: [
      { label: "Overall retry recovery rate", value: "29.47%" },
      { label: "Failed first-attempt recovery", value: "32.35%" },
      { label: "Pending first-attempt recovery", value: "12.77%" },
      { label: "Device success-rate gap", value: "3.26 pp" },
    ],
    sections: [
      {
        heading: "TL;DR",
        body: "Analysed 3,500 synthetic UPI transactions for SchnellPe, a fictional fintech application, to investigate payment reliability and customer transaction behaviour.\n\nUsed MySQL, Excel and Power BI to evaluate transaction outcomes, identify failure patterns, quantify retry recovery and recommend a measurable product improvement.",
      },
      {
        heading: "Context",
        body: "A product analytics case study investigating payment failures, transaction outcomes and retry behaviour for SchnellPe, a fictional UPI fintech app. The objective was to identify reliability gaps and translate analytical findings into a measurable product recommendation.\n\nData disclaimer: All transaction-level data is synthetic and created exclusively for this portfolio case study. The company, bank and merchant names are fictional. Findings represent simulated analytical patterns, not actual market performance.",
      },
      {
        heading: "Problem",
        body: "An overall transaction success rate can conceal differences in payment failures and recovery behaviour. The analysis focused on understanding where transactions failed, how retries performed and which segments warranted further investigation.",
      },
      {
        heading: "My approach",
        blocks: [
          {
            type: "list",
            items: [
              "SQL (MySQL 8): queried transaction, customer, bank, merchant and payment-attempt data using joins, CTEs, aggregations and window functions. The script answers 25 business questions.",
              "Excel: validated key calculations and reconciled the SQL outputs, using pivot tables for transaction status and monthly trends.",
              "Power BI: built a two-page interactive dashboard. Executive Overview covers volume, value, success share and monthly trends. Payment Reliability covers bank, device, app-version and retry performance, with date and payment-type slicers.",
            ],
          },
        ],
      },
      {
        heading: "Key findings",
        body: "Retry outcomes differ by the first attempt's status, and a few segments show weaker success rates. These differences are areas to investigate, not proven causes of payment failure.",
        blocks: [
          {
            type: "table",
            head: ["Retry group", "Eligible", "Recovered", "Recovery rate"],
            rows: [
              ["First attempt FAILED", "272", "88", "32.35%"],
              ["First attempt PENDING", "47", "6", "12.77%"],
              ["All eligible retries", "319", "94", "29.47%"],
            ],
            caption: "Retry recovery: transactions whose first attempt was FAILED or PENDING, and how many were later recovered.",
          },
          {
            type: "table",
            head: ["Segment", "Success rate", "Note"],
            rows: [
              ["Android", "89.37%", "Highest device success rate"],
              ["iOS", "88.90%", ""],
              ["Web", "86.11%", "Lowest device success rate, 3.26 pp below Android"],
              ["App version 5.8.1", "90.50%", "Higher of the two versions compared"],
              ["App version 5.8.2", "88.20%", "2.30 pp below 5.8.1"],
            ],
            caption: "Device and app-version success rates in the simulated data.",
          },
        ],
      },
      {
        heading: "Product recommendation",
        body: "Rather than retrying every unsuccessful payment automatically, the product should tell FAILED and PENDING outcomes apart, check the transaction status before another attempt, and give customers clear guidance. The aim is to improve successful payment completion while avoiding unnecessary retries and duplicate debits.",
        blocks: [
          {
            type: "list",
            items: [
              "Investigate retry eligibility, status-specific retry handling and payment-status communication.",
              "Avoid indiscriminate retries, especially where a transaction may still be pending.",
              "Evaluate any proposed change through a controlled experiment.",
            ],
          },
        ],
      },
      {
        heading: "Metrics",
        blocks: [
          {
            type: "list",
            items: [
              "Primary metric: Retry Recovery Rate = successfully recovered eligible transactions ÷ total eligible retry transactions. Baseline: 29.47% (94 of 319).",
              "Guardrail: duplicate payment or duplicate debit rate.",
              "Guardrail: reversal rate (current: 1.23%).",
              "Guardrail: time taken to reach a final transaction outcome.",
            ],
          },
          {
            type: "text",
            text: "The synthetic analysis sets a baseline for the case study. It is not evidence of causal product impact, so any improvement needs a controlled experiment.",
          },
        ],
      },
      {
        heading: "Limitations",
        blocks: [
          {
            type: "list",
            items: [
              "All transaction data is synthetic and does not represent actual customer or market behaviour.",
              "Retry recovery analysis covers 319 eligible records in the available retry-outcome dataset, not every payment segment.",
              "Segment-level differences are observational and do not establish causation.",
              "Recommendations require validation through real-world data and controlled testing.",
            ],
          },
        ],
      },
      {
        heading: "Key Takeaways & Next Steps",
        body: "This project strengthened my ability to distinguish transaction-level and attempt-level metrics, validate SQL outputs, build analytical dashboards and translate findings into measurable product decisions.\n\nNext, I would validate the identified patterns using production data, investigate underlying failure causes and test the proposed retry improvements.",
      },
      {
        heading: "Project files",
        blocks: [
          {
            type: "downloads",
            items: [
              { label: "Product Brief", href: `${U}/downloads/UPI_Product_Brief.pdf`, detail: "PDF · 58 KB" },
              { label: "SQL Query Script", href: `${U}/downloads/UPI-SQL_query_script.sql`, detail: "SQL · 7 KB" },
              { label: "Excel Analysis Workbook", href: `${U}/downloads/UPI_Customer_Behaviour_and_Transaction_Analysis.xlsx`, detail: "XLSX · 1.2 MB" },
              { label: "Power BI Dashboard", href: `${U}/downloads/UPI_PowerBI_dashboard.pbix`, detail: "PBIX · 407 KB" },
              { label: "Product Recommendation", href: `${U}/downloads/UPI_Product_Recommendation.pdf`, detail: "PDF · 84 KB" },
            ],
          },
        ],
      },
    ],
  },
];

export const visibleProjects = projects
  .filter((p) => p.status !== "hidden")
  // newest first: the higher the `order` number, the later the project was added, so it is shown first
  .sort((a, b) => b.order - a.order);

export const publishedProjects = visibleProjects.filter((p) => p.status === "published");
