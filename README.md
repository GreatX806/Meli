# CleanGo

This repository contains the source code for the CleanGo MVP, a waste-management and recycling platform.

## Project Structure

-   `/server`: Contains the Node.js backend application.
-   `/mobile-app`: Contains the React Native mobile application.

## Backend Deployment

To deploy the backend, you can use a platform like Heroku.

### Prerequisites

-   A Heroku account
-   The Heroku CLI installed and configured
-   A MongoDB Atlas account and a new cluster created

### Steps

1.  **Create a new Heroku app:**
    ```bash
    heroku create your-app-name
    ```
2.  **Set environment variables:**
    ```bash
    heroku config:set MONGO_URI="your-mongodb-atlas-connection-string"
    heroku config:set JWT_SECRET="your-jwt-secret"
    ```
3.  **Deploy the app:**
    ```bash
    git subtree push --prefix server heroku main
    ```

## Mobile App

For instructions on how to build and run the mobile app, please refer to the `README.md` file in the `/mobile-app/CleanGo` directory.
