import {
    addVolunteer,
    removeVolunteer
} from "../models/volunteers.js";

import { getProjectById } from "../models/projects.js";

// Add the authenticated user as a volunteer
const processAddVolunteer = async (req, res, next) => {
    try {
        const userId = req.session.user.user_id;
        const projectId = Number(req.params.id);

        if (!Number.isInteger(projectId) || projectId <= 0) {
            const error = new Error("Project not found");
            error.status = 404;
            return next(error);
        }

        const project = await getProjectById(projectId);

        if (!project) {
            const error = new Error("Project not found");
            error.status = 404;
            return next(error);
        }

        const added = await addVolunteer(userId, projectId);

        if (added) {
            req.flash(
                "success",
                "You have successfully volunteered for this project!"
            );
        } else {
            req.flash(
                "error",
                "You are already volunteering for this project."
            );
        }

        res.redirect(`/project/${projectId}`);

    } catch (error) {
        console.error("Error adding volunteer:", error);
        next(error);
    }
};

// Remove the authenticated user as a volunteer
const processRemoveVolunteer = async (req, res, next) => {
    try {
        const userId = req.session.user.user_id;
        const projectId = Number(req.params.id);

        if (!Number.isInteger(projectId) || projectId <= 0) {
            const error = new Error("Project not found");
            error.status = 404;
            return next(error);
        }

        const removed = await removeVolunteer(userId, projectId);

        if (removed) {
            req.flash(
                "success",
                "You have successfully withdrawn from this project."
            );
        } else {
            req.flash(
                "error",
                "You are not volunteering for this project."
            );
        }

        if (req.body?.source === "dashboard") {
            return res.redirect("/dashboard");
        }

        res.redirect(`/project/${projectId}`);

    } catch (error) {
        console.error("Error removing volunteer:", error);
        next(error);
    }
};

export {
    processAddVolunteer,
    processRemoveVolunteer
};