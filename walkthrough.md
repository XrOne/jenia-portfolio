# Admin Panel Redesign Walkthrough

This document outlines the changes made to the JenIA Portfolio Admin Panel and how to use the new features.

## Overview

The admin panel has been completely refactored to be more modular, user-friendly, and feature-rich, inspired by platforms like Notion and Webflow.

### Key Features

1.  **Modular Layout**: A persistent sidebar navigation for easy access to Dashboard, Media, Experiences, and Settings.
2.  **Centralized Media Library**: Upload, manage, and categorize videos in one place.
3.  **Experience Wizard**: A 4-step guided process for creating and editing projects.
4.  **Live Preview**: Real-time preview of the experience while editing.
5.  **Homepage Reordering**: Reorder projects on the homepage using simple Up/Down controls.
6.  **Security**: Integrated MFA and secure API key handling (client-side only).

## Navigation

-   **Dashboard**: Overview of project and media counts.
-   **Médiathèque**: Manage all video assets.
-   **Expériences**: List of all projects with status indicators and reordering tools.
-   **Paramètres**: Security settings (MFA).

## How to Use

### 1. Media Library (`/admin/media`)

-   **Upload**: Drag and drop video files into the upload zone.
-   **Manage**: View videos in a grid.
-   **Roles**: Assign roles to videos (Hero, Experience, BTS, etc.) to make them easier to find when linking to experiences.
-   **Delete**: Remove videos from storage and database.

### 2. Creating an Experience (`/admin/experiences/new`)

The wizard guides you through 4 steps:

*   **Step 1: Identité**:
    *   Set Title, Subtitle, Slug.
    *   Write Description (use AI Assistant).
    *   Select **Hero Video** from the Media Library.
    *   Link other videos to the **Gallery**.

*   **Step 2: Story**:
    *   Add **Notebook** and **Podcast** links.
    *   Write **Story Intro** (use AI Assistant).
    *   **Chapters**: Add, edit, and reorder narrative chapters with timestamps.

*   **Step 3: Demo & AI**:
    *   Choose Demo Type: **Embed** (iFrame), **Link**, or **None**.
    *   Configure **API Key Requirements** (e.g., "OpenAI API Key") to prompt the user securely.

*   **Step 4: Publication**:
    *   Add **Extra Links** (GitHub, Articles, etc.).
    *   Check the **Validation Checklist**.
    *   Toggle **Publié** to make it visible on the homepage.

### 3. Reordering Projects

1.  Go to **Expériences** (`/admin/experiences`).
2.  Click **Réorganiser**.
3.  Use the **Up/Down Arrows** to change the order.
4.  Click **Sauvegarder l'ordre** to apply changes to the Homepage.

## Technical Details

-   **Routes**:
    -   `/admin/login`: Login page.
    -   `/admin/dashboard`: Stats.
    -   `/admin/media`: Media Library.
    -   `/admin/experiences`: List & Reorder.
    -   `/admin/experiences/new`: Creation Wizard.
    -   `/admin/experiences/:id`: Edit Wizard.
    -   `/admin/settings`: Settings.

-   **Components**:
    -   `ExperienceWizard`: Main container for the form.
    -   `LivePreview`: Renders `ExperienceView` with current form data.
    -   `ExperienceView`: Reusable component for rendering the experience detail page.

-   **Database Changes**:
    -   Added `order_index` to `experiences` table (Schema update required if not auto-applied).

## Next Steps

-   Ensure the `order_index` column exists in your Supabase `experiences` table.
-   Test the MFA flow with a real authenticator app.
-   Populate the Media Library with your assets.
