import React, { useCallback, useEffect, useMemo, useState } from "react";

// CMS
import cmsThumbnail from "../assets/projects/cms/03.png";
import cmsImage from "../assets/projects/cms/01.png";
import cmsImage2 from "../assets/projects/cms/02.png";
import cmsImage4 from "../assets/projects/cms/04.png";
import cmsImage5 from "../assets/projects/cms/05.png";
import cmsImage6 from "../assets/projects/cms/06.png";
import cmsImage7 from "../assets/projects/cms/07.png";
import cmsImage8 from "../assets/projects/cms/08.png";
import cmsImage9 from "../assets/projects/cms/09.png";
import cmsImage10 from "../assets/projects/cms/10.png";
import cmsImage11 from "../assets/projects/cms/11.png";
import cmsImage12 from "../assets/projects/cms/12.png";
import cmsImage13 from "../assets/projects/cms/13.png";
import cmsImage14 from "../assets/projects/cms/14.png";
import cmsImage15 from "../assets/projects/cms/15.png";
import cmsImage16 from "../assets/projects/cms/16.png";
import cmsImage17 from "../assets/projects/cms/17.png";
import cmsImage18 from "../assets/projects/cms/18.png";

// EDMS
import edmsThumbnail from "../assets/projects/edms/02.png";
import edmsImage1 from "../assets/projects/edms/01.png";
import edmsImage3 from "../assets/projects/edms/03.png";
import edmsImage4 from "../assets/projects/edms/04.png";
import edmsImage5 from "../assets/projects/edms/05.png";
import edmsImage6 from "../assets/projects/edms/06.png";
import edmsImage7 from "../assets/projects/edms/07.png";
import edmsImage8 from "../assets/projects/edms/08.png";
import edmsImage9 from "../assets/projects/edms/09.png";
import edmsImage10 from "../assets/projects/edms/10.png";
import edmsImage11 from "../assets/projects/edms/11.png";
import edmsImage12 from "../assets/projects/edms/12.png";

// CSG
import csgThumbnail from "../assets/projects/csg/02.png";
import csgImage1 from "../assets/projects/csg/01.png";
import csgImage3 from "../assets/projects/csg/03.png";
import csgImage4 from "../assets/projects/csg/04.png";
import csgImage5 from "../assets/projects/csg/05.png";
import csgImage6 from "../assets/projects/csg/06.png";
import csgImage7 from "../assets/projects/csg/07.png";
import csgImage8 from "../assets/projects/csg/08.png";
import csgImage9 from "../assets/projects/csg/09.png";
import csgImage10 from "../assets/projects/csg/10.png";
import csgImage11 from "../assets/projects/csg/11.png";

// RMS
import rmsThumbnail from "../assets/projects/rms/03.png";
import rmsImage1 from "../assets/projects/rms/01.png";
import rmsImage2 from "../assets/projects/rms/02.png";
import rmsImage3 from "../assets/projects/rms/03.png";
import rmsImage4 from "../assets/projects/rms/04.png";
import rmsImage5 from "../assets/projects/rms/05.png";
import rmsImage6 from "../assets/projects/rms/06.png";
import rmsImage7 from "../assets/projects/rms/07.png";
import rmsImage8 from "../assets/projects/rms/08.png";
import rmsImage9 from "../assets/projects/rms/09.png";
import rmsImage10 from "../assets/projects/rms/10.png";

// IHUB
import ihubThumbnail from "../assets/projects/ihub/01.png";
import ihubImage2 from "../assets/projects/ihub/02.png";
import ihubImage3 from "../assets/projects/ihub/03.png";
import ihubImage4 from "../assets/projects/ihub/04.png";
import ihubImage5 from "../assets/projects/ihub/05.png";
import ihubImage6 from "../assets/projects/ihub/06.png";
import ihubImage7 from "../assets/projects/ihub/07.png";
import ihubImage8 from "../assets/projects/ihub/08.png";
import ihubImage9 from "../assets/projects/ihub/09.png";
import ihubImage10 from "../assets/projects/ihub/10.png";

// TS
import tsImage1 from "../assets/projects/ts/01.png";
import tsImage2 from "../assets/projects/ts/02.png";
import tsImage3 from "../assets/projects/ts/03.png";
import tsImage4 from "../assets/projects/ts/04.png";
import tsImage5 from "../assets/projects/ts/05.png";
import tsImage6 from "../assets/projects/ts/06.png";
import tsImage7 from "../assets/projects/ts/07.png";
import tsImage8 from "../assets/projects/ts/08.png";
import tsImage9 from "../assets/projects/ts/09.png";
import tsImage10 from "../assets/projects/ts/10.png";
import tsImage11 from "../assets/projects/ts/11.png";
import tsImage12 from "../assets/projects/ts/12.png";

// CSLF
import cslfThumbnail from "../assets/projects/cslf/01.png";
import cslfImage2 from "../assets/projects/cslf/02.png";
import cslfImage3 from "../assets/projects/cslf/03.png";
import cslfImage4 from "../assets/projects/cslf/04.png";
import cslfImage5 from "../assets/projects/cslf/05.png";
import cslfImage6 from "../assets/projects/cslf/06.png";

const cmsScreenshots = [
  cmsImage,
  cmsImage2,
  cmsThumbnail,
  cmsImage4,
  cmsImage5,
  cmsImage6,
  cmsImage7,
  cmsImage8,
  cmsImage9,
  cmsImage10,
  cmsImage11,
  cmsImage12,
  cmsImage13,
  cmsImage14,
  cmsImage15,
  cmsImage16,
  cmsImage17,
  cmsImage18,
];

const cmsScreenshotLabels = [
  "This screen lets users sign in with email and password, with support for two-factor verification when required.",
  "This screen lets users request a password reset link by submitting their email address.",
  "This screen shows the main dashboard with compliance metrics, charts, status breakdowns, workload summaries, and a calendar preview.",
  "This screen lets admins manage compliance titles, forms, and subforms in a nested hierarchy.",
  "This screen lets users review compliance items by title, form, and subform while filtering by status, year, and search text.",
  "This screen lets reviewers manage uploaded compliance submissions, update remarks, and change review status.",
  "This screen shows documents submitted by the current user so they can search, download, or upload revisions.",
  "This screen shows compliance deadlines in month, week, and day views, with support for event details and attachments.",
  "This screen lists notifications linked to compliance activity and allows filtering, searching, opening, and deleting records.",
  "This screen lets admins configure reminder thresholds, notification behavior, and session timeout settings.",
  "This screen shows audit activity logs with filters, summary counts, and detailed entries.",
  "This screen shows deleted records and lets permitted users restore or permanently delete them.",
  "This screen lets admins manage workgroups, departments, and units across the organization structure.",
  "This screen lets admins manage roles, permissions, and permission assignment for access control.",
  "This screen lets admins view, edit, activate, deactivate, and manage user accounts.",
  "This screen shows notification rule definitions and lets admins toggle in-app and email delivery settings.",
  "This screen shows the profile overview with account details, permissions, and activity history.",
  "This screen shows the settings page where users can edit their details, enable two-factor authentication, and change their password.",
];

const edmsScreenshots = [
  edmsImage1,
  edmsThumbnail,
  edmsImage3,
  edmsImage4,
  edmsImage5,
  edmsImage6,
  edmsImage8,
  edmsImage7,
  edmsImage9,
  edmsImage10,
  edmsImage11,
  edmsImage12,
];

const edmsScreenshotLabels = [
  "This screen shows the login page, where users enter their username and password before accessing the dashboard.",
  "This screen shows the EDMS dashboard, which gives authenticated users a landing page, quick navigation, inbox counters, and realtime updates.",
  "This screen shows the documents page, where users can view, search, filter, add, and edit document records.",
  "This screen shows the incoming documents page, where users can acknowledge and mark assigned inbox items as received.",
  "This screen shows the pending documents page, where users track received items that are still waiting for completion.",
  "This screen shows the organization page, where workgroups, departments, groups, and units are managed.",
  "This screen shows the document classification page, where final status, subject, and document type values are maintained.",
  "This screen shows the document routing page, where source, forwarded-to, attention, and destination values are managed.",
  "This screen shows the external entities page, where agencies and committees are maintained as document references.",
  "This screen shows the log entries page, where system activity and audit records are searched and reviewed.",
  "This screen shows the accounts page, where user accounts, roles, and group assignments are managed.",
];

const csgScreenshots = [
  csgImage1,
  csgThumbnail,
  csgImage3,
  csgImage4,
  csgImage5,
  csgImage6,
  csgImage7,
  csgImage8,
  csgImage9,
  csgImage10,
  csgImage11,
];

const csgScreenshotLabels = [
  "This screen shows the login page, where users authenticate with their account before accessing protected modules.",
  "This screen shows the dashboard workspace with role-based navigation, counters, and real-time updates.",
  "This screen shows the compliance module for managing schedules, events, and tagged-user visibility.",
  "This screen shows the breakthrough module for creating and tracking monthly accomplishment summaries.",
  "This screen shows the legal cases file module with folder navigation, uploads, previews, and downloads.",
  "This screen shows the legal cases trash module for restoring deleted items or permanently removing them.",
  "This screen shows the pending documents module for active concerns that still require action.",
  "This screen shows the resolved documents module for completed concern records and historical review.",
  "This screen shows the action logs module for searchable, paginated audit trails across the system.",
  "This screen shows the account module for creating, updating, and managing user accounts and roles.",
  "This screen shows the manage permission module for assigning and removing role-permission mappings.",
];

const rmsScreenshots = [
  rmsImage1,
  rmsImage2,
  rmsImage3,
  rmsImage4,
  rmsImage5,
  rmsImage6,
  rmsImage7,
  rmsImage8,
  rmsImage9,
  rmsImage10,
];

const rmsScreenshotLabels = [
  "The Request Page allows users to submit a new repair or maintenance concern, attach images, and receive a control number.",
  "The Login Page authenticates users with email and password, optional Remember Me, and redirects to the dashboard.",
  "The Dashboard provides summary cards for total concerns, pending items, in-progress work, and completed repairs.",
  "The All Concerns page shows every submitted concern in a searchable list with filters for status, type, and year.",
  "The Pending page lists only pending concerns, allowing review, remarks, updates, and status changes.",
  "The Resolved page displays completed concerns with final remarks, attached files, and resolution details.",
  "The Monthly Report page filters concern data by month and year, displays charts, and supports Excel export.",
  "The Yearly Report page summarizes annual maintenance trends by month and quarter with charts and records.",
  "The Action Logs page records system activity, searchable actions, and expandable log details for audits.",
  "The Settings page manages system configuration, maintenance items, locations, accounts, and reference data.",
];

const ihubScreenshots = [
  ihubThumbnail,
  ihubImage2,
  ihubImage3,
  ihubImage4,
  ihubImage5,
  ihubImage6,
  ihubImage7,
  ihubImage8,
  ihubImage9,
  ihubImage10,
];

const ihubScreenshotLabels = [
  "The Home page shows a strong hero section with title, call to action, and backend-driven content.",
  "The Intro Vision page introduces mission, vision, and values in a clear, prominent layout.",
  "The About Us page presents background information with alternating sections and dynamic content.",
  "The History page presents the innovation hub's background narrative in the story section.",
  "The Video Gallery page showcases featured video content and a dynamically loaded media gallery.",
  "The iHub Story page tells the organization's story with expandable text loaded from the backend.",
  "The Latest Updates page highlights recent events with dates, titles, descriptions, and links.",
  "The Partners page displays government and knowledge partners with logos in a marquee-style layout.",
  "The Team page introduces team members with photos, positions, and downloadable PDF links.",
  "The Contact page shows contact details, map location, and a working external form submission.",
];

const tsScreenshots = [
  tsImage1,
  tsImage2,
  tsImage3,
  tsImage4,
  tsImage5,
  tsImage6,
  tsImage7,
  tsImage8,
  tsImage9,
  tsImage10,
  tsImage11,
  tsImage12,
];
const tsScreenshotLabels = [
  "The Request Form page shows a public-facing IT service request form for submitting new service requests. It includes workgroup, requested by, issue, and optional custom issue description for 'Other'. It validates required fields before submission, sends the request to the backend API, and shows success or error alerts.",
  "The Login page shows an authentication form for admin users with email, password, and Remember me option. It sends credentials to the authentication API, stores access token and user details, redirects to the dashboard, and handles loading and error messaging.",
  "The Dashboard page shows the main admin landing page and navigation hub. It displays sidebar links for Request, Manage Request, Manage, Reports, Data Entry, Logs, and Accounts, plus pending request badge and token validity checks.",
  "The Request Tab page displays submitted requests for review with control number, issue, workgroup, requester, repair done, service by, attachments, and dates. It supports search, filtering, sorting, and attachment viewing.",
  "The Manage Request page is an administrator page for updating existing requests. It lets you filter by status, edit details like control number, status, repair done, service by, dates, and attachments, and soft delete requests.",
  "The Manage page is an administrative reference data module for year and month entries. It lets you create, edit, and delete years while viewing issue counts and monitoring data for reporting support.",
  "The Monthly Report page generates monthly summaries with year/month selectors, pie charts, detailed monitoring records, Excel export, print support, and row selection for printing.",
  "The Yearly and Quarterly Report page shows long-term reporting with yearly summaries, quarterly charts, export and print options, and issue trend analysis by quarter.",
  "The Data Entry page is a manual bulk entry page for request records. Select year/month, add multiple rows, fill control number, workgroup, requester, issue, service by, repair done, request date, accomplished date, and submit all records with result feedback.",
  "The Log Entries page shows an audit trail with CREATE, UPDATE, DELETE actions, user details, timestamps, and filters for action type. It is used for accountability and tracking administrative changes.",
  "The Accounts Profile page shows the logged-in user profile for viewing and editing username, first name, last name, mobile number, and email. It requires password confirmation and updates profile and local storage.",
  "The Users Account page shows admin user management for adding, editing, and deleting users, validating email format, and securely managing account credentials.",
];

const cslfScreenshots = [
  cslfThumbnail,
  cslfImage2,
  cslfImage3,
  cslfImage4,
  cslfImage5,
  cslfImage6,
];
const cslfScreenshotLabels = [
  "The Home page introduces the fellowship with a strong hero section, full-screen image carousel, and clear call to action.",
  "The Newsletter page displays published updates in a card-based layout, with Read More actions and summary previews.",
  "The About Us page explains the church identity, mission, values, and reasons to join the fellowship.",
  "The Contact page provides email, phone, address details and a message submission form for prayer requests and inquiries.",
  "The Login page allows authorized users to sign in so they can manage newsletter content and admin actions.",
  "The Newsletter Admin page lets authenticated users edit and delete newsletter items directly from the card layout.",
];

const PROJECT_VIEW_STORAGE_KEY = "ep_portfolio_project_views";

export const projects = [
  {
    title: "NDC Compliance Monitoring System (CMS)",
    summary:
      "A web-based compliance platform for managing tasks, submissions, and reporting workflows across Workgroups in one centralized system.",
    image: cmsThumbnail,
    date: "2026 - Current",
    status: "Ongoing",
    projectType: "company",
    label: "Employed",
    features: [
      "Dashboard",
      "Task Tracking",
      "Compliance Calendar",
      "Submission Monitoring",
      "Role-Based Access Control",
      "Notifications",
      "Real-Time Notifications",
      "Activity Logs",
      "Reports",
      "Notification Rules",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
      "JWT",
      "Vite",
      "Server-Sent Events (SSE)",
      "REST API",
    ],
    screenshots: cmsScreenshots,
    screenshotLabels: cmsScreenshotLabels,
    demoLabel: "DEPLOYED LOCALLY",
    demoNote: "Ongoing deployment on cloud",
  },
  {
    title: "NDC Corporate Support Group Monitoring System (CSG)",
    summary:
      "Corporate Support Group Monitoring System (CSG) is a role-based, multi-department platform that centralizes dashboard visibility, breakthrough and compliance tracking, concern management, legal file workflows, and real-time operational monitoring.",
    image: csgThumbnail,
    date: "2025",
    status: "Completed",
    projectType: "company",
    label: "Employed",
    features: [
      "Dashboard",
      "Breakthrough Tracking",
      "Compliance Calendar",
      "Concern and Issue Monitoring",
      "Legal Case and File Management",
      "Role-Based Access Control",
      "Real-Time Notifications",
      "Activity Logs",
      "User and Permission Management",
      "Print-Ready Reports",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
      "JWT Authentication",
      "Server-Sent Events (SSE)",
    ],
    screenshots: csgScreenshots,
    screenshotLabels: csgScreenshotLabels,
    demoLabel: "DEPLOYED LOCALLY",
    demoNote: "Ongoing deployment on cloud",
  },
  {
    title: "NDC Repair and Maintenance Monitoring System (RMS)",
    summary:
      "NDC RMS is a web-based repair and maintenance monitoring platform that streamlines concern submission, status tracking, analytics dashboards, report generation, and audit logging for facility operations.",
    image: rmsThumbnail,
    date: "2025",
    status: "Completed",
    projectType: "company",
    label: "Employed",
    features: [
      "Dashboard Analytics",
      "Concern Submission Portal",
      "Concern Status Tracking",
      "Control Number Lookup",
      "Resolution Notes",
      "Action Logs",
      "Monthly Reports",
      "Quarterly and Yearly Reports",
      "OCR Ticket Verification",
      "Excel Export for Reports",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
      "JWT Authentication",
      "Axios",
      "Chart.js",
    ],
    screenshots: rmsScreenshots,
    screenshotLabels: rmsScreenshotLabels,
    demoLabel: "DEPLOYED LOCALLY",
    demoNote: "Ongoing deployment on cloud",
  },
  {
    title:
      "NDC Enhanced Document Management System [EDMS] / (Document Tracking System)",
    summary:
      "NDC EDMS is a web-based enhanced document management and tracking platform that streamlines document intake, routing, status monitoring, analytics dashboards, report generation, and audit logging across offices and departments.",
    image: edmsThumbnail,
    date: "2026 - Current",
    status: "Ongoing",
    projectType: "company",
    label: "Employed",
    features: [
      "Dashboard Analytics",
      "Document Submission and Encoding Portal",
      "Document Status Tracking",
      "Control Number Verification",
      "Remarks and Annotations",
      "Action Logs",
      "Monthly Reports",
      "Quarterly and Yearly Reports",
      "OCR Document Validation",
      "Excel Export",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Express.js",
      "SQLite",
      "sqlite3",
      "JWT Authentication",
      "Axios",
      "Chart.js",
    ],
    screenshots: edmsScreenshots,
    screenshotLabels: edmsScreenshotLabels,
    demoLabel: "DEPLOYED LOCALLY",
    demoNote: "Ongoing deployment on cloud",
  },
  {
    title: "NDC Philippine Innovation Hub Landing Page with CMS",
    summary:
      "NDC iHub is a web-based landing page with a content management system for the Philippine Innovation Hub, built to publish and manage website content, events, gallery media, team profiles, contact details, and admin activity logs.",
    image: ihubThumbnail,
    date: "2025",
    status: "Completed",
    projectType: "company",
    label: "Intern",
    features: [
      "Public Landing Page",
      "Admin Login with JWT Authentication",
      "Home Content Management",
      "Vision and About Section Management",
      "Gallery Image and Video Management",
      "iHub Story Content Management",
      "Events Posting and Management",
      "Team Profile Management",
      "Contact Information Management",
      "Activity Logs",
    ],
    tech: [
      "React",
      "React Router",
      "Cloudinary",
      "CSS",
      "AOS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT Authentication",
    ],
    screenshots: ihubScreenshots,
    screenshotLabels: ihubScreenshotLabels,
    demoLabel: "LIVE DEMO",
    demoLink: "http://192.168.1.102/philippineinnovationhub",
  },
  {
    title: "CLSF Church Website",
    summary:
      "Christ, the Living Stone Fellowship website featuring public pages, newsletter management, contact form support, and authenticated newsletter admin functionality.",
    image: cslfThumbnail,
    date: "2025",
    status: "Completed",
    projectType: "personal",
    label: "Personal",
    features: [
      "Home Page Carousel",
      "Newsletter Publication",
      "About Us Content",
      "Contact Form Submission",
      "Admin Login",
      "Newsletter Management",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "Express.js",
      "Node.js",
      "MongoDB",
      "Mongoose",
    ],
    screenshots: cslfScreenshots,
    screenshotLabels: cslfScreenshotLabels,
    demoLabel: "LIVE DEMO",
    demoLink: "https://clsfubelt.vercel.app/",
    demoNote: "Cloud deployed website",
  },
  {
    title: "IT Ticketing System",
    summary:
      "A web-based IT request and incident management platform for tracking service tickets, monitoring progress, generating reports, and managing users and workgroups.",
    image: tsImage3,
    date: "2025",
    status: "Completed",
    projectType: "company",
    label: "Employed",
    features: [
      "IT Request Submission Flow",
      "Admin Dashboard Overview",
      "Year-Based Dashboard Filter",
      "Request Status Management",
      "Pending / Completed / In-Progress Tracking",
      "Workgroup Management",
      "Incident and Personnel Management",
      "Activity Logs and Audit Tracking",
      "Monthly / Quarterly / Yearly Reports",
      "Account and User Administration",
    ],
    tech: [
      "React",
      "React Router DOM",
      "Vite",
      "Tailwind CSS",
      "Axios",
      "Chart.js",
      "Lucide React",
      "Express.js",
      "Node.js",
      "MySQL / Sequelize",
    ],
    screenshots: tsScreenshots,
    screenshotLabels: tsScreenshotLabels,
    demoLabel: "DEPLOYED LOCALLY",
    demoNote: "Ongoing deployment on cloud",
  },
];

const loadProjectViews = () => {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const stored = window.localStorage.getItem(PROJECT_VIEW_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    return {};
  }
};

const saveProjectViews = (views) => {
  try {
    window.localStorage.setItem(PROJECT_VIEW_STORAGE_KEY, JSON.stringify(views));
  } catch (error) {
    // ignore storage failures
  }
};

const sortProjects = (projectList) => {
  return [...projectList].sort((a, b) => {
    const yearA = Number(a.date?.match(/\d{4}/)?.[0] ?? 0);
    const yearB = Number(b.date?.match(/\d{4}/)?.[0] ?? 0);

    if (yearA !== yearB) {
      return yearB - yearA;
    }

    if (a.status === "Ongoing" && b.status !== "Ongoing") {
      return -1;
    }

    if (b.status === "Ongoing" && a.status !== "Ongoing") {
      return 1;
    }

    return 0;
  });
};

const ProjectCard = ({ project, viewCount, onOpen }) => {
  return (
    <article
      data-aos="fade-up"
      className="group overflow-hidden rounded-lg border border-slate-700 bg-slate-950/80 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_26px_rgba(34,211,238,0.16)]"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative h-72 w-full overflow-hidden border-b border-slate-700/70 bg-slate-900 text-left md:h-80"
        aria-label={`Open details for ${project.title}`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-110 group-hover:brightness-110 group-hover:contrast-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_55%),linear-gradient(135deg,rgba(2,6,23,0.95),rgba(8,15,28,0.96))] transition duration-700 group-hover:brightness-110">
            <div className="h-20 w-20 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 shadow-[0_0_24px_rgba(34,211,238,0.12)]" />
          </div>
        )}

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.05)_0%,rgba(2,6,23,0.55)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.22),transparent_45%)] opacity-0 transition duration-500 group-hover:opacity-100" />
        <div className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 rotate-12 bg-gradient-to-r from-transparent via-cyan-200/35 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]" />

        <div className="absolute left-4 top-4 rounded-full border border-cyan-300/40 bg-[#071827]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-cyan-100 opacity-0 transition duration-500 group-hover:opacity-100">
          Preview
        </div>
        <div className="absolute right-4 top-4 rounded-full border border-slate-600/40 bg-slate-950/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-200 opacity-0 transition duration-500 group-hover:opacity-100">
          {viewCount.toLocaleString()} views
        </div>
      </button>

      <div className="space-y-5 p-5 md:p-6">
        <div>
          <h3 className="mb-2 font-montserrat text-xl font-semibold text-slate-100">
            {project.title}
          </h3>
          <p className="text-sm leading-6 text-slate-300">{project.summary}</p>

          {project.date && project.status && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-100">
                {project.date}
              </span>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-100">
                {project.status}
              </span>
              {project.projectType !== "personal" && project.label && (
                <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-fuchsia-100">
                  {project.label}
                </span>
              )}
              {project.projectType !== "personal" && (
                <span className="rounded-full border border-slate-700/20 bg-slate-900/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                  {viewCount.toLocaleString()} views
                </span>
              )}
            </div>
          )}
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
            Key Features
          </p>
          <div className="flex flex-wrap gap-2">
            {project.features.map((feature) => (
              <span
                key={feature}
                className="rounded-full border border-cyan-400/15 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-100"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold tracking-[0.08em] text-cyan-200 transition hover:bg-cyan-400/20"
            >
              DETAILS
            </button>

            {project.demoLink ? (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-600 bg-slate-900 px-4 py-2 text-sm font-semibold tracking-[0.08em] text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-200"
              >
                {project.demoLabel || "LIVE DEMO"}
              </a>
            ) : (
              <span className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm font-semibold tracking-[0.08em] text-slate-300">
                {project.demoLabel || "LIVE DEMO"}
              </span>
            )}
          </div>

          {project.demoNote && (
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-400">
              {project.demoNote}
            </p>
          )}
        </div>
      </div>
    </article>
  );
};

const ProjectDetailsModal = ({
  project,
  activeScreenshotIndex,
  onClose,
  onScreenshotStep,
  setActiveScreenshotIndex,
  viewCount,
}) => {
  const screenshots = project?.screenshots?.length > 0 ? project.screenshots : [project.image];
  const screenshotLabel =
    project?.screenshotLabels?.[activeScreenshotIndex] || project?.title || "Project screenshot";

  return (
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/80 p-2 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Project details"
    >
      <div
        className="relative h-[92vh] w-full max-w-7xl overflow-hidden rounded-xl border border-cyan-300/20 bg-slate-950 shadow-[0_0_45px_rgba(34,211,238,0.2)] sm:h-auto sm:max-h-[92vh] sm:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-2 top-2 z-10 rounded-full border border-cyan-300/50 bg-slate-900/85 px-3 py-1.5 text-sm font-semibold text-cyan-100 transition hover:bg-slate-800 sm:right-3 sm:top-3"
          aria-label="Close project details"
        >
          X
        </button>

        <div className="flex h-full flex-col overflow-y-auto sm:max-h-[90vh]">
          <div className="border-b border-slate-700/70 bg-slate-900/70 p-3 sm:p-4 md:p-5">
            <div className="relative">
              <img
                src={screenshots[activeScreenshotIndex]}
                alt={`${project.title} screenshot ${activeScreenshotIndex + 1}`}
                className="h-full max-h-[50vh] w-full rounded-lg border border-cyan-300/25 bg-slate-950 object-contain sm:max-h-[60vh] md:max-h-[74vh] sm:rounded-xl"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-lg bg-gradient-to-t from-slate-950/95 via-slate-950/75 to-transparent px-3 pb-3 pt-8 sm:rounded-b-xl sm:px-4 sm:pb-4 sm:pt-10">
                <div className="inline-flex max-w-full rounded-lg border border-cyan-300/25 bg-slate-950/80 px-2.5 py-1.5 text-[11px] font-medium leading-4 tracking-[0.01em] text-cyan-100 backdrop-blur-sm sm:rounded-lg sm:px-3 sm:text-xs sm:font-semibold">
                  <span className="whitespace-normal break-words">{screenshotLabel}</span>
                </div>
              </div>

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onScreenshotStep(-1);
                    }}
                    className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-cyan-300/50 bg-slate-900/85 px-2.5 py-1.5 text-base font-semibold text-cyan-100 transition hover:bg-slate-800 sm:left-3 sm:px-3 sm:py-2 sm:text-lg"
                    aria-label="Previous screenshot"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onScreenshotStep(1);
                    }}
                    className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-cyan-300/50 bg-slate-900/85 px-2.5 py-1.5 text-base font-semibold text-cyan-100 transition hover:bg-slate-800 sm:right-3 sm:px-3 sm:py-2 sm:text-lg"
                    aria-label="Next screenshot"
                  >
                    &rarr;
                  </button>
                </>
              )}
            </div>

            {screenshots.length > 1 && (
              <div className="mt-3 flex items-center justify-center gap-2">
                {screenshots.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setActiveScreenshotIndex(index);
                    }}
                    aria-label={`Go to screenshot ${index + 1}`}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      index === activeScreenshotIndex
                        ? "bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.7)]"
                        : "bg-slate-600 hover:bg-slate-500"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4 p-4 sm:space-y-5 sm:p-5 md:p-6 lg:p-7">
            <div>
              <h3 className="font-montserrat text-xl font-semibold text-slate-100 sm:text-2xl">
                {project.title}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {project.date && (
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-100">
                    {project.date}
                  </span>
                )}
                {project.status && (
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-100">
                    {project.status}
                  </span>
                )}
                {project.projectType !== "personal" && project.label && (
                  <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-fuchsia-100">
                    {project.label}
                  </span>
                )}
                <span className="rounded-full border border-slate-700/20 bg-slate-900/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                  {viewCount.toLocaleString()} views
                </span>
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
                Full Summary
              </p>
              <p className="text-sm leading-6 text-slate-300">{project.summary}</p>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
                Key Features
              </p>
              <ul className="space-y-1.5 text-sm text-slate-300">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {project.demoNote && (
              <p className="rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-xs font-medium uppercase tracking-[0.12em] text-slate-300">
                {project.demoNote}
              </p>
            )}

            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:gap-3">
              {project.demoLink ? (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2 text-center text-sm font-semibold tracking-[0.08em] text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-200 sm:w-auto"
                >
                  {project.demoLabel || "LIVE DEMO"}
                </a>
              ) : (
                <span className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2 text-center text-sm font-semibold tracking-[0.08em] text-slate-300 sm:w-auto">
                  {project.demoLabel || "LIVE DEMO"}
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold tracking-[0.08em] text-cyan-200 transition hover:bg-cyan-400/20 sm:w-auto"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState(0);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeTab, setActiveTab] = useState("company");
  const [projectViews, setProjectViews] = useState(loadProjectViews);

  const sortedProjects = useMemo(() => sortProjects(projects), []);

  const filteredProjects = useMemo(
    () =>
      sortedProjects.filter((project) =>
        activeTab === "company"
          ? project.projectType === "company"
          : project.projectType === "personal"
      ),
    [activeTab, sortedProjects]
  );

  const visibleProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, 4);

  const companyProjectCount = projects.filter(
    (project) => project.projectType === "company"
  ).length;
  const personalProjectCount = projects.filter(
    (project) => project.projectType === "personal"
  ).length;

  const handleOpenProject = useCallback((project) => {
    if (!project.image) {
      return;
    }

    setProjectViews((current) => {
      const next = {
        ...current,
        [project.title]: (current[project.title] ?? 0) + 1,
      };
      saveProjectViews(next);
      return next;
    });

    setActiveProject(project);
    setActiveScreenshotIndex(0);
  }, []);

  const handleScreenshotStep = useCallback(
    (step) => {
      const screenshots =
        activeProject?.screenshots?.length > 0
          ? activeProject.screenshots
          : activeProject
          ? [activeProject.image]
          : [];

      if (screenshots.length < 2) {
        return;
      }

      setActiveScreenshotIndex((current) =>
        (current + step + screenshots.length) % screenshots.length
      );
    },
    [activeProject]
  );

  useEffect(() => {
    setActiveScreenshotIndex(0);
  }, [activeProject?.title]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }

      if (event.key === "ArrowRight" && activeProject) {
        handleScreenshotStep(1);
      }

      if (event.key === "ArrowLeft" && activeProject) {
        handleScreenshotStep(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject, handleScreenshotStep]);

  useEffect(() => {
    setShowAllProjects(false);
  }, [activeTab]);

  return (
    <>
      <section id="projects" className="relative overflow-hidden px-4 py-20">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.08),transparent_30%),radial-gradient(circle_at_center_right,rgba(56,189,248,0.05),transparent_28%),linear-gradient(180deg,rgba(8,15,28,0.08),rgba(8,15,28,0.34))]" />
          <div className="absolute left-[-10%] top-28 h-px w-[120%] rotate-[8deg] bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent" />
          <div className="absolute left-[-8%] bottom-28 h-px w-[118%] rotate-[-10deg] bg-gradient-to-r from-transparent via-cyan-300/12 to-transparent" />
          <div className="absolute right-12 top-16 h-3 w-3 rounded-full bg-cyan-300/60 shadow-[0_0_16px_rgba(34,211,238,0.85)]" />
          <div className="absolute left-24 bottom-16 h-2.5 w-2.5 rounded-full bg-sky-300/50 shadow-[0_0_14px_rgba(56,189,248,0.8)]" />
          <div className="absolute right-1/3 top-1/2 h-56 w-56 rounded-full border border-cyan-400/10" />
        </div>

        <div className="mx-auto w-full max-w-6xl rounded-2xl border border-slate-700/70 bg-slate-900/60 p-7 md:p-10">
          <h2
            data-aos="fade-up"
            className="mb-3 font-oswald text-4xl font-bold text-slate-100 md:text-5xl"
          >
            MY <span className="text-cyan-300">PROJECTS</span>
          </h2>
          <p
            data-aos="fade-up"
            className="mb-8 max-w-3xl font-montserrat text-slate-300"
          >
            Selected works that reflect my learning journey in frontend,
            backend, and full-stack development.
          </p>

          <div data-aos="fade-up" className="mb-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveTab("company")}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                activeTab === "company"
                  ? "border-cyan-400/35 bg-cyan-400/15 text-cyan-200"
                  : "border-slate-700 bg-slate-900/70 text-slate-300 hover:border-cyan-400/30 hover:text-cyan-200"
              }`}
            >
              Company Projects ({companyProjectCount})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("personal")}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                activeTab === "personal"
                  ? "border-cyan-400/35 bg-cyan-400/15 text-cyan-200"
                  : "border-slate-700 bg-slate-900/70 text-slate-300 hover:border-cyan-400/30 hover:text-cyan-200"
              }`}
            >
              Personal Projects ({personalProjectCount})
            </button>
          </div>

          <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                viewCount={projectViews[project.title] ?? 0}
                onOpen={handleOpenProject}
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="mb-12 rounded-xl border border-slate-700/70 bg-slate-950/70 p-6 text-center">
              <p className="text-sm font-medium text-slate-300">
                No {activeTab === "company" ? "company" : "personal"} projects yet.
              </p>
            </div>
          )}

          {filteredProjects.length > 4 && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllProjects((current) => !current)}
                className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold tracking-[0.12em] text-cyan-200 transition hover:bg-cyan-400/20"
              >
                {showAllProjects ? "SHOW LESS" : "SEE MORE"}
              </button>
            </div>
          )}
        </div>
      </section>

      {activeProject && (
        <ProjectDetailsModal
          project={activeProject}
          activeScreenshotIndex={activeScreenshotIndex}
          viewCount={projectViews[activeProject.title] ?? 0}
          onClose={() => setActiveProject(null)}
          onScreenshotStep={handleScreenshotStep}
          setActiveScreenshotIndex={setActiveScreenshotIndex}
        />
      )}
    </>
  );
};

export default Projects;

