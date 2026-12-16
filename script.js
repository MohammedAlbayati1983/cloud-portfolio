const copyEmailBtn = document.querySelector("#copy-email-btn");
const emailAddress = "mohammed.albayati1983@gmail.com";

function resetCopyButton() {
  copyEmailBtn.textContent = "Copy Email";
  copyEmailBtn.classList.remove("copied");
}

function handleCopyEmail() {
  navigator.clipboard.writeText(emailAddress);
  copyEmailBtn.textContent = "Copied!";
  copyEmailBtn.classList.add("copied");
  setTimeout(resetCopyButton, 2000);
}

copyEmailBtn.addEventListener("click", handleCopyEmail);

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

function applyProjectFilter(selectedFilter) {
  for (const card of projectCards) {
    const cardCategory = card.dataset.category;
    const matches = selectedFilter === "all" || cardCategory === selectedFilter;
    card.classList.toggle("is-hidden", !matches);
  }
}

function updateActiveButton(clickedButton) {
  for (const btn of filterButtons) {
    btn.classList.remove("active");
  }
  clickedButton.classList.add("active");
}

for (const button of filterButtons) {
  button.addEventListener("click", function () {
    const filterValue = button.dataset.filter;
    updateActiveButton(button);
    applyProjectFilter(filterValue);
  });
}

const projectDetails = {
  "multi-tier": {
    title: "AWS Multi-Tier Web Application",
    focus: "High Availability & Asynchronous Decoupling",
    summary: "Traffic enters via an Application Load Balancer across multiple Availability Zones into EC2 instances within private/public subnets, while SQS decouples background processing and RDS PostgreSQL stores relational data.",
    takeaway: "Design highlight: Isolates compute and database tiers in private subnets with decoupled queue processing."
  },
  "serverless": {
    title: "Serverless Web Application & Security",
    focus: "Event-Driven Architecture & Web Protection",
    summary: "API Gateway routes requests to AWS Lambda functions backed by DynamoDB, with AWS WAF inspecting incoming HTTP traffic before reaching application endpoints.",
    takeaway: "Design highlight: Pay-per-request scaling paired with managed edge/API threat filtering."
  },
  "ddos-soar": {
    title: "Automated Incident Response & DDoS Protection",
    focus: "Security Orchestration & Automated Remediation (SOAR)",
    summary: "CloudFront and AWS WAF monitor traffic patterns alongside CloudWatch Alarms, triggering Lambda automation to respond rapidly to anomalous spikes.",
    takeaway: "Design highlight: Reduces manual response time by automating security mitigation workflows."
  },
  "flow-logs": {
    title: "VPC Flow Logs Analytics Pipeline",
    focus: "Real-Time Log Streaming & Security Querying",
    summary: "VPC Flow Logs stream through Kinesis Data Firehose, get transformed via Lambda, and land in storage queryable with Amazon Athena for network forensics.",
    takeaway: "Design highlight: Turns raw network flow telemetry into searchable security insights."
  }
};

const archModal = document.querySelector("#arch-modal");
const closeModalBtn = document.querySelector("#close-modal-btn");
const modalBackdrop = document.querySelector(".modal-backdrop");
const modalTitle = document.querySelector("#modal-title");
const modalFocus = document.querySelector("#modal-focus");
const modalSummary = document.querySelector("#modal-summary");
const modalTakeaway = document.querySelector("#modal-takeaway");
const detailButtons = document.querySelectorAll(".details-btn");

function openProjectModal(projectKey) {
  const info = projectDetails[projectKey];
  if (!info) {
    return;
  }

  modalTitle.textContent = info.title;
  modalFocus.textContent = info.focus;
  modalSummary.textContent = info.summary;
  modalTakeaway.textContent = info.takeaway;
  archModal.hidden = false;
}

function closeProjectModal() {
  archModal.hidden = true;
}

for (const btn of detailButtons) {
  btn.addEventListener("click", function () {
    openProjectModal(btn.dataset.project);
  });
}

closeModalBtn.addEventListener("click", closeProjectModal);
modalBackdrop.addEventListener("click", closeProjectModal);

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !archModal.hidden) {
    closeProjectModal();
  }
});

const copyrightYearEl = document.querySelector("#copyright-year");
if (copyrightYearEl) {
  copyrightYearEl.textContent = String(new Date().getFullYear());
}

const navLinks = document.querySelectorAll(".main-nav a");
const sections = document.querySelectorAll("#about, #certification, #projects, #skills, #contact");

function updateActiveNavLink() {
  const scrollPosition = window.scrollY + 140;
  let currentId = "about";

  const reachedBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;

  if (reachedBottom) {
    currentId = "contact";
  } else {
    for (const section of sections) {
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.id;
      }
    }
  }

  for (const link of navLinks) {
    const targetId = link.getAttribute("href").replace("#", "");
    link.classList.toggle("active", targetId === currentId);
  }
}

window.addEventListener("scroll", updateActiveNavLink);
updateActiveNavLink();