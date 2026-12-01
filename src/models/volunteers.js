import pool from "../database/index.js";

// Add a user as a volunteer for a project
const addVolunteer = async (userId, projectId) => {
    const query = `
        INSERT INTO project_volunteers (
            user_id,
            project_id
        )
        VALUES ($1, $2)
        ON CONFLICT (user_id, project_id)
        DO NOTHING
        RETURNING user_id, project_id;
    `;

    const result = await pool.query(query, [
        userId,
        projectId
    ]);

    return result.rowCount > 0;
};


// Remove a user's volunteer registration
const removeVolunteer = async (userId, projectId) => {
    const query = `
        DELETE FROM project_volunteers
        WHERE user_id = $1
        AND project_id = $2
        RETURNING user_id, project_id;
    `;

    const result = await pool.query(query, [
        userId,
        projectId
    ]);

    return result.rowCount > 0;
};


// Retrieve all projects a user has volunteered for
const getUserVolunteerProjects = async (userId) => {
    const query = `
        SELECT
            p.project_id,
            p.name,
            p.description,
            p.location,
            p.project_date,
            o.name AS organization_name,
            pv.volunteered_at
        FROM project_volunteers pv
        JOIN projects p
            ON pv.project_id = p.project_id
        JOIN organizations o
            ON p.organization_id = o.organization_id
        WHERE pv.user_id = $1
        ORDER BY p.project_date ASC, p.name ASC;
    `;

    const result = await pool.query(query, [
        userId
    ]);

    return result.rows;
};


// Check whether a user is volunteering for a project
const isUserVolunteering = async (userId, projectId) => {
    const query = `
        SELECT EXISTS (
            SELECT 1
            FROM project_volunteers
            WHERE user_id = $1
            AND project_id = $2
        ) AS is_volunteering;
    `;

    const result = await pool.query(query, [
        userId,
        projectId
    ]);

    return result.rows[0].is_volunteering;
};


export {
    addVolunteer,
    removeVolunteer,
    getUserVolunteerProjects,
    isUserVolunteering
};