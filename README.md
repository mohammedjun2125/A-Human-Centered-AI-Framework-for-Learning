# Human-Centered Learning Framework - Showcase

This is a Next.js project that creates a static, client-side showcase for the "Human-Centered Learning & Teaching Framework".

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Building for Production

To create a static production build, run the following command:

```bash
npm run build
```

This will generate a static version of the site in the `out/` directory.

## Deployment to Firebase Hosting

This project is configured for easy deployment as a static site on Firebase Hosting.

### Prerequisites

1.  You have `firebase-tools` installed globally (`npm install -g firebase-tools`).
2.  You are logged into Firebase (`firebase login`).
3.  You have a Firebase project. If not, create one at the [Firebase Console](https://console.firebase.google.com/).

### Deployment Steps

1.  **Initialize Firebase Hosting**: If you haven't already, link your local project to your Firebase project.

    ```bash
    firebase init hosting
    ```

    When prompted:
    - Select "Use an existing project" and choose your Firebase project.
    - The `firebase.json` file is already configured. You can tell it **not** to overwrite it. Your public directory should be `out`.

2.  **Build the Static Site**:

    ```bash
    npm run build
    ```

3.  **Deploy**:

    ```bash
    firebase deploy --only hosting
    ```

After deployment, your site will be live on the URL provided by Firebase.

### Project Document

The "Download Paper" button links to a placeholder file located at `/public/A_Human-Centered_Learning_and_Teaching_Framework_Using_Generative_Artificial_Intelligence_for_Self-Regulated_Learning_Development_Through_Domain_Knowledge_Learning_in_K12_Sett.docx`. To make the download work with your actual paper, replace this placeholder file with your `.docx` file, ensuring the filename is identical.
