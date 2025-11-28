# CleanGo Mobile App

This is the React Native mobile application for CleanGo.

## Getting Started

To get started, install the dependencies and run the app in development mode:

```bash
npm install
npx react-native run-android
# or
npx react-native run-ios
```

## Configuring the API URL

Before building the app for release, you need to configure the API URL.

1.  Open `src/config.js`.
2.  Change the `API_URL` to the URL of your deployed backend.

## Building for Release

### Android

1.  **Generate a signing key:**
    ```bash
    keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
    ```
2.  **Add the key to your project:**
    -   Move the `my-release-key.keystore` file to the `android/app` directory.
    -   Edit `~/.gradle/gradle.properties` or `android/gradle.properties` and add the following:
        ```
        MYAPP_RELEASE_STORE_FILE=my-release-key.keystore
        MYAPP_RELEASE_KEY_ALIAS=my-key-alias
        MYAPP_RELEASE_STORE_PASSWORD=your-store-password
        MYAPP_RELEASE_KEY_PASSWORD=your-key-password
        ```
3.  **Generate the release APK:**
    ```bash
    cd android && ./gradlew assembleRelease
    ```

### iOS

For iOS, you'll need to use Xcode to manage signing and build the release version of the app. Please refer to the official React Native documentation for more information.
