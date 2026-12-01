import express from "express";

import {
    buildProjects,
    buildProjectById,
    showNewProjectForm,
    processNewProjectForm,
    showEditProjectForm,
    processEditProjectForm,
    projectValidation
} from "../controllers/projectsController.js";

import {
    requireLogin,
    requireRole
} from "../controllers/users.js";

import {
    processAddVolunteer,
    processRemoveVolunteer
} from "../controllers/volunteersController.js";

const router = express.Router();

// Display all service projects - Public
router.get("/", buildProjects);

// Display the new project form - Admin only
router.get(
    "/new-project",
    requireLogin,
    requireRole("admin"),
    showNewProjectForm
);

// Process the new project form - Admin only
router.post(
    "/new-project",
    requireLogin,
    requireRole("admin"),
    projectValidation,
    processNewProjectForm
);

// Display the edit project form - Admin only
router.get(
    "/edit/:id",
    requireLogin,
    requireRole("admin"),
    showEditProjectForm
);

// Process the edit project form - Admin only
router.post(
    "/edit/:id",
    requireLogin,
    requireRole("admin"),
    projectValidation,
    processEditProjectForm
);

// Volunteer for a project - Logged-in users only
router.post(
    "/:id/volunteer",
    requireLogin,
    processAddVolunteer
);

// Withdraw from a project - Logged-in users only
router.post(
    "/:id/unvolunteer",
    requireLogin,
    processRemoveVolunteer
);

// Display an individual project - Public
router.get("/:id", buildProjectById);

export default router;

