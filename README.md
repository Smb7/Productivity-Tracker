# Productivity Tracker

## About the Project
Productivity Tracker is a full-stack application designed to help monitor and categorize daily time spent on various activities like coursework, personal projects, and gaming. 

The application features a real-time tracking timer, persistent database session logging, and a daily dashboard for data visualization. The project is split into an Angular frontend and a Spring Boot backend, both of which are fully containerized using Docker to ensure a seamless and consistent development and deployment experience.

## Skills & Technologies Used

**Frontend**
* Angular (Standalone Components)
* TypeScript
* HTML5 & CSS3
* Nginx (Docker serving)

**Backend**
* Java 17
* Spring Boot (REST API)
* Spring Data JPA
* H2 Database (In-Memory)

**DevOps & Tools**
* Docker & Docker Compose
* GitHub Actions (CI/CD Pipelines)
* Maven & Node Package Manager (npm)

---

## Getting Started

### Prerequisites
To run this application locally, you will need the following installed on your machine:
* [Git](https://git-scm.com/)
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Make sure the Docker engine is running before executing any commands).

### Clone the repository
Open your terminal and run the following commands to clone the project and navigate into the root directory:

```bash
git clone https://github.com/Smb7/Productivity-Tracker.git
cd Productivity-Tracker
```

### Run the docker image
The entire application (frontend, backend, and database) can be built and launched with a single Docker Compose command. From the root directory of the project, run:

```bash
docker-compose up --build -d
```
*(Note: The `-d` flag runs the containers in detached mode so you can continue using your terminal).*

## How to use the application
Once the Docker containers are successfully running, you can manually interact with the application through your web browser:

*   **Access the App:** Open your web browser and navigate to `http://localhost`.
*   **Start a Session:**
    *   Select a category from the dropdown menu (e.g., Coursework, Gaming).
    *   Type in your specific activity name (e.g., "Working on project").
    *   Click **Start** to begin the live timer. You can click **Pause** at any time if you need to step away.
*   **Log your Time:** When you are completely finished with the activity, click **End**. This will stop the timer, reset the form, and automatically save the session to the database.
*   **View your Data:** Scroll down to the Daily Dashboard section. Your new session will instantly appear in the "Session History" table, and your "Total Time by Category" summary will automatically update to reflect the newly logged minutes.
*   **Direct Database Access (Optional):** If you want to view the raw tables, navigate to `http://localhost:8080/h2-console`.
    *   **JDBC URL:** `jdbc:h2:mem:productivitydb`
    *   **Username:** `sa`
    *   **Password:** *(leave blank)*

## Stop and delete docker container
When you are finished using the application, you can cleanly shut everything down using Docker Compose.

To stop and remove the containers and networks:

```bash
docker-compose down
```

To stop the containers AND delete the built images to free up space:

```bash
docker-compose down --rmi all
```
